/**
 * Server-only shortlist actions for public.saved_properties.
 *
 * The browser may send a property id. It must never choose the user id.
 * Ownership is the session user from the existing server helper
 * (src/lib/supabase/server.ts → createUserServerSupabaseClient), the same
 * path src/server/listings.ts uses so RLS still applies.
 *
 * Do not add SQL here. Do not use a service-role key.
 */
import { createServerFn } from '@tanstack/react-start'
import type { SupabaseClient } from '@supabase/supabase-js'
import { getUser } from '../lib/auth/session'
import type { SavedProperty } from '../types'

const SAVED_COLUMNS = 'id, user_id, property_id, created_at' as const

export function savedRowBelongsToUser(
  rowUserId: string | null | undefined,
  sessionUserId: string | null | undefined,
): boolean {
  if (typeof rowUserId !== 'string' || rowUserId.length === 0) return false
  if (typeof sessionUserId !== 'string' || sessionUserId.length === 0) {
    return false
  }
  return rowUserId === sessionUserId
}

type SavedRow = {
  id: string
  user_id: string
  property_id: string
  created_at: string
}

type ListingSnapshot = SavedProperty['listing']

export type ListSavedResult =
  | { ok: true; items: SavedProperty[] }
  | { ok: false; error: string }

export type SavePropertyResult =
  | { ok: true; saved: SavedProperty }
  | { ok: false; error: string }

export type RemoveSavedResult =
  | { ok: true; removed: boolean }
  | { ok: false; error: string }

async function loadUserClient(accessToken: string): Promise<SupabaseClient> {
  const { createUserServerSupabaseClient } = await import(
    '../lib/supabase/server'
  )
  // Database types in this repo cover property_listings only. Cast so we can
  // query saved_properties / properties without generating a new client file.
  return createUserServerSupabaseClient(accessToken) as unknown as SupabaseClient
}

async function requireSavedClient(): Promise<
  | { ok: true; userId: string; supabase: SupabaseClient }
  | { ok: false; error: string }
> {
  const user = await getUser()
  if (!user) {
    return { ok: false, error: 'Sign in required.' }
  }

  const { readSponsorAuth } = await import('../lib/auth/session.server')
  const auth = await readSponsorAuth()
  if (!auth) {
    return { ok: false, error: 'Sign in required.' }
  }

  const supabase = await loadUserClient(auth.accessToken)
  return { ok: true, userId: auth.user.id, supabase }
}

function propertyIdFromBrowser(input: unknown):
  | { ok: true; propertyId: string }
  | { ok: false; error: string } {
  if (typeof input !== 'object' || input === null) {
    return { ok: false, error: 'A property id is required.' }
  }
  const record = input as {
    propertyId?: unknown
    property_id?: unknown
    userId?: unknown
    user_id?: unknown
  }
  if (record.userId !== undefined || record.user_id !== undefined) {
    return { ok: false, error: 'Do not send a user id from the browser.' }
  }
  const raw =
    typeof record.propertyId === 'string'
      ? record.propertyId
      : typeof record.property_id === 'string'
        ? record.property_id
        : ''
  const propertyId = raw.trim()
  if (!propertyId) {
    return { ok: false, error: 'A property id is required.' }
  }
  return { ok: true, propertyId }
}

function asSavedRow(value: unknown): SavedRow | null {
  if (typeof value !== 'object' || value === null) return null
  const record = value as Record<string, unknown>
  if (
    typeof record.id !== 'string' ||
    typeof record.user_id !== 'string' ||
    typeof record.property_id !== 'string' ||
    typeof record.created_at !== 'string'
  ) {
    return null
  }
  return {
    id: record.id,
    user_id: record.user_id,
    property_id: record.property_id,
    created_at: record.created_at,
  }
}

async function listingSnapshot(
  supabase: SupabaseClient,
  propertyId: string,
): Promise<ListingSnapshot> {
  const empty: ListingSnapshot = {
    title: '',
    description: null,
    location: null,
  }
  const { data, error } = await supabase
    .from('properties')
    .select('title, description, city')
    .eq('id', propertyId)
    .maybeSingle()

  if (error || !data || typeof data !== 'object') {
    return empty
  }
  const record = data as Record<string, unknown>
  return {
    title: typeof record.title === 'string' ? record.title : '',
    description:
      typeof record.description === 'string' ? record.description : null,
    location: typeof record.city === 'string' ? record.city : null,
  }
}

async function toSavedProperty(
  supabase: SupabaseClient,
  row: SavedRow,
): Promise<SavedProperty> {
  return {
    id: row.id,
    user_id: row.user_id,
    property_id: row.property_id,
    created_at: row.created_at,
    listing: await listingSnapshot(supabase, row.property_id),
  }
}

export const listSavedProperties = createServerFn({ method: 'GET' }).handler(
  async (): Promise<ListSavedResult> => {
    const session = await requireSavedClient()
    if (!session.ok) return session

    const { data, error } = await session.supabase
      .from('saved_properties')
      .select(SAVED_COLUMNS)
      .eq('user_id', session.userId)
      .order('created_at', { ascending: false })

    if (error) {
      return { ok: false, error: 'Could not load your saved properties.' }
    }

    const rows = (data ?? [])
      .map((row) => asSavedRow(row))
      .filter((row): row is SavedRow => row !== null)
      .filter((row) => savedRowBelongsToUser(row.user_id, session.userId))

    const items: SavedProperty[] = []
    for (const row of rows) {
      items.push(await toSavedProperty(session.supabase, row))
    }
    return { ok: true, items }
  },
)

export const saveProperty = createServerFn({ method: 'POST' })
  .validator((input: unknown) => input)
  .handler(async ({ data }): Promise<SavePropertyResult> => {
    const property = propertyIdFromBrowser(data)
    if (!property.ok) return property

    const session = await requireSavedClient()
    if (!session.ok) return session

    const { data: existingRaw, error: readError } = await session.supabase
      .from('saved_properties')
      .select(SAVED_COLUMNS)
      .eq('user_id', session.userId)
      .eq('property_id', property.propertyId)
      .maybeSingle()

    if (readError) {
      return { ok: false, error: 'Could not check your shortlist.' }
    }

    const existing = asSavedRow(existingRaw)
    if (existing && savedRowBelongsToUser(existing.user_id, session.userId)) {
      return {
        ok: true,
        saved: await toSavedProperty(session.supabase, existing),
      }
    }

    const { data: insertedRaw, error: insertError } = await session.supabase
      .from('saved_properties')
      .insert({
        user_id: session.userId,
        property_id: property.propertyId,
      })
      .select(SAVED_COLUMNS)
      .single()

    if (insertError) {
      const { data: againRaw } = await session.supabase
        .from('saved_properties')
        .select(SAVED_COLUMNS)
        .eq('user_id', session.userId)
        .eq('property_id', property.propertyId)
        .maybeSingle()
      const again = asSavedRow(againRaw)
      if (again && savedRowBelongsToUser(again.user_id, session.userId)) {
        return {
          ok: true,
          saved: await toSavedProperty(session.supabase, again),
        }
      }
      return { ok: false, error: 'Could not save this property.' }
    }

    const inserted = asSavedRow(insertedRaw)
    if (!inserted || !savedRowBelongsToUser(inserted.user_id, session.userId)) {
      return { ok: false, error: 'Could not save this property.' }
    }
    return {
      ok: true,
      saved: await toSavedProperty(session.supabase, inserted),
    }
  })

export const removeSavedProperty = createServerFn({ method: 'POST' })
  .validator((input: unknown) => input)
  .handler(async ({ data }): Promise<RemoveSavedResult> => {
    const property = propertyIdFromBrowser(data)
    if (!property.ok) return property

    const session = await requireSavedClient()
    if (!session.ok) return session

    const { data: existingRaw, error: readError } = await session.supabase
      .from('saved_properties')
      .select('id, user_id, property_id, created_at')
      .eq('user_id', session.userId)
      .eq('property_id', property.propertyId)
      .maybeSingle()

    if (readError) {
      return { ok: false, error: 'Could not check your shortlist.' }
    }

    const existing = asSavedRow(existingRaw)
    if (!existing) return { ok: true, removed: false }
    if (!savedRowBelongsToUser(existing.user_id, session.userId)) {
      return {
        ok: false,
        error: 'You can only remove your own saved property.',
      }
    }

    const { error: deleteError } = await session.supabase
      .from('saved_properties')
      .delete()
      .eq('id', existing.id)
      .eq('user_id', session.userId)

    if (deleteError) {
      return { ok: false, error: 'Could not remove this property.' }
    }
    return { ok: true, removed: true }
  })

import { useState } from 'react'
import { useServerFn } from '@tanstack/react-start'
import {
  removeSavedProperty,
  saveProperty,
} from '../../server/saved-properties'

const FAILURE_SENTENCE =
  'We could not update your shortlist. Nothing was changed. Please try again.'

type SavePropertyButtonProps = {
  propertyId: string
  initiallySaved: boolean
}

export function SavePropertyButton({
  propertyId,
  initiallySaved,
}: SavePropertyButtonProps) {
  const savePropertyFn = useServerFn(saveProperty)
  const removeSavedPropertyFn = useServerFn(removeSavedProperty)
  const [saved, setSaved] = useState(initiallySaved)
  const [pending, setPending] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')

  async function onClick() {
    if (pending || !propertyId) return
    setPending(true)
    setErrorMessage('')
    try {
      if (saved) {
        const result = await removeSavedPropertyFn({ data: { propertyId } })
        if (!result.ok) {
          setErrorMessage(FAILURE_SENTENCE)
          return
        }
        setSaved(false)
      } else {
        const result = await savePropertyFn({ data: { propertyId } })
        if (!result.ok) {
          setErrorMessage(FAILURE_SENTENCE)
          return
        }
        setSaved(true)
      }
    } catch {
      setErrorMessage(FAILURE_SENTENCE)
    } finally {
      setPending(false)
    }
  }

  let label = saved ? 'Saved — Remove' : 'Save'
  if (pending) {
    label = saved ? 'Removing…' : 'Saving…'
  }

  return (
    <div>
      <button
        type="button"
        onClick={() => {
          void onClick()
        }}
        disabled={pending}
        aria-pressed={saved}
        aria-busy={pending}
        className="min-h-11 rounded-full border border-[rgba(50,143,151,0.3)] bg-[rgba(79,184,178,0.14)] px-5 text-sm font-semibold text-[var(--lagoon-deep)] disabled:opacity-60"
      >
        {label}
      </button>
      {errorMessage ? (
        <p role="alert" className="mt-2 mb-0 text-sm text-red-700">
          {errorMessage}
        </p>
      ) : null}
    </div>
  )
}

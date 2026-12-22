'use client'

import { useActionState } from 'react'
import { Button } from '@signalco/ui-primitives/Button'
import { Input } from '@signalco/ui-primitives/Input'

const contactEmail = 'contact@numera.now'

type Draft = {
  name: string
  email: string
  message: string
  failed: boolean
}

function openEmailDraft(_previous: Draft | null, form: FormData): Draft {
  const name = String(form.get('name') ?? '')
  const email = String(form.get('email') ?? '')
  const message = String(form.get('message') ?? '')
  const body = `${message}\n\n${name}\n${email}`.replace(/\r?\n/g, '\r\n')

  try {
    window.location.assign(`mailto:${contactEmail}?subject=Numera%20inquiry&body=${encodeURIComponent(body)}`)
    return { name, email, message, failed: false }
  } catch {
    return { name, email, message, failed: true }
  }
}

export default function Contact() {
  const [draft, action, pending] = useActionState(openEmailDraft, null)

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-4xl font-bold mb-8">Contact Us</h1>
      <p className="mb-8">
        Have a question or feedback? Write your message here, then review and send it in your email app.
      </p>

      <form action={action} aria-busy={pending} className="space-y-6">
        <div>
          <label htmlFor="name" className="block text-sm font-medium mb-2">
            Name
          </label>
          <Input
            id="name"
            name="name"
            autoComplete="name"
            required
            disabled={pending}
            defaultValue={draft?.name}
            className="bg-transparent focus-within:ring-2"
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium mb-2">
            Email
          </label>
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            disabled={pending}
            defaultValue={draft?.email}
            className="bg-transparent focus-within:ring-2"
          />
        </div>

        <div>
          <label htmlFor="message" className="block text-sm font-medium mb-2">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            required
            disabled={pending}
            defaultValue={draft?.message}
            className="w-full min-h-[150px] bg-transparent border border-input rounded-md px-3 py-2 text-sm focus-visible:ring-2"
          />
        </div>

        <Button type="submit" disabled={pending} fullWidth>
          {pending ? 'Opening email app…' : draft ? 'Try opening email app again' : 'Open email app'}
        </Button>
      </form>

      <p role="status" className="mt-4">
        {pending ? 'Opening email app…' : draft && !draft.failed &&
          'Review and send the draft in your email app. If it didn’t open, try again or copy your message and email us directly.'}
      </p>
      {draft?.failed && !pending && (
        <p role="alert">
          We couldn’t open your email app. Try again or copy your message and email us directly.
        </p>
      )}

      <p className="mt-8">
        You can also email us directly at{' '}
        <a href={`mailto:${contactEmail}`} className="underline">{contactEmail}</a>.
      </p>
    </div>
  )
}

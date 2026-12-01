# Email delivery

The worker sends mail through Resend only when `EMAIL_TRANSPORT=resend`. Until then, confirmation and admin jobs stay pending.

Before a campaign:

1. Use a from-address on a domain you control. Resend rejects a free-mail from-address.
2. Add that domain in Resend and publish the SPF and DKIM records it gives you.
3. Add a DMARC record. Start with `p=none` and a report mailbox, then move to `p=quarantine` once the reports are clean.
4. Send one confirmation and one admin notice to a real inbox. Check that the message is not in spam and that the visible details match the lead.
5. Keep `RESEND_API_KEY` in the worker environment only. Do not put it in the Next.js site.

/* Silent qualification scoring.
   Disqualifiers: 1–3 jobs/month, not the owner, or "No" budget. */
export function isQualified(answers) {
  if (answers.jobsPerMonth === '1-3') return false
  if (answers.isOwner === 'No') return false
  if (answers.budget === 'No') return false
  return true
}

/* POST lead data to the Vercel serverless function which sends
   two branded emails via Resend. Returns a Promise<boolean>. */
export async function sendLead(payload) {
  try {
    const res = await fetch('/api/send-email', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
    if (!res.ok) {
      const detail = await res.json().catch(() => ({}))
      console.error('[audit-form] email API error:', detail)
      return false
    }
    return true
  } catch (err) {
    console.error('[audit-form] email send failed:', err)
    return false
  }
}

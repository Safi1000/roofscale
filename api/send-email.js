import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)

const FROM        = 'no-reply@techxserve.com'
const NOTIFY_TO   = process.env.NOTIFY_EMAIL || 'techxserve@gmail.com'

/* ─── Brand Palette ─────────────────────────────────────── */
const C = {
  asphalt:    '#20211C',
  limewash:   '#F2EFE6',
  verdigris:  '#2E6E5E',
  verdigrisDk:'#245849',
  copper:     '#C2622B',
  patinasMist:'#DCE5DD',
  rustRed:    '#A63B2A',
}

/* ─── Helpers ────────────────────────────────────────────── */
function badge(qualified) {
  const bg    = qualified ? C.verdigris : C.rustRed
  const label = qualified ? '✓ QUALIFIED LEAD' : '✗ NOT QUALIFIED'
  return `<span style="display:inline-block;padding:6px 18px;border-radius:999px;background:${bg};color:${C.limewash};font-weight:700;font-size:12px;letter-spacing:0.1em;text-transform:uppercase;font-family:system-ui,sans-serif;">${label}</span>`
}

function row(label, value) {
  return `
    <tr>
      <td style="padding:11px 18px;border-bottom:1px solid rgba(32,33,28,0.07);font-weight:600;color:${C.asphalt};font-size:13px;width:38%;vertical-align:top;font-family:system-ui,sans-serif;">${label}</td>
      <td style="padding:11px 18px;border-bottom:1px solid rgba(32,33,28,0.07);color:rgba(32,33,28,0.8);font-size:13px;font-family:system-ui,sans-serif;">${value || '—'}</td>
    </tr>`
}

function shell(body) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <meta name="color-scheme" content="light">
  <title>RoofScale</title>
</head>
<body style="margin:0;padding:0;background:${C.asphalt};font-family:system-ui,-apple-system,BlinkMacSystemFont,sans-serif;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${C.asphalt};">
    <tr><td align="center" style="padding:40px 16px;">

      <!-- Card wrapper 600px -->
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;border-radius:14px;overflow:hidden;box-shadow:0 24px 60px rgba(0,0,0,0.45);">

        <!-- Header -->
        <tr>
          <td style="background:${C.asphalt};padding:28px 40px 20px;text-align:center;border-bottom:3px solid ${C.copper};">
            <span style="font-family:'Arial Narrow',Arial,sans-serif;font-weight:900;font-size:30px;letter-spacing:0.05em;text-transform:uppercase;color:${C.limewash};">
              ROOF<span style="color:${C.verdigris};">SCALE</span>
            </span>
          </td>
        </tr>

        <!-- Body -->
        <tr>
          <td style="background:${C.limewash};padding:36px 40px 40px;">
            ${body}
          </td>
        </tr>

        <!-- Footer -->
        <tr>
          <td style="background:#17180F;padding:18px 40px;text-align:center;">
            <p style="margin:0;font-size:11px;color:rgba(242,239,230,0.4);font-family:system-ui,sans-serif;letter-spacing:0.04em;">
              RoofScale &nbsp;·&nbsp; TechXServe &nbsp;·&nbsp;
              <a href="mailto:no-reply@techxserve.com" style="color:${C.verdigris};text-decoration:none;">no-reply@techxserve.com</a>
            </p>
          </td>
        </tr>

      </table>
    </td></tr>
  </table>
</body>
</html>`
}

/* ─── Template 1: Lead Confirmation ─────────────────────── */
function confirmationHTML(a) {
  const challenges = Array.isArray(a.challenges) ? a.challenges.join(', ') : a.challenges

  return shell(`
    <!-- Greeting -->
    <h1 style="margin:0 0 6px;font-family:'Arial Narrow',Arial,sans-serif;font-weight:900;font-size:32px;text-transform:uppercase;letter-spacing:-0.01em;color:${C.asphalt};line-height:1.05;">
      Application Received!
    </h1>
    <p style="margin:0 0 26px;font-size:15px;color:rgba(32,33,28,0.65);line-height:1.65;">
      Hey <strong style="color:${C.asphalt};">${a.fullName}</strong> — thanks for applying for a <strong>Free Growth Audit</strong>.
      We've got your details and will reach out within <strong>1 business day</strong> to book your strategy call.
    </p>

    <!-- Divider -->
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:22px;">
      <tr><td style="height:2px;background:linear-gradient(90deg,${C.copper},${C.verdigris},transparent);border-radius:2px;"></td></tr>
    </table>

    <!-- Summary table -->
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#fff;border-radius:10px;overflow:hidden;border:1px solid rgba(32,33,28,0.08);margin-bottom:28px;">
      <thead>
        <tr>
          <td colspan="2" style="padding:13px 18px;background:${C.verdigris};font-family:'Arial Narrow',Arial,sans-serif;font-weight:700;font-size:12px;letter-spacing:0.12em;text-transform:uppercase;color:${C.limewash};">
            Your Application Summary
          </td>
        </tr>
      </thead>
      <tbody>
        ${row('Full Name',       a.fullName)}
        ${row('Business',        a.businessName)}
        ${row('Phone',           a.phone)}
        ${row('Location',        a.location)}
        ${row('Jobs / Month',    a.jobsPerMonth)}
        ${row('Top Challenges',  challenges)}
        ${row('Decision Maker?', a.isOwner)}
        ${row('Investment Ready?', a.budget)}
      </tbody>
    </table>

    <!-- Body copy -->
    <p style="margin:0 0 26px;font-size:14px;color:rgba(32,33,28,0.7);line-height:1.7;">
      While you wait, jot down your biggest revenue goal for the next <strong>90 days</strong>. We'll use that on the call to build your custom growth roadmap — website, funnels, SEO, automation, all of it.
    </p>

    <!-- CTA -->
    <table role="presentation" cellpadding="0" cellspacing="0" style="margin-bottom:30px;">
      <tr>
        <td style="background:${C.copper};border-radius:6px;box-shadow:3px 3px 0 ${C.asphalt};">
          <a href="mailto:no-reply@techxserve.com" style="display:inline-block;padding:14px 30px;color:${C.limewash};font-weight:700;font-size:14px;font-family:system-ui,sans-serif;text-decoration:none;letter-spacing:0.02em;">
            Reply With Questions &rarr;
          </a>
        </td>
      </tr>
    </table>

    <p style="margin:0;font-size:12px;color:rgba(32,33,28,0.4);font-style:italic;line-height:1.6;">
      You're receiving this because you submitted an audit application at RoofScale. We don't send spam — ever.
    </p>
  `)
}

/* ─── Template 2: Owner Notification ────────────────────── */
function notificationHTML(payload) {
  const { qualified, submittedAt, answers: a } = payload
  const challenges = Array.isArray(a.challenges) ? a.challenges.join(', ') : a.challenges
  const date = new Date(submittedAt).toLocaleString('en-US', {
    weekday: 'short', year: 'numeric', month: 'short',
    day: 'numeric', hour: '2-digit', minute: '2-digit', timeZone: 'UTC',
  }) + ' UTC'

  return shell(`
    <!-- Badge -->
    <div style="margin-bottom:18px;">${badge(qualified)}</div>

    <!-- Title -->
    <h1 style="margin:0 0 4px;font-family:'Arial Narrow',Arial,sans-serif;font-weight:900;font-size:30px;text-transform:uppercase;color:${C.asphalt};line-height:1.05;">
      New Audit Lead
    </h1>
    <p style="margin:0 0 26px;font-size:12px;color:rgba(32,33,28,0.45);letter-spacing:0.04em;font-family:system-ui,sans-serif;">
      ${date}
    </p>

    <!-- Divider -->
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:22px;">
      <tr><td style="height:2px;background:linear-gradient(90deg,${C.copper},${C.verdigris},transparent);border-radius:2px;"></td></tr>
    </table>

    <!-- Lead details table -->
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#fff;border-radius:10px;overflow:hidden;border:1px solid rgba(32,33,28,0.08);margin-bottom:24px;">
      <thead>
        <tr>
          <td colspan="2" style="padding:13px 18px;background:${C.asphalt};font-family:'Arial Narrow',Arial,sans-serif;font-weight:700;font-size:12px;letter-spacing:0.12em;text-transform:uppercase;color:${C.limewash};">
            Lead Details
          </td>
        </tr>
      </thead>
      <tbody>
        ${row('Full Name',        a.fullName)}
        ${row('Email',            a.email)}
        ${row('Business',         a.businessName)}
        ${row('Phone',            a.phone)}
        ${row('Location',         a.location)}
        ${row('Jobs / Month',     a.jobsPerMonth)}
        ${row('Top Challenges',   challenges)}
        ${row('Decision Maker?',  a.isOwner)}
        ${row('Investment Ready?',a.budget)}
      </tbody>
    </table>

    <!-- Qualification note -->
    ${qualified
      ? `<div style="padding:14px 18px;background:rgba(46,110,94,0.1);border-left:4px solid ${C.verdigris};border-radius:0 8px 8px 0;">
           <p style="margin:0;font-weight:700;color:${C.verdigrisDk};font-size:14px;font-family:system-ui,sans-serif;">
             ✓ This lead meets all criteria. Follow up within 24 hours for best conversion.
           </p>
         </div>`
      : `<div style="padding:14px 18px;background:rgba(166,59,42,0.08);border-left:4px solid ${C.rustRed};border-radius:0 8px 8px 0;">
           <p style="margin:0;font-weight:700;color:${C.rustRed};font-size:14px;font-family:system-ui,sans-serif;">
             ✗ Does not meet qualification criteria (jobs/month, owner status, or budget). Standard follow-up only.
           </p>
         </div>`
    }
  `)
}

/* ─── Handler ────────────────────────────────────────────── */
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  try {
    const { qualified, submittedAt, answers } = req.body

    const sends = [
      // Owner notification — always sent
      resend.emails.send({
        from:    FROM,
        to:      [NOTIFY_TO],
        subject: `🏠 New Audit Lead: ${answers.fullName} — ${qualified ? 'QUALIFIED' : 'NOT QUALIFIED'}`,
        html:    notificationHTML({ qualified, submittedAt, answers }),
      }),
    ]

    // Lead confirmation — only if email provided
    if (answers.email && answers.email.includes('@')) {
      sends.push(
        resend.emails.send({
          from:    FROM,
          to:      [answers.email],
          subject: "Your Free Growth Audit Request — We'll Be In Touch Shortly",
          html:    confirmationHTML(answers),
        })
      )
    }

    const results = await Promise.allSettled(sends)
    const failed  = results.filter(r => r.status === 'rejected')
    if (failed.length) {
      console.error('[send-email] partial failure:', failed.map(f => f.reason))
    }

    return res.status(200).json({ ok: true })
  } catch (err) {
    console.error('[send-email] error:', err)
    return res.status(500).json({ error: 'Failed to send email', detail: err.message })
  }
}

import { SITE_META } from '../data/siteData'

export interface EnquiryPayload {
  name: string
  phone: string
  studentClass: string
  preferredBatch: string
  message: string
  source: 'Inline Enquiry Form' | 'Popup Enquiry Modal'
  honeypot?: string
}

export interface EnquirySubmitResult {
  sheetConfigured: boolean
  sheetSaved: boolean
  rateLimited?: boolean
  cooldownSeconds?: number
  whatsappUrl: string
}

const SHEET_WEBHOOK_URL = (import.meta.env.VITE_GOOGLE_SHEET_WEBHOOK_URL || '').trim()
const COOLDOWN_KEY = 'lilaba_last_enquiry_ts'
const COOLDOWN_MS = 15_000

export function buildWhatsAppEnquiryUrl(payload: EnquiryPayload): string {
  const lines = [
    'Namaste Devendrabhai Sir! New Admission Enquiry — Lilaba Education',
    '',
    `• Name: ${payload.name.trim()}`,
    `• Mobile: ${payload.phone.trim()}`,
    `• Standard: ${payload.studentClass}`,
    `• Preferred Batch: ${payload.preferredBatch}`,
  ]

  if (payload.message.trim()) {
    lines.push(`• Note: ${payload.message.trim()}`)
  }

  lines.push('', 'Please share annual admission details and a suitable time to visit the centre.')

  return `https://wa.me/${SITE_META.whatsappNumber}?text=${encodeURIComponent(lines.join('\n'))}`
}

function getRemainingCooldownSeconds(): number {
  try {
    const raw = window.sessionStorage.getItem(COOLDOWN_KEY)
    if (!raw) return 0
    const elapsed = Date.now() - Number(raw)
    if (elapsed < COOLDOWN_MS) {
      return Math.ceil((COOLDOWN_MS - elapsed) / 1000)
    }
  } catch {
    // Ignore storage errors in restricted browsing modes
  }
  return 0
}

function recordSubmitTimestamp() {
  try {
    window.sessionStorage.setItem(COOLDOWN_KEY, String(Date.now()))
  } catch {
    // Ignore storage errors
  }
}

/**
 * Silently posts the enquiry to the configured Google Apps Script Web App webhook
 * (using text/plain + no-cors so Google's 302 redirect never triggers CORS errors),
 * applies honeypot + 15s cooldown anti-spam protection, and always returns the
 * ready-to-tap WhatsApp link for Sir.
 */
export async function submitEnquiry(payload: EnquiryPayload): Promise<EnquirySubmitResult> {
  const whatsappUrl = buildWhatsAppEnquiryUrl(payload)

  // Honeypot anti-spam trap: silently ignore bot submissions without writing to the sheet
  if (payload.honeypot && payload.honeypot.trim().length > 0) {
    return {
      sheetConfigured: Boolean(SHEET_WEBHOOK_URL),
      sheetSaved: false,
      whatsappUrl,
    }
  }

  // Brief per-session cooldown prevents accidental double-submits or rapid spam floods
  const remaining = getRemainingCooldownSeconds()
  if (remaining > 0) {
    return {
      sheetConfigured: Boolean(SHEET_WEBHOOK_URL),
      sheetSaved: false,
      rateLimited: true,
      cooldownSeconds: remaining,
      whatsappUrl,
    }
  }

  if (!SHEET_WEBHOOK_URL) {
    return {
      sheetConfigured: false,
      sheetSaved: false,
      whatsappUrl,
    }
  }

  try {
    await fetch(SHEET_WEBHOOK_URL, {
      method: 'POST',
      mode: 'no-cors',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8',
      },
      body: JSON.stringify({
        timestamp: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
        name: payload.name.trim(),
        phone: payload.phone.trim(),
        studentClass: payload.studentClass,
        preferredBatch: payload.preferredBatch,
        message: payload.message.trim() || '-',
        source: payload.source,
      }),
    })

    recordSubmitTimestamp()

    return {
      sheetConfigured: true,
      sheetSaved: true,
      whatsappUrl,
    }
  } catch {
    return {
      sheetConfigured: true,
      sheetSaved: false,
      whatsappUrl,
    }
  }
}

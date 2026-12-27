import { SITE_META } from '../data/siteData'

export interface EnquiryPayload {
  name: string
  phone: string
  studentClass: string
  preferredBatch: string
  message: string
  source: 'Inline Enquiry Form' | 'Popup Enquiry Modal'
}

export interface EnquirySubmitResult {
  sheetConfigured: boolean
  sheetSaved: boolean
  whatsappUrl: string
}

const SHEET_WEBHOOK_URL = (import.meta.env.VITE_GOOGLE_SHEET_WEBHOOK_URL || '').trim()

export function buildWhatsAppEnquiryUrl(payload: EnquiryPayload): string {
  const lines = [
    'Namaste Sir! New Admission Enquiry — Lilaba Education',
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

/**
 * Silently posts the enquiry to the configured Google Apps Script Web App webhook
 * (using text/plain + no-cors so Google's 302 redirect never triggers CORS errors)
 * and always returns the ready-to-tap WhatsApp link for Sir.
 */
export async function submitEnquiry(payload: EnquiryPayload): Promise<EnquirySubmitResult> {
  const whatsappUrl = buildWhatsAppEnquiryUrl(payload)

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

export const DEFAULT_WHATSAPP_NUMBER = "8801605958636"

export function normalizeBangladeshPhoneNumber(phone: string): string {
  const digits = phone.replace(/\D/g, "")

  if (digits.startsWith("880")) {
    return digits
  }

  if (digits.startsWith("0")) {
    return `880${digits.slice(1)}`
  }

  return digits
}

export function buildWhatsAppUrl(
  message: string,
  whatsappNumber = DEFAULT_WHATSAPP_NUMBER
): string {
  const normalizedNumber = normalizeBangladeshPhoneNumber(whatsappNumber)
  const encodedMessage = encodeURIComponent(message)
  return `https://wa.me/${normalizedNumber}?text=${encodedMessage}`
}

export function buildTelUrl(phone: string): string {
  return `tel:+${normalizeBangladeshPhoneNumber(phone)}`
}

export function buildMapsSearchUrl(query: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`
}

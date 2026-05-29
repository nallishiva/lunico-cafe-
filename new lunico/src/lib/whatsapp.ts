export const WHATSAPP_NUMBER = "918179205222";
export const PHONE_DISPLAY = "+91 81792 05222";
export const ADDRESS =
  "3rd floor, Yes Bank Building, HT Rd, beside Alanati hotel, Pedda Bashirabad, Meenakshi Estate, Kompally, Hyderabad, Telangana 500055";

export function whatsappLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

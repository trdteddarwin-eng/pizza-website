const WHATSAPP_NUMBER = "50764753344";

export function whatsappOrderLink(itemName: string): string {
  const text = encodeURIComponent(
    `Hola! Me gustaría ordenar: ${itemName}`
  );
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
}

const WHATSAPP_NUMBER = "917387789078";

export function buildCartWhatsAppUrl({ items, total, customer }) {
  const lines = items.map(
    (item, i) => `${i + 1}. ${item.name} x${item.qty} - Rs.${item.price * item.qty}`
  );

  const message = [
    "New Order - Khushi's Crochet Studio",
    "",
    ...lines,
    "",
    `Total: Rs.${total}`,
    customer?.name ? `Name: ${customer.name}` : "",
    customer?.phone ? `Phone: ${customer.phone}` : "",
    customer?.address ? `Address: ${customer.address}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function buildCustomOrderWhatsAppUrl({ name, phone, itemType, notes }) {
  const message = [
    "Custom Order - Khushi's Crochet Studio",
    name ? `Name: ${name}` : "",
    phone ? `Phone: ${phone}` : "",
    itemType ? `Item: ${itemType}` : "",
    notes ? `Details: ${notes}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
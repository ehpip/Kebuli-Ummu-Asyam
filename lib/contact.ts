// Fill these in before publishing. While empty, the page shows a [marked] slot.
export const WHATSAPP_NUMBER: string = '62895636059412'; // digits only, with country code, like 62812...
export const KITCHEN_ADDRESS: string = '';

export function whatsappUrl(text = '') {
  return `https://wa.me/${WHATSAPP_NUMBER}${text && `?text=${encodeURIComponent(text)}`}`;
}

export const formatPrice = (price: number) => `$${price.toFixed(2)}`;

export function orderMessage(items: { name: string; price: number; quantity: number }[]) {
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  return [
    'Hello Arabian Rice, I would like to order:',
    ...items.map((item) => `${item.quantity} x ${item.name}, ${formatPrice(item.price * item.quantity)}`),
    `Total before delivery: ${formatPrice(total)}`,
  ].join('\n');
}

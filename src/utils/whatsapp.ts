import { CAFE_INFO } from '../data/cafeData';
import { OrderRecord, TableBooking } from '../types';

export function buildWhatsAppOrderUrl(order: OrderRecord): string {
  const lines = [
    `*New Order — ${CAFE_INFO.name}*`,
    `Order ID: #${order.id}`,
    `Type: ${order.orderType.toUpperCase()}`,
    `Payment: ${order.paymentMethod.toUpperCase()}`,
    `---`,
    ...order.items.map(
      (c) => `• ${c.quantity}x ${c.item.name.en} (Rs. ${(c.item.pricePkr * c.quantity).toLocaleString()})`
    ),
    `---`,
    `Total: Rs. ${order.totalPkr.toLocaleString()}`,
    `Customer: ${order.customerName} (${order.customerPhone})`,
    `Address: ${order.deliveryAddress || 'CBG Sports Complex Dine-In / Pickup'}`,
  ];
  return `https://wa.me/${CAFE_INFO.whatsappDigits}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export function buildWhatsAppBookingUrl(booking: TableBooking): string {
  const zoneLabel =
    booking.seatingZone === 'outdoor'
      ? 'Outdoor Garden Seating'
      : booking.seatingZone === 'family_indoor'
      ? 'Family Indoor Lounge'
      : 'Private Celebration Table';

  const lines = [
    `*Table Reservation — ${CAFE_INFO.name}*`,
    `Ref: #${booking.id}`,
    `Guest: ${booking.guestName} (${booking.phone})`,
    `Date: ${booking.date}`,
    `Time: ${booking.timeSlot}`,
    `Party Size: ${booking.guests} guests`,
    `Seating: ${zoneLabel}`,
    booking.occasion ? `Notes: ${booking.occasion}` : '',
  ].filter(Boolean);

  return `https://wa.me/${CAFE_INFO.whatsappDigits}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export function buildWhatsAppQuickUrl(message: string): string {
  return `https://wa.me/${CAFE_INFO.whatsappDigits}?text=${encodeURIComponent(message)}`;
}

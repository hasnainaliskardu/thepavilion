import React, { useState } from 'react';
import { CreditCard, Lock, MessageCircle, Minus, Plus, ShieldCheck, Trash2, X } from 'lucide-react';
import { usePavilion } from '../context/PavilionContext';
import { getCopy } from '../data/translations';
import { OrderRecord, PaymentMethod } from '../types';
import { buildWhatsAppOrderUrl } from '../utils/whatsapp';

export const CartDrawer: React.FC = () => {
  const {
    language,
    cart,
    isCartOpen,
    setIsCartOpen,
    updateCartQty,
    removeFromCart,
    cartSubtotal,
    profile,
    placeOrder,
    navigateTo,
  } = usePavilion();
  const t = getCopy(language);

  const [orderType, setOrderType] = useState<'delivery' | 'dine_in' | 'pickup'>('delivery');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('cod');
  const [customerName, setCustomerName] = useState(profile.fullName || '');
  const [customerPhone, setCustomerPhone] = useState(profile.phone || '');
  const [deliveryAddress, setDeliveryAddress] = useState(
    profile.defaultAddress || 'Phase II Cantt, Gujranwala (DOHS Phase 2)'
  );
  const [cardNumber, setCardNumber] = useState('');
  const [walletNumber, setWalletNumber] = useState(profile.savedWalletPhone || '');
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);
  const [submitting, setSubmitting] = useState(false);

  if (!isCartOpen) return null;

  const deliveryFee = orderType === 'delivery' ? (cartSubtotal >= 2500 ? 0 : 150) : 0;
  const totalPayable = cartSubtotal + deliveryFee;

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!cart.length || !customerName.trim() || !customerPhone.trim()) return;
    setSubmitting(true);
    const last4 =
      paymentMethod === 'card' && cardNumber.replace(/\s+/g, '').length >= 4
        ? cardNumber.replace(/\s+/g, '').slice(-4)
        : undefined;
    const created = await placeOrder({
      orderType,
      paymentMethod,
      paymentLast4: last4,
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim(),
      deliveryAddress:
        orderType === 'delivery' ? deliveryAddress.trim() : 'CBG Sports Complex, Phase II Cantt',
    });
    setSubmitting(false);
    setConfirmedOrder(created);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-[2px]">
      <div className="flex h-full w-full max-w-md flex-col bg-[#F4EFEA] text-[#3B140A] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#3B140A]/10 px-5 py-4 bg-white">
          <h2 className="font-display text-xl font-extrabold">{t.cart.title}</h2>
          <button
            type="button"
            onClick={() => {
              setConfirmedOrder(null);
              setIsCartOpen(false);
            }}
            className="rounded-full p-2 text-[#3B140A] hover:bg-[#3B140A]/10 cursor-pointer"
            aria-label="Close bag"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-5 py-5 space-y-5">
          {confirmedOrder ? (
            <div className="rounded-3xl bg-white p-6 text-center shadow-sm ring-1 ring-[#3B140A]/10 space-y-4">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#1E7E34]/12 text-[#1E7E34]">
                <ShieldCheck className="h-7 w-7" />
              </div>
              <h3 className="font-display text-2xl font-extrabold text-[#3B140A]">
                {language === 'ur' ? 'آرڈر موصول ہو گیا!' : 'Order Confirmed!'}
              </h3>
              <p className="text-sm text-[#5C3A2E] tabular-nums">
                #{confirmedOrder.id} · Rs. {confirmedOrder.totalPkr.toLocaleString()}
              </p>

              <div className="flex flex-col gap-2.5 pt-2">
                <a
                  href={buildWhatsAppOrderUrl(confirmedOrder)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1E7E34] px-5 py-3 text-sm font-semibold text-white transition hover:opacity-95"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>{t.cart.sendWhatsapp}</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setConfirmedOrder(null);
                    setIsCartOpen(false);
                    navigateTo('track');
                  }}
                  className="rounded-full bg-[#9D3311] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#7E280C] cursor-pointer"
                >
                  {language === 'ur' ? 'لائیو ٹریکنگ دیکھیں' : 'Track Order Live'}
                </button>
              </div>
            </div>
          ) : cart.length === 0 ? (
            <div className="rounded-3xl bg-white p-8 text-center ring-1 ring-[#3B140A]/10">
              <p className="text-sm text-[#5C3A2E]">{t.cart.empty}</p>
            </div>
          ) : (
            <>
              {/* Itemized List */}
              <div className="space-y-3">
                {cart.map(({ item, quantity }) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-3 rounded-2xl bg-white p-3.5 ring-1 ring-[#3B140A]/8"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-display text-sm font-bold text-[#3B140A]">
                        {item.name[language]}
                      </p>
                      <p className="mt-0.5 text-xs font-semibold text-[#9D3311] tabular-nums">
                        Rs. {(item.pricePkr * quantity).toLocaleString()}
                      </p>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => updateCartQty(item.id, -1)}
                        className="flex h-7 w-7 items-center justify-center rounded-full border border-[#3B140A]/15 hover:bg-[#3B140A] hover:text-white cursor-pointer"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-6 text-center text-xs font-bold tabular-nums">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateCartQty(item.id, 1)}
                        className="flex h-7 w-7 items-center justify-center rounded-full border border-[#3B140A]/15 hover:bg-[#3B140A] hover:text-white cursor-pointer"
                        aria-label="Increase quantity"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.id)}
                        className="ms-1 rounded-full p-1.5 text-[#8C6A5D] hover:text-[#9D3311] cursor-pointer"
                        aria-label="Remove item"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Order Checkout & Secure Payment Form */}
              <form id="pavilion-checkout-form" onSubmit={handleCheckout} className="space-y-4">
                {/* Order Type */}
                <div className="grid grid-cols-3 gap-1.5 rounded-xl bg-[#EFECE6] p-1">
                  {(['delivery', 'dine_in', 'pickup'] as const).map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setOrderType(type)}
                      className={`rounded-lg py-2 text-xs font-semibold transition cursor-pointer ${
                        orderType === type
                          ? 'bg-[#3B140A] text-white shadow-sm'
                          : 'text-[#5C3A2E] hover:text-[#3B140A]'
                      }`}
                    >
                      {type === 'delivery'
                        ? t.cart.delivery
                        : type === 'dine_in'
                        ? t.cart.dineIn
                        : t.cart.pickup}
                    </button>
                  ))}
                </div>

                {/* Customer Info */}
                <div className="space-y-2.5 rounded-2xl bg-white p-4 ring-1 ring-[#3B140A]/8">
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder={language === 'ur' ? 'آپ کا نام' : 'Your Full Name'}
                    className="w-full rounded-xl border border-[#3B140A]/15 bg-[#F4EFEA]/50 px-3.5 py-2 text-sm focus:border-[#9D3311] focus:outline-none"
                  />
                  <input
                    type="tel"
                    required
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="03XX-XXXXXXX"
                    dir="ltr"
                    className="w-full rounded-xl border border-[#3B140A]/15 bg-[#F4EFEA]/50 px-3.5 py-2 text-sm focus:border-[#9D3311] focus:outline-none"
                  />
                  {orderType === 'delivery' && (
                    <input
                      type="text"
                      required
                      value={deliveryAddress}
                      onChange={(e) => setDeliveryAddress(e.target.value)}
                      placeholder={
                        language === 'ur'
                          ? 'ڈیلیوری پتہ (فیز 2 کینٹ، گوجرانوالہ)'
                          : 'Street / House No, Phase II Cantt, Gujranwala'
                      }
                      className="w-full rounded-xl border border-[#3B140A]/15 bg-[#F4EFEA]/50 px-3.5 py-2 text-sm focus:border-[#9D3311] focus:outline-none"
                    />
                  )}
                </div>

                {/* Secure Payment Gateway */}
                <div className="space-y-3 rounded-2xl bg-white p-4 ring-1 ring-[#3B140A]/8">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1.5 text-xs font-bold text-[#3B140A]">
                      <Lock className="h-3.5 w-3.5 text-[#9D3311]" />
                      {t.cart.paymentMethod}
                    </span>
                    <span className="text-[11px] font-medium text-[#1E7E34]">AES-256 Encrypted</span>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    {(
                      [
                        { id: 'cod', label: language === 'ur' ? 'کیش آن ڈیلیوری' : 'Cash on Delivery' },
                        { id: 'jazzcash', label: 'JazzCash' },
                        { id: 'easypaisa', label: 'Easypaisa' },
                        { id: 'card', label: language === 'ur' ? 'ڈیبٹ / کریڈٹ کارڈ' : 'Visa / Mastercard' },
                      ] as const
                    ).map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setPaymentMethod(m.id)}
                        className={`rounded-xl border px-3 py-2 text-xs font-semibold transition cursor-pointer ${
                          paymentMethod === m.id
                            ? 'border-[#9D3311] bg-[#9D3311]/10 text-[#9D3311]'
                            : 'border-[#3B140A]/12 text-[#5C3A2E] hover:border-[#3B140A]/30'
                        }`}
                      >
                        {m.label}
                      </button>
                    ))}
                  </div>

                  {(paymentMethod === 'jazzcash' || paymentMethod === 'easypaisa') && (
                    <input
                      type="tel"
                      required
                      value={walletNumber}
                      onChange={(e) => setWalletNumber(e.target.value)}
                      placeholder={`${paymentMethod.toUpperCase()} Wallet (03XX-XXXXXXX)`}
                      dir="ltr"
                      className="w-full rounded-xl border border-[#3B140A]/15 bg-[#F4EFEA]/50 px-3.5 py-2 text-sm focus:border-[#9D3311] focus:outline-none"
                    />
                  )}

                  {paymentMethod === 'card' && (
                    <div className="space-y-2">
                      <div className="relative">
                        <CreditCard className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8C6A5D]" />
                        <input
                          type="text"
                          required
                          maxLength={19}
                          value={cardNumber}
                          onChange={(e) => setCardNumber(e.target.value)}
                          placeholder="4242 •••• •••• 4242"
                          dir="ltr"
                          className="w-full rounded-xl border border-[#3B140A]/15 bg-[#F4EFEA]/50 py-2 pe-3 ps-9 text-sm tabular-nums focus:border-[#9D3311] focus:outline-none"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <input
                          type="text"
                          required
                          placeholder="MM / YY"
                          maxLength={7}
                          dir="ltr"
                          className="rounded-xl border border-[#3B140A]/15 bg-[#F4EFEA]/50 px-3 py-2 text-sm tabular-nums focus:border-[#9D3311] focus:outline-none"
                        />
                        <input
                          type="password"
                          required
                          placeholder="CVC"
                          maxLength={4}
                          dir="ltr"
                          className="rounded-xl border border-[#3B140A]/15 bg-[#F4EFEA]/50 px-3 py-2 text-sm tabular-nums focus:border-[#9D3311] focus:outline-none"
                        />
                      </div>
                    </div>
                  )}
                </div>
              </form>
            </>
          )}
        </div>

        {/* Footer Totals */}
        {!confirmedOrder && cart.length > 0 && (
          <div className="border-t border-[#3B140A]/10 bg-white px-5 py-4 space-y-3">
            <div className="space-y-1 text-xs sm:text-sm">
              <div className="flex justify-between text-[#5C3A2E]">
                <span>{t.cart.subtotal}</span>
                <span className="tabular-nums font-semibold">Rs. {cartSubtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-[#5C3A2E]">
                <span>{t.cart.deliveryFee}</span>
                <span className="tabular-nums font-semibold">
                  {deliveryFee === 0 ? 'Free' : `Rs. ${deliveryFee}`}
                </span>
              </div>
              <div className="flex justify-between border-t border-[#3B140A]/10 pt-2 text-base font-extrabold text-[#3B140A]">
                <span>{t.cart.total}</span>
                <span className="tabular-nums text-[#9D3311]">Rs. {totalPayable.toLocaleString()}</span>
              </div>
            </div>

            <button
              type="submit"
              form="pavilion-checkout-form"
              disabled={submitting}
              className="w-full rounded-full bg-[#9D3311] py-3 text-sm font-bold text-white shadow-md transition hover:bg-[#7E280C] disabled:opacity-60 cursor-pointer"
            >
              {submitting
                ? language === 'ur'
                  ? 'آرڈر پراسیس ہو رہا ہے...'
                  : 'Processing Secure Order...'
                : t.cart.placeOrder}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

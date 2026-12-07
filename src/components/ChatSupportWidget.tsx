import React, { useState } from 'react';
import { MessageCircle, MessageSquare, Send, X } from 'lucide-react';
import { usePavilion } from '../context/PavilionContext';
import { CAFE_INFO } from '../data/cafeData';
import { getCopy } from '../data/translations';
import { buildWhatsAppQuickUrl } from '../utils/whatsapp';

interface ChatMsg {
  id: string;
  sender: 'guest' | 'concierge';
  text: string;
}

export const ChatSupportWidget: React.FC = () => {
  const { language, activeOrder } = usePavilion();
  const t = getCopy(language);
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMsg[]>([
    {
      id: 'welcome',
      sender: 'concierge',
      text:
        language === 'ur'
          ? 'السلام علیکم! دی پویلین کیفے میں خوش آمدید۔ اوقات، مینیو، لوکیشن یا آرڈر اسٹیٹس کے بارے میں پوچھیں۔'
          : 'Assalam o Alaikum! Welcome to The Pavilion Cafe Concierge. Ask about timings, menu prices, outdoor seating, or your live order.',
    },
  ]);

  const replyForQuery = (q: string): string => {
    const lower = q.toLowerCase();
    if (lower.includes('time') || lower.includes('open') || lower.includes('timing') || lower.includes('بجے')) {
      return language === 'ur'
        ? 'ہم روزانہ شام 4:30 بجے سے رات 1:00 بجے تک کھلے رہتے ہیں (لنچ اور ڈنر دستیاب ہیں)۔'
        : `We are open daily from 4:30 PM to 1:00 AM for lunch, dinner, coffee & delivery.`;
    }
    if (lower.includes('address') || lower.includes('location') || lower.includes('where') || lower.includes('کہاں')) {
      return language === 'ur'
        ? CAFE_INFO.addressUr
        : `We are located at ${CAFE_INFO.addressEn}.`;
    }
    if (lower.includes('order') || lower.includes('track') || lower.includes('آرڈر')) {
      if (activeOrder) {
        return `Your latest order #${activeOrder.id} is currently: ${activeOrder.stage.replace(/_/g, ' ')} (Est. ${activeOrder.estimatedMinutes} mins).`;
      }
      return 'You can add items directly to your Order Bag or send your order straight to our WhatsApp +92 339 8887876.';
    }
    if (lower.includes('menu') || lower.includes('price') || lower.includes('biryani') || lower.includes('burger')) {
      return 'Our menu features Smash Burgers (from Rs. 890), Shahi Saffron Biryani (Rs. 950), Belgian Chocolate Shake (Rs. 790), Loaded Fries (Rs. 740), and Karak Chai (Rs. 260).';
    }
    return language === 'ur'
      ? `تفصیلی رہنمائی یا فوری آرڈر کے لیے ہمارے واٹس ایپ ${CAFE_INFO.whatsappDisplay} یا فون ${CAFE_INFO.phoneDisplay} پر رابطہ کریں۔`
      : `For immediate table reservations or custom orders, reach our desk on WhatsApp ${CAFE_INFO.whatsappDisplay} or call ${CAFE_INFO.phoneDisplay}.`;
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    const guestText = input.trim();
    const userMsg: ChatMsg = { id: `u-${Date.now()}`, sender: 'guest', text: guestText };
    const botMsg: ChatMsg = {
      id: `c-${Date.now() + 1}`,
      sender: 'concierge',
      text: replyForQuery(guestText),
    };
    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput('');
  };

  return (
    <div className="fixed bottom-18 end-4 sm:bottom-6 sm:end-6 z-40">
      {open ? (
        <div className="w-[320px] sm:w-[350px] overflow-hidden rounded-3xl bg-[#F4EFEA] shadow-2xl ring-1 ring-[#3B140A]/15">
          <div className="flex items-center justify-between bg-[#2C0E05] px-4 py-3 text-[#F4EFEA]">
            <div>
              <h3 className="font-display text-sm font-bold">{t.chat.title}</h3>
              <p className="text-[11px] text-[#D7B2A1]">4:30 PM – 1:00 AM · Cantt Desk</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-full p-1.5 hover:bg-white/10 cursor-pointer"
              aria-label="Close concierge chat"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="max-h-64 space-y-2.5 overflow-y-auto p-3.5">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`max-w-[85%] rounded-2xl px-3.5 py-2 text-xs leading-relaxed ${
                  m.sender === 'guest'
                    ? 'ms-auto bg-[#9D3311] text-white'
                    : 'me-auto bg-white text-[#3B140A] ring-1 ring-[#3B140A]/8'
                }`}
              >
                {m.text}
              </div>
            ))}
          </div>

          <div className="border-t border-[#3B140A]/10 bg-white p-2.5 space-y-2">
            <form onSubmit={handleSend} className="flex items-center gap-1.5">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={t.chat.placeholder}
                className="w-full rounded-full bg-[#F4EFEA] px-3.5 py-2 text-xs text-[#3B140A] focus:outline-none"
              />
              <button
                type="submit"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#3B140A] text-white hover:bg-[#9D3311] cursor-pointer"
                aria-label="Send message"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>
            <a
              href={buildWhatsAppQuickUrl('Assalam o Alaikum, I need assistance from The Pavilion Cafe.')}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-1.5 rounded-full bg-[#1E7E34]/12 py-1.5 text-[11px] font-bold text-[#1E7E34] hover:bg-[#1E7E34] hover:text-white transition"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span>{t.chat.whatsappHandoff} ({CAFE_INFO.whatsappDisplay})</span>
            </a>
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="flex h-12 w-12 items-center justify-center rounded-full bg-[#2C0E05] text-[#F4EFEA] shadow-xl ring-2 ring-[#F4EFEA] transition hover:bg-[#9D3311] cursor-pointer"
          aria-label="Open live support chat"
        >
          <MessageSquare className="h-5 w-5" />
        </button>
      )}
    </div>
  );
};

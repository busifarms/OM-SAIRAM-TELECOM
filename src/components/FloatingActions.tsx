import { MessageCircle, Phone } from 'lucide-react';
import { BUSINESS, WHATSAPP_MESSAGES, buildWhatsAppUrl } from '../utils/enquiry';

export function FloatingActions() {
  const whatsappUrl = buildWhatsAppUrl(WHATSAPP_MESSAGES.general);

  return (
    <>
      {/* Desktop floating Call + WhatsApp quick actions */}
      <div className="fixed bottom-6 right-6 z-30 hidden flex-col items-end gap-2.5 md:flex">
        <a
          href={BUSINESS.phoneHref}
          aria-label={`Call OM SAIRAM TELECOM at ${BUSINESS.phoneDisplay}`}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-slate-400/25 bg-[#0B1120]/95 px-4 py-2.5 text-sm font-semibold text-slate-100 shadow-lg shadow-black/40 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-300/60 hover:text-white"
        >
          <Phone className="h-4 w-4 text-cyan-300" aria-hidden="true" />
          <span>Call {BUSINESS.phoneDisplay}</span>
        </a>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with OM SAIRAM TELECOM on WhatsApp"
          className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-cyan-300/35 bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-black/40 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1D4ED8]"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          <span>WhatsApp Us</span>
        </a>
      </div>

      {/* Compact mobile sticky bottom bar (52px tall; combined with 56px header < 13% of 844px viewport) */}
      <div
        className="fixed inset-x-0 bottom-0 z-30 flex h-[52px] items-stretch border-t border-slate-400/20 bg-[#080D19]/95 backdrop-blur-md md:hidden"
        role="region"
        aria-label="Quick contact actions"
      >
        <a
          href={BUSINESS.phoneHref}
          className="flex flex-1 items-center justify-center gap-2 border-r border-slate-400/15 text-sm font-semibold text-slate-100 active:bg-slate-800"
        >
          <Phone className="h-4 w-4 text-cyan-300" aria-hidden="true" />
          <span>Call Now</span>
        </a>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-1 items-center justify-center gap-2 bg-[#2563EB] text-sm font-semibold text-white active:bg-[#1D4ED8]"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
      </div>
    </>
  );
}

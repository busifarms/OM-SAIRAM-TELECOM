import { useState, type FormEvent } from 'react';
import { Check, Clock, Copy, ExternalLink, MapPin, MessageCircle, Navigation, Phone } from 'lucide-react';
import {
  BUSINESS,
  WHATSAPP_MESSAGES,
  buildContactWhatsAppMessage,
  buildWhatsAppUrl,
  validateContactForm,
  type ContactFormErrors,
  type ContactFormValues,
} from '../utils/enquiry';

export function LocationAndContactSection() {
  const [values, setValues] = useState<ContactFormValues>({
    name: '',
    phone: '',
    message: '',
  });
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateContactForm(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setSubmittedMessage(null);
      return;
    }

    const formatted = buildContactWhatsAppMessage(values);
    setSubmittedMessage(formatted);
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!submittedMessage) return;
    try {
      await navigator.clipboard.writeText(submittedMessage);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const handleReset = () => {
    setValues({ name: '', phone: '', message: '' });
    setErrors({});
    setSubmittedMessage(null);
    setCopied(false);
  };

  const generalWhatsApp = buildWhatsAppUrl(WHATSAPP_MESSAGES.general);

  return (
    <>
      {/* Location section with embedded Google Map */}
      <section
        id="location"
        aria-labelledby="location-heading"
        className="border-b border-slate-400/12 bg-[#060A13] py-16 lg:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="flex flex-col justify-between rounded-2xl border border-slate-400/14 bg-[#0B1120] p-6 sm:p-8 lg:col-span-5">
              <div>
                <p className="text-xs font-medium tracking-[0.06em] text-cyan-300">
                  Rabindrapally · Kolkata 700101
                </p>
                <h2
                  id="location-heading"
                  className="mt-2 font-display text-[clamp(1.75rem,3vw,2.35rem)] font-semibold leading-tight tracking-[-0.02em] text-white"
                >
                  Visit Our Store in Kestopur
                </h2>

                <div className="mt-6 space-y-5 border-t border-slate-400/12 pt-6">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-cyan-300" aria-hidden="true" />
                    <div>
                      <p className="text-sm font-semibold text-white">{BUSINESS.name}</p>
                      <p className="mt-1 text-sm leading-relaxed text-slate-300">
                        {BUSINESS.addressLine1},{' '}
                        {BUSINESS.addressLine2}
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        {BUSINESS.landmark} · Plus Code: {BUSINESS.plusCode}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-5 w-5 shrink-0 text-cyan-300" aria-hidden="true" />
                    <div>
                      <p className="text-xs text-slate-400">Opening Hours</p>
                      <p className="mt-0.5 text-sm font-medium text-slate-100 tabular-nums">
                        {BUSINESS.hours.weekday}
                      </p>
                      <p className="text-sm text-slate-300 tabular-nums">
                        {BUSINESS.hours.sunday}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-5 w-5 shrink-0 text-cyan-300" aria-hidden="true" />
                    <div>
                      <p className="text-xs text-slate-400">Phone &amp; WhatsApp</p>
                      <a
                        href={BUSINESS.phoneHref}
                        className="mt-0.5 inline-block font-mono text-base font-medium text-white tabular-nums transition-colors hover:text-cyan-300"
                      >
                        {BUSINESS.phoneDisplay}
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                <a
                  href={BUSINESS.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2.5 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#1D4ED8]"
                >
                  <Navigation className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Get Directions</span>
                </a>

                <a
                  href={BUSINESS.phoneHref}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-slate-400/25 px-4 py-2.5 text-sm font-semibold text-slate-100 whitespace-nowrap transition-colors hover:border-cyan-400/50 hover:text-white"
                >
                  <Phone className="h-4 w-4 shrink-0 text-cyan-300" aria-hidden="true" />
                  <span>Call Now</span>
                </a>

                <a
                  href={generalWhatsApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-cyan-400/30 bg-cyan-500/10 px-4 py-2.5 text-sm font-semibold text-cyan-200 whitespace-nowrap transition-colors hover:bg-cyan-500/20 sm:col-span-2 lg:col-span-1 xl:col-span-2"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>WhatsApp Us</span>
                </a>
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-slate-400/14 bg-[#0B1120] lg:col-span-7">
              <div className="relative h-full min-h-[320px] w-full sm:min-h-[380px]">
                <iframe
                  title="OM SAIRAM TELECOM Kestopur location on Google Maps"
                  src={BUSINESS.embedMapUrl}
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                  className="h-full w-full min-h-[340px] border-0 sm:min-h-[420px]"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact section with functional WhatsApp enquiry form */}
      <section
        id="contact"
        aria-labelledby="contact-heading"
        className="border-b border-slate-400/12 bg-[#080D19] py-16 lg:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-medium tracking-[0.06em] text-cyan-300">
                Get in touch
              </p>
              <h2
                id="contact-heading"
                className="mt-2 font-display text-[clamp(1.75rem,3vw,2.4rem)] font-semibold leading-tight tracking-[-0.02em] text-white"
              >
                Send an Enquiry
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">
                Have a question about a specific smartphone, smartwatch, or accessory? Fill out
                the form to prepare a ready-to-send WhatsApp enquiry directly to our store — no
                waiting for email replies.
              </p>

              <div className="mt-8 space-y-4 border-t border-slate-400/12 pt-6 text-sm">
                <div>
                  <p className="text-xs text-slate-400">Direct phone</p>
                  <a
                    href={BUSINESS.phoneHref}
                    className="mt-1 inline-block font-mono text-base text-white tabular-nums transition-colors hover:text-cyan-300"
                  >
                    {BUSINESS.phoneDisplay}
                  </a>
                </div>

                <div>
                  <p className="text-xs text-slate-400">Store location</p>
                  <p className="mt-1 leading-relaxed text-slate-300">{BUSINESS.fullAddress}</p>
                  <p className="mt-1 text-xs text-slate-500">
                    {BUSINESS.landmark} · GST: {BUSINESS.gst}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <a
                    href={BUSINESS.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-cyan-300 transition-colors hover:text-cyan-200"
                  >
                    <span>Open listing in Google Maps</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 pt-2">
                  <a
                    href={BUSINESS.social.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-400/20 bg-[#0B1120] px-3.5 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-blue-400/60 hover:text-white"
                  >
                    <span>Facebook</span>
                    <ExternalLink className="h-3 w-3 text-blue-400" aria-hidden="true" />
                  </a>
                  <a
                    href={BUSINESS.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-400/20 bg-[#0B1120] px-3.5 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-pink-400/60 hover:text-white"
                  >
                    <span>Instagram</span>
                    <ExternalLink className="h-3 w-3 text-pink-400" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-slate-400/14 bg-[#0B1120] p-6 sm:p-8">
                {submittedMessage ? (
                  <div
                    role="status"
                    aria-live="polite"
                    data-testid="contact-confirmation"
                    className="space-y-5"
                  >
                    <div className="flex items-start gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-cyan-500/15 text-cyan-300">
                        <Check className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="font-display text-xl font-semibold text-white">
                          Your WhatsApp Enquiry Is Ready
                        </h3>
                        <p className="mt-1 text-sm text-slate-400">
                          Review your message below, then tap Send via WhatsApp to start the chat
                          with {BUSINESS.name}.
                        </p>
                      </div>
                    </div>

                    <pre className="whitespace-pre-wrap rounded-xl border border-slate-400/15 bg-[#060A13] p-4 font-sans text-sm leading-relaxed text-slate-200">
                      {submittedMessage}
                    </pre>

                    <div className="flex flex-wrap items-center gap-3">
                      <a
                        href={buildWhatsAppUrl(submittedMessage)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
                      >
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                        <span>Send via WhatsApp</span>
                      </a>

                      <button
                        type="button"
                        onClick={handleCopy}
                        className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-slate-400/25 px-4 py-2.5 text-sm font-semibold text-slate-100 transition-colors hover:border-cyan-400/50 hover:text-white"
                      >
                        {copied ? (
                          <>
                            <Check className="h-4 w-4 text-cyan-300" aria-hidden="true" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-4 w-4 text-slate-300" aria-hidden="true" />
                            <span>Copy Message</span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={handleReset}
                        className="min-h-[44px] px-3 py-2 text-sm font-medium text-slate-400 transition-colors hover:text-white"
                      >
                        Edit details
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="enquiry-name"
                          className="block text-sm font-medium text-slate-200"
                        >
                          Your Name
                        </label>
                        <input
                          id="enquiry-name"
                          name="name"
                          type="text"
                          autoComplete="name"
                          value={values.name}
                          onChange={(event) => {
                            setValues((prev) => ({ ...prev, name: event.target.value }));
                            if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                          }}
                          placeholder="e.g. Subham Roy"
                          aria-invalid={Boolean(errors.name)}
                          aria-describedby={errors.name ? 'enquiry-name-error' : undefined}
                          className="mt-2 block min-h-[44px] w-full rounded-lg border border-slate-400/20 bg-[#060A13] px-3.5 py-2.5 text-base text-white placeholder:text-slate-500 transition-colors focus:border-cyan-400 focus:outline-none sm:text-sm"
                        />
                        {errors.name && (
                          <p
                            id="enquiry-name-error"
                            role="alert"
                            className="mt-1.5 text-xs text-rose-300"
                          >
                            {errors.name}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="enquiry-phone"
                          className="block text-sm font-medium text-slate-200"
                        >
                          Phone Number
                        </label>
                        <input
                          id="enquiry-phone"
                          name="phone"
                          type="tel"
                          autoComplete="tel"
                          value={values.phone}
                          onChange={(event) => {
                            setValues((prev) => ({ ...prev, phone: event.target.value }));
                            if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                          }}
                          placeholder="e.g. 98317 79007"
                          aria-invalid={Boolean(errors.phone)}
                          aria-describedby={errors.phone ? 'enquiry-phone-error' : undefined}
                          className="mt-2 block min-h-[44px] w-full rounded-lg border border-slate-400/20 bg-[#060A13] px-3.5 py-2.5 font-mono text-base text-white placeholder:font-sans placeholder:text-slate-500 transition-colors focus:border-cyan-400 focus:outline-none tabular-nums sm:text-sm"
                        />
                        {errors.phone && (
                          <p
                            id="enquiry-phone-error"
                            role="alert"
                            className="mt-1.5 text-xs text-rose-300"
                          >
                            {errors.phone}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-message"
                        className="block text-sm font-medium text-slate-200"
                      >
                        Message
                      </label>
                      <textarea
                        id="enquiry-message"
                        name="message"
                        rows={4}
                        value={values.message}
                        onChange={(event) => {
                          setValues((prev) => ({ ...prev, message: event.target.value }));
                          if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                        }}
                        placeholder="Tell us the smartphone model, budget, smartwatch, or accessory you are looking for..."
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby={errors.message ? 'enquiry-message-error' : undefined}
                        className="mt-2 block w-full resize-y rounded-lg border border-slate-400/20 bg-[#060A13] px-3.5 py-2.5 text-base leading-relaxed text-white placeholder:text-slate-500 transition-colors focus:border-cyan-400 focus:outline-none sm:text-sm"
                      />
                      {errors.message && (
                        <p
                          id="enquiry-message-error"
                          role="alert"
                          className="mt-1.5 text-xs text-rose-300"
                        >
                          {errors.message}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                      <button
                        type="submit"
                        className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
                      >
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                        <span>Prepare WhatsApp Enquiry</span>
                      </button>
                      <p className="text-xs text-slate-500">
                        Opens directly in WhatsApp · No account required
                      </p>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

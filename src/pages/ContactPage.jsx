import { Mail, MapPin, Phone, Clock, MessageCircle } from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { FadeIn } from '../components/animations/MotionPrimitives';
import ContactForm from '../components/forms/ContactForm';
import { COMPANY } from '../data/company';

export default function ContactPage() {
  useDocumentTitle(
    'Contact Us',
    'Get in touch with Kadamba Software Private Limited in Madhapur, Hyderabad via our contact form, email, phone, or WhatsApp.'
  );

  const whatsappUrl = `https://wa.me/${COMPANY.rawPhone}`;
  const mapEmbedUrl =
    'https://maps.google.com/maps?q=17.442396,78.401332&t=&z=17&ie=UTF8&iwloc=&output=embed';
  const mapDirectUrl = 'https://maps.app.goo.gl/WsQ4DDs26sMX6zue7';

  return (
    <>
      {/* Clean Typographic Header (no eyebrow card background) */}
      <section className="border-b border-[#E5E7EB] bg-white pt-[clamp(6.5rem,12vw,9.5rem)] pb-[clamp(2.5rem,5vw,4rem)]">
        <div className="fluid-container">
          <FadeIn className="max-w-3xl">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-[#57952D] sm:text-sm">
              Contact Us
            </p>
            <h1 className="fluid-h1 mt-3 font-display font-extrabold tracking-tight text-[#263238]">
              Have an Idea?{' '}
              <span className="text-[#57952D]">Let’s Build Something Meaningful.</span>
            </h1>
            <p className="fluid-lead mt-4 text-[#64748B]">
              Share your project requirements or consulting questions. Our Hyderabad team will
              respond promptly.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Equal 50/50 Split: Contact Information & Send Us a Message (No background cards) */}
      <section className="fluid-section bg-white">
        <div className="fluid-container">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
            {/* Left Half: Contact Information */}
            <div className="flex flex-col justify-between lg:border-r lg:border-[#E5E7EB] lg:pr-12">
              <div>
                <h2 className="font-display text-2xl font-bold text-[#263238] sm:text-3xl">
                  Contact Information
                </h2>
                <p className="mt-2 text-sm text-[#64748B]">
                  Reach out directly to our Madhapur, Hyderabad office.
                </p>

                <div className="mt-8 space-y-6 text-sm text-[#64748B] sm:text-base">
                  <div className="flex items-start gap-4">
                    <Mail className="mt-1 h-5 w-5 shrink-0 text-[#57952D]" />
                    <div className="min-w-0">
                      <p className="font-display text-sm font-bold text-[#263238]">Email</p>
                      <a href={`mailto:${COMPANY.email}`} className="break-all hover:text-[#57952D]">
                        {COMPANY.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <Phone className="mt-1 h-5 w-5 shrink-0 text-[#57952D]" />
                    <div>
                      <p className="font-display text-sm font-bold text-[#263238]">Phone</p>
                      <a
                        href={`tel:${COMPANY.phone.replace(/\s+/g, '')}`}
                        className="hover:text-[#57952D]"
                      >
                        {COMPANY.phone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#57952D]" />
                    <div>
                      <p className="font-display text-sm font-bold text-[#263238]">
                        Office Address
                      </p>
                      <p className="leading-relaxed">{COMPANY.headquarters}</p>
                      <a
                        href={mapDirectUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1 inline-block text-xs font-semibold text-[#57952D] hover:underline"
                      >
                        View exact pin on Google Maps →
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <Clock className="mt-1 h-5 w-5 shrink-0 text-[#57952D]" />
                    <div>
                      <p className="font-display text-sm font-bold text-[#263238]">
                        Office Hours
                      </p>
                      <p>{COMPANY.officeHours}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* WhatsApp Pill Button */}
              <div className="mt-9">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full border border-[#57952D] bg-[#F4F8F1] px-7 py-3 text-sm font-semibold text-[#57952D] transition-colors hover:bg-[#57952D] hover:text-white sm:w-auto"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" />
                  <span>Chat on WhatsApp ({COMPANY.phone})</span>
                </a>
              </div>
            </div>

            {/* Right Half: Send Us a Message */}
            <div>
              <h2 className="font-display text-2xl font-bold text-[#263238] sm:text-3xl">
                Send Us a Message
              </h2>
              <p className="mt-2 text-sm text-[#64748B]">
                Select a service, describe your project, and we will follow up shortly.
              </p>
              <div className="mt-8">
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Full-Width Location Map */}
      <section className="w-full border-t border-[#E5E7EB] bg-[#F8FAFC]">
        <div className="w-full">
          <iframe
            title="Kadamba Software Private Limited — Madhapur, Hyderabad Location Map"
            src={mapEmbedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="block h-[340px] w-full border-0 sm:h-[420px] lg:h-[460px]"
            allowFullScreen
          />
        </div>
      </section>
    </>
  );
}

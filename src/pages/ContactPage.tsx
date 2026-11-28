import React, { useState } from 'react';
import { Check, MapPin, Mail, Clock } from 'lucide-react';

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Order & Sizing Inquiry');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="bg-[#080808] text-[#EAE8E2] min-h-screen">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12 py-14 lg:py-20">
        <div className="pb-12 border-b border-[#EAE8E2]/10 max-w-3xl">
          <p className="font-mono text-xs tracking-[0.18em] text-[#666666] uppercase">
            Client Concierge & Studio
          </p>
          <h1 className="mt-2 font-display text-5xl sm:text-7xl font-extrabold tracking-[0.04em] text-[#EAE8E2]">
            CONTACT RØGUE
          </h1>
          <p className="mt-4 text-base text-[#A7A7A7] leading-relaxed">
            Private studio appointments, sizing guidance, Oman courier coordination, and
            editorial press inquiries.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Studio Information */}
          <div className="lg:col-span-5 space-y-8">
            <div className="border-b border-[#EAE8E2]/10 pb-6 space-y-3">
              <div className="flex items-center gap-2.5 text-xs font-mono uppercase tracking-[0.14em] text-[#666666]">
                <MapPin className="w-4 h-4 text-[#A7A7A7]" aria-hidden="true" />
                <span>Muscat Flagship Studio</span>
              </div>
              <p className="text-base text-[#EAE8E2]">
                Building 14, Way 2814, Al Qurum<br />
                Muscat 112, Sultanate of Oman
              </p>
            </div>

            <div className="border-b border-[#EAE8E2]/10 pb-6 space-y-3">
              <div className="flex items-center gap-2.5 text-xs font-mono uppercase tracking-[0.14em] text-[#666666]">
                <Clock className="w-4 h-4 text-[#A7A7A7]" aria-hidden="true" />
                <span>Studio Hours</span>
              </div>
              <p className="text-sm text-[#A7A7A7]">
                Saturday — Thursday: 14:00 – 22:00 GST<br />
                Friday: By Private Appointment
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-2.5 text-xs font-mono uppercase tracking-[0.14em] text-[#666666]">
                <Mail className="w-4 h-4 text-[#A7A7A7]" aria-hidden="true" />
                <span>Direct Channels</span>
              </div>
              <p className="font-mono text-sm text-[#EAE8E2]">
                concierge@rogue-oman.com
              </p>
              <p className="font-mono text-sm text-[#A7A7A7]">
                press@rogue-oman.com
              </p>
            </div>
          </div>

          {/* Interactive Inquiry Form */}
          <div className="lg:col-span-7 bg-[#151515] border border-[#EAE8E2]/10 p-6 sm:p-10">
            {submitted ? (
              <div className="py-12 text-center space-y-4">
                <div className="mx-auto w-12 h-12 border border-[#EAE8E2]/25 flex items-center justify-center bg-[#080808]">
                  <Check className="w-5 h-5 text-[#EAE8E2]" aria-hidden="true" />
                </div>
                <h2 className="font-display text-3xl font-bold tracking-[0.04em]">
                  DISPATCH RECEIVED
                </h2>
                <p className="text-sm text-[#A7A7A7] max-w-md mx-auto">
                  Thank you, {name}. Our Muscat studio team will respond to{' '}
                  <span className="text-[#EAE8E2]">{email}</span> within one business day.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName('');
                    setEmail('');
                    setMessage('');
                  }}
                  className="mt-4 px-6 py-3 border border-[#EAE8E2]/20 hover:bg-[#EAE8E2] hover:text-[#080808] text-xs font-semibold tracking-[0.12em] uppercase transition-colors cursor-pointer"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-mono uppercase tracking-[0.12em] text-[#A7A7A7] mb-2"
                    >
                      Full Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Tariq Al-Harthy"
                      className="w-full bg-[#080808] border border-[#EAE8E2]/15 px-4 py-3 text-sm text-[#EAE8E2] placeholder:text-[#666666] focus:outline-none focus:border-[#EAE8E2]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-mono uppercase tracking-[0.12em] text-[#A7A7A7] mb-2"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@domain.om"
                      className="w-full bg-[#080808] border border-[#EAE8E2]/15 px-4 py-3 text-sm text-[#EAE8E2] placeholder:text-[#666666] focus:outline-none focus:border-[#EAE8E2]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-topic"
                    className="block text-xs font-mono uppercase tracking-[0.12em] text-[#A7A7A7] mb-2"
                  >
                    Inquiry Type
                  </label>
                  <select
                    id="contact-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full bg-[#080808] border border-[#EAE8E2]/15 px-4 py-3 text-sm text-[#EAE8E2] focus:outline-none focus:border-[#EAE8E2]"
                  >
                    <option value="Order & Sizing Inquiry">Order & Sizing Inquiry</option>
                    <option value="Muscat Studio Fitting">Private Muscat Studio Fitting</option>
                    <option value="Press & Editorial Pulls">Press & Editorial Pulls</option>
                    <option value="Stockist Inquiry">Stockist & Wholesale Inquiry</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-mono uppercase tracking-[0.12em] text-[#A7A7A7] mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your sizing questions, order details, or studio appointment request..."
                    className="w-full bg-[#080808] border border-[#EAE8E2]/15 px-4 py-3 text-sm text-[#EAE8E2] placeholder:text-[#666666] focus:outline-none focus:border-[#EAE8E2]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full sm:w-auto min-h-[48px] px-8 py-3.5 bg-[#EAE8E2] hover:bg-[#A7A7A7] text-[#080808] text-xs font-bold tracking-[0.14em] uppercase transition-colors cursor-pointer"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

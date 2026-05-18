'use client';
import { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Send } from 'lucide-react';

export default function ContactPage() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const set = (f: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm(p => ({ ...p, [f]: e.target.value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In production: send to API route or email service
    setSent(true);
    setForm({ name: '', email: '', message: '' });
  };

  const info = [
    { icon: MapPin, label: 'Address', value: 'Shop # 8, Al-Zahra Arcade, Aga Khan III Rd (Garden Road), Soldier Bazaar, Karachi,Karachi, Pakistan' },
    { icon: Phone, label: 'Phone', value: '+92 306 2012125' },
    { icon: Mail, label: 'Email', value: 'info@lohanaskin.com' },
    { icon: Clock, label: 'Hours', value: 'Mon–Sat: 12:00 PM – 4:00 PM' },
  ];

  return (
    <>
      {/* Header */}
      <section
        className="pt-36 pb-20 text-center"
        style={{ background: 'linear-gradient(135deg, #e8f9fb 0%, #c8f0f5 100%)' }}
      >
        <div className="max-w-xl mx-auto px-6">
          <p className="text-brand text-sm font-semibold tracking-widest uppercase mb-3">Get In Touch</p>
          <h1 className="section-title">Contact Us</h1>
          <p className="text-slate-500 leading-relaxed">Have a question or want to book an appointment? We're here to help.</p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16">
          {/* Info */}
          <div>
            <h2 className="font-display text-3xl mb-8" style={{ color: '#0d4a52' }}>Clinic Information</h2>
            <div className="space-y-6 mb-10">
              {info.map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex gap-4 items-start">
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                    style={{ background: 'var(--brand-pale)' }}>
                    <Icon size={18} style={{ color: 'var(--brand)' }} />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-0.5">{label}</p>
                    <p className="text-slate-700 text-sm">{value}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Map placeholder */}
            <div
              className="rounded-2xl overflow-hidden border border-teal-100 flex items-center justify-center"
              style={{ height: 220, background: 'var(--brand-pale)' }}
            >
              <div className="text-center">
                <MapPin size={36} style={{ color: 'var(--brand)' }} className="mx-auto mb-2" />
                <p className="text-sm text-slate-500">
                  Embed your Google Map here
                </p>
                <p className="text-xs text-slate-400 mt-1">Replace with {'<iframe>'} from Google Maps</p>
              </div>
            </div>
          </div>

          {/* Form */}
          <div>
            <h2 className="font-display text-3xl mb-8" style={{ color: '#0d4a52' }}>Send a Message</h2>
            {sent ? (
              <div className="rounded-2xl p-10 text-center" style={{ background: 'var(--brand-pale)' }}>
                <span className="text-5xl block mb-4">💌</span>
                <h3 className="font-display text-2xl mb-2" style={{ color: '#0d4a52' }}>Message Sent!</h3>
                <p className="text-slate-500 text-sm">We'll get back to you within 24 hours.</p>
                <button className="btn-primary mt-6" onClick={() => setSent(false)}>Send Another</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Full Name *</label>
                  <input type="text" required className="input-field" placeholder="Your name"
                    value={form.name} onChange={set('name')} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Email Address *</label>
                  <input type="email" required className="input-field" placeholder="you@email.com"
                    value={form.email} onChange={set('email')} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Message *</label>
                  <textarea required className="input-field resize-none" rows={6}
                    placeholder="How can we help you?"
                    value={form.message} onChange={set('message')} />
                </div>
                <button type="submit" className="btn-primary w-full justify-center py-4">
                  Send Message <Send size={16} />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

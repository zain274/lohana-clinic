'use client';
import { useState } from 'react';
import { supabase } from '@/lib/supabase';
import { CheckCircle, Calendar, User, Mail, Phone, MessageSquare } from 'lucide-react';

const services = [
  'Signature Facial',
  'Acne Therapy',
  'Anti-Aging Treatment',
  'Laser Therapy',
  'Chemical Peel',
  'Hydrafacial',
  'Free Skin Consultation',
];

const timeSlots = [
  '9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
  '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM',
];

type FormData = {
  name: string;
  email: string;
  phone: string;
  service: string;
  date: string;
  time: string;
  message: string;
};

const empty: FormData = { name: '', email: '', phone: '', service: '', date: '', time: '', message: '' };

export default function BookPage() {
  const [form, setForm] = useState<FormData>(empty);
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const set = (field: keyof FormData) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMsg('');

    try {
      const { error } = await supabase.from('appointments').insert([form]);
      if (error) throw error;
      setStatus('success');
      setForm(empty);
    } catch (err: unknown) {
      setStatus('error');
      setErrorMsg(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    }
  };

  const today = new Date().toISOString().split('T')[0];

  return (
    <>
      {/* Header */}
      <section
        className="pt-36 pb-16 text-center relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #e8f9fb 0%, #c8f0f5 100%)' }}
      >
        <div className="max-w-xl mx-auto px-6">
          <p className="text-brand text-sm font-semibold tracking-widest uppercase mb-3">Easy Online Booking</p>
          <h1 className="section-title">Book an Appointment</h1>
          <p className="text-slate-500 leading-relaxed">
            Fill in your details below and we'll confirm your slot within a few hours.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-2xl mx-auto px-6">
          {status === 'success' ? (
            <div
              className="rounded-3xl p-12 text-center"
              style={{ background: 'var(--brand-pale)', border: '2px solid rgba(42,184,200,0.2)' }}
            >
              <div
                className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6"
                style={{ background: 'var(--brand)' }}
              >
                <CheckCircle size={36} className="text-white" />
              </div>
              <h2 className="font-display text-4xl mb-3" style={{ color: '#0d4a52' }}>Booking Confirmed!</h2>
              <p className="text-slate-600 leading-relaxed mb-8">
                Thank you! We've received your appointment request. Our team will contact you shortly to confirm your slot.
              </p>
              <button
                onClick={() => setStatus('idle')}
                className="btn-primary"
              >
                Book Another Appointment
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="rounded-3xl p-8 md:p-12 shadow-sm border border-teal-100 bg-white"
            >
              <div className="grid md:grid-cols-2 gap-5">
                {/* Name */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    <User size={14} className="inline mr-1" style={{ color: 'var(--brand)' }} />
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    className="input-field"
                    placeholder="Your full name"
                    value={form.name}
                    onChange={set('name')}
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    <Mail size={14} className="inline mr-1" style={{ color: 'var(--brand)' }} />
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    className="input-field"
                    placeholder="you@email.com"
                    value={form.email}
                    onChange={set('email')}
                  />
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    <Phone size={14} className="inline mr-1" style={{ color: 'var(--brand)' }} />
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    className="input-field"
                    placeholder="+92 300 000 0000"
                    value={form.phone}
                    onChange={set('phone')}
                  />
                </div>

                {/* Service */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    ✨ Service *
                  </label>
                  <select required className="input-field" value={form.service} onChange={set('service')}>
                    <option value="">Select a treatment</option>
                    {services.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>

                {/* Date */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    <Calendar size={14} className="inline mr-1" style={{ color: 'var(--brand)' }} />
                    Preferred Date *
                  </label>
                  <input
                    type="date"
                    required
                    className="input-field"
                    min={today}
                    value={form.date}
                    onChange={set('date')}
                  />
                </div>

                {/* Time */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    🕐 Preferred Time *
                  </label>
                  <select required className="input-field" value={form.time} onChange={set('time')}>
                    <option value="">Select a time</option>
                    {timeSlots.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>

                {/* Message */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    <MessageSquare size={14} className="inline mr-1" style={{ color: 'var(--brand)' }} />
                    Additional Notes (optional)
                  </label>
                  <textarea
                    className="input-field resize-none"
                    rows={3}
                    placeholder="Any skin concerns or special requests..."
                    value={form.message}
                    onChange={set('message')}
                  />
                </div>
              </div>

              {status === 'error' && (
                <div className="mt-5 p-4 rounded-xl bg-red-50 border border-red-100 text-red-600 text-sm">
                  {errorMsg}
                </div>
              )}

              <button
                type="submit"
                disabled={status === 'loading'}
                className="btn-primary w-full justify-center mt-8 text-base py-4"
              >
                {status === 'loading' ? 'Booking...' : 'Confirm Appointment'}
              </button>
              <p className="text-center text-xs text-slate-400 mt-4">
                We'll confirm your appointment via email or phone within a few hours.
              </p>
            </form>
          )}
        </div>
      </section>
    </>
  );
}

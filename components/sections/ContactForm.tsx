'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import FadeUp from '@/components/ui/FadeUp';

const projectTypes = [
  'UI/UX Design',
  'Landing Page Design',
  'Website Redesign',
  'Brand Identity',
  'Other',
];

interface FormState {
  name: string;
  email: string;
  company: string;
  projectType: string;
  message: string;
}

interface Errors {
  name?: string;
  email?: string;
  message?: string;
}

export default function ContactForm() {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    company: '',
    projectType: '',
    message: '',
  });
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);

  function validate(): boolean {
    const newErrors: Errors = {};
    if (!form.name.trim()) newErrors.name = 'Your name is required.';
    if (!form.email.trim()) {
      newErrors.email = 'Your email is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim()) newErrors.message = 'Please tell me about your project.';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (validate()) {
      // Here you would normally submit to a backend/Formspree/etc.
      setSubmitted(true);
    }
  }

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof Errors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  }

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
        className="py-16 md:py-24 text-center"
        role="status"
        aria-live="polite"
      >
        <div className="w-14 h-14 rounded-full bg-[#111111] flex items-center justify-center mx-auto mb-8">
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
            <path d="M4 11L9 16L18 7" stroke="#FAF8F5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        <h3 className="font-display text-[28px] md:text-[36px] font-semibold tracking-tight text-[#111111] mb-4">
          Message received.
        </h3>
        <p className="text-[16px] text-[#666666] leading-relaxed max-w-sm mx-auto">
          Thank you for reaching out. I&apos;ll be in touch within 1–2 business days.
        </p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate aria-label="Contact form" className="space-y-6">
      {/* Name + Email row */}
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <FormField
            id="contact-name"
            label="Name"
            name="name"
            type="text"
            value={form.name}
            error={errors.name}
            onChange={handleChange}
            placeholder="Your full name"
            required
          />
        </div>
        <div>
          <FormField
            id="contact-email"
            label="Email"
            name="email"
            type="email"
            value={form.email}
            error={errors.email}
            onChange={handleChange}
            placeholder="your@email.com"
            required
          />
        </div>
      </div>

      {/* Company + Project type row */}
      <div className="grid md:grid-cols-2 gap-6">
        <FormField
          id="contact-company"
          label="Company"
          name="company"
          type="text"
          value={form.company}
          onChange={handleChange}
          placeholder="Your company (optional)"
        />
        <div>
          <label
            htmlFor="contact-project-type"
            className="block text-[12px] font-medium tracking-wide text-[#666666] uppercase mb-2"
          >
            Project Type
          </label>
          <select
            id="contact-project-type"
            name="projectType"
            value={form.projectType}
            onChange={handleChange}
            className="w-full px-4 py-3.5 bg-white border border-[#E8E4DF] text-[15px] text-[#111111] focus:outline-none focus:border-[#111111] transition-colors duration-200 appearance-none rounded-none"
          >
            <option value="">Select project type</option>
            {projectTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Message */}
      <div>
        <label
          htmlFor="contact-message"
          className="block text-[12px] font-medium tracking-wide text-[#666666] uppercase mb-2"
        >
          Message <span className="text-[#CCBFB5]">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          value={form.message}
          onChange={handleChange}
          rows={6}
          placeholder="Tell me about your project, timeline, and any other relevant details..."
          className={`w-full px-4 py-3.5 bg-white border text-[15px] text-[#111111] placeholder-[#BBBBBB] focus:outline-none transition-colors duration-200 resize-none rounded-none ${
            errors.message ? 'border-red-400' : 'border-[#E8E4DF] focus:border-[#111111]'
          }`}
          required
          aria-describedby={errors.message ? 'message-error' : undefined}
        />
        <AnimatePresence>
          {errors.message && (
            <motion.p
              id="message-error"
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              className="mt-2 text-[12px] text-red-500"
              role="alert"
            >
              {errors.message}
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      {/* Submit */}
      <div className="pt-4">
        <button
          id="contact-submit"
          type="submit"
          className="w-full md:w-auto text-[14px] font-medium tracking-wide px-10 py-4 bg-[#111111] text-[#FAF8F5] hover:bg-[#333333] transition-colors duration-300 rounded-full"
        >
          Send Message
        </button>
      </div>
    </form>
  );
}

// Reusable form field component
function FormField({
  id,
  label,
  name,
  type,
  value,
  error,
  onChange,
  placeholder,
  required,
}: {
  id: string;
  label: string;
  name: string;
  type: string;
  value: string;
  error?: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="block text-[12px] font-medium tracking-wide text-[#666666] uppercase mb-2"
      >
        {label} {required && <span className="text-[#CCBFB5]">*</span>}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        className={`w-full px-4 py-3.5 bg-white border text-[15px] text-[#111111] placeholder-[#BBBBBB] focus:outline-none transition-colors duration-200 rounded-none ${
          error ? 'border-red-400' : 'border-[#E8E4DF] focus:border-[#111111]'
        }`}
        aria-describedby={error ? `${id}-error` : undefined}
      />
      <AnimatePresence>
        {error && (
          <motion.p
            id={`${id}-error`}
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            className="mt-2 text-[12px] text-red-500"
            role="alert"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

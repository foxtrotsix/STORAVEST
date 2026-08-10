'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import type { Contact } from '@/lib/types';
import { addContact } from '@/lib/data';

export default function ContactForm({ onAdd }: { onAdd: (contacts: Contact[]) => void }) {
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [phone, setPhone] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [msg, setMsg] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone) return;
    const contact: Contact = { id: String(Date.now()), name, role, phone, whatsapp: whatsapp || phone.replace(/\D/g, '') };
    const updated = addContact(contact);
    onAdd(updated);
    setName(''); setRole(''); setPhone(''); setWhatsapp('');
    setMsg('Contact added successfully!');
    setTimeout(() => setMsg(''), 3000);
  };

  return (
    <motion.form
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2, type: 'spring', stiffness: 300, damping: 25 }}
      onSubmit={handleSubmit}
      className="bg-[var(--bg-secondary)] border border-[var(--border)] rounded-2xl p-6"
    >
      <h3 className="text-[16px] font-semibold text-[var(--text-primary)] mb-5">Add Staff Contact</h3>

      <div className="space-y-3.5">
        <input type="text" placeholder="Full Name" value={name} onChange={(e) => setName(e.target.value)}
          className="w-full px-4 py-3 text-[15px] rounded-xl border border-[var(--border)] bg-[var(--bg-primary)] text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:outline-none focus:ring-2 focus:ring-emerald-500/40 focus:border-emerald-500 transition-all duration-200" />
        <input type="text" placeholder="Role / Position" value={role} onChange={(e) => setRole(e.target.value)}
          className="w-full px-4 py-3 text-[15px] rounded-xl border border-[var(--border)] bg-[var(--bg-primary)] text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:outline-none focus:ring-2 focus:ring-emerald-500/40 focus:border-emerald-500 transition-all duration-200" />
        <input type="tel" placeholder="Phone Number (+62...)" value={phone} onChange={(e) => setPhone(e.target.value)}
          className="w-full px-4 py-3 text-[15px] rounded-xl border border-[var(--border)] bg-[var(--bg-primary)] text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:outline-none focus:ring-2 focus:ring-emerald-500/40 focus:border-emerald-500 transition-all duration-200" />
        <input type="text" placeholder="WhatsApp Number (optional)" value={whatsapp} onChange={(e) => setWhatsapp(e.target.value)}
          className="w-full px-4 py-3 text-[15px] rounded-xl border border-[var(--border)] bg-[var(--bg-primary)] text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:outline-none focus:ring-2 focus:ring-emerald-500/40 focus:border-emerald-500 transition-all duration-200" />
      </div>

      {msg && (
        <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} className="mt-3.5 text-[14px] text-emerald-500 font-medium">{msg}</motion.p>
      )}

      <motion.button
        whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.98 }} type="submit"
        className="w-full mt-5 py-3 text-[15px] font-semibold rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 text-white hover:from-emerald-600 hover:to-teal-700 transition-all duration-200"
      >
        Add Contact
      </motion.button>
    </motion.form>
  );
}

'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { getContacts } from '@/lib/data';
import type { Contact } from '@/lib/types';
import Sidebar from '@/components/layout/Sidebar';
import ContactCard from '@/components/contact/ContactCard';
import ContactForm from '@/components/contact/ContactForm';

export default function ContactPage() {
  const [contacts, setContacts] = useState<Contact[]>(getContacts);

  return (
    <div className="flex h-dvh overflow-hidden">
      <Sidebar />
      <main className="flex-1 overflow-y-auto bg-[var(--bg-primary)]">
        <div className="desktop-scroll-ambient mx-auto max-w-5xl p-5 pt-20 sm:p-7 lg:pt-7">
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            className="mb-6 sm:mb-8"
          >
            <h1 className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)] tracking-tight">Contacts</h1>
            <p className="text-[15px] sm:text-[16px] text-[var(--text-tertiary)] mt-1.5">
              Reach out to our team or your staff — click to WhatsApp call
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-6">
            <div className="lg:col-span-2 space-y-3">
              <h3 className="text-[16px] sm:text-[17px] font-semibold text-[var(--text-primary)] mb-3.5 px-1">
                Team Contacts
              </h3>
              {contacts.map((c, i) => (
                <ContactCard key={c.id} contact={c} index={i} />
              ))}
            </div>
            <div>
              <ContactForm onAdd={setContacts} />
            </div>
          </div>
          <div className="pb-8" />
        </div>
      </main>
    </div>
  );
}

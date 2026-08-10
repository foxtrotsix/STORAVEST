'use client';

import { motion } from 'framer-motion';
import type { Contact } from '@/lib/types';

export default function ContactCard({ contact, index }: { contact: Contact; index: number }) {
  const handleWhatsApp = () => {
    window.open(`https://wa.me/${contact.whatsapp}`, '_blank');
  };

  return (
    <motion.button
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, type: 'spring', stiffness: 300, damping: 25 }}
      whileHover={{ scale: 1.01, y: -1 }}
      whileTap={{ scale: 0.99 }}
      onClick={handleWhatsApp}
      className="w-full flex items-center gap-4 sm:gap-5 p-4 sm:p-5 bg-[var(--bg-secondary)] border border-[var(--border)] rounded-2xl text-left hover:border-emerald-200 dark:hover:border-emerald-800 transition-all duration-200 group"
    >
      <div className="w-[44px] h-[44px] sm:w-[48px] sm:h-[48px] rounded-xl bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center shrink-0">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347"/>
        </svg>
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-[15px] sm:text-[16px] font-semibold text-[var(--text-primary)] group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors truncate">
          {contact.name}
        </p>
        <p className="text-[13px] sm:text-[14px] text-[var(--text-tertiary)]">{contact.role}</p>
      </div>
      <div className="hidden text-right sm:block sm:shrink-0">
        <p className="text-[14px] font-medium text-[var(--text-secondary)]">{contact.phone}</p>
        <p className="text-[12px] sm:text-[13px] text-emerald-500 font-medium flex items-center gap-1.5 justify-end">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347"/>
          </svg>
          Call
        </p>
      </div>
    </motion.button>
  );
}

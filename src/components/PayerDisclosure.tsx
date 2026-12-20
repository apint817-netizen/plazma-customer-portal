'use client';

import { useState, useEffect } from 'react';
import type { Payer } from '@/domain/order';
import { PayerDetails } from './PayerDetails';
import { ChevronDown } from 'lucide-react';

export function PayerDisclosure({ payer }: { payer: Payer }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <div className="contents">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="inline-flex items-center gap-1.5 text-sm font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-[#315BE8] rounded min-h-[44px] sm:min-h-0"
        style={{ color: '#315BE8' }}
      >
        Реквизиты покупателя
        <ChevronDown
          size={16}
          className="transition-transform duration-200"
          style={{ transform: open ? 'rotate(180deg)' : 'none' }}
          aria-hidden
        />
      </button>
      {open && (
        <div className="disclose w-full basis-full mt-3 panel p-5">
          <PayerDetails payer={payer} />
        </div>
      )}
    </div>
  );
}

'use client';

import { useRouter, usePathname } from 'next/navigation';
import { SCENARIOS } from '@/domain/scenarios';
import type { DemoScenarioId } from '@/domain/order';
import { FlaskConical, ChevronDown } from 'lucide-react';

export function DemoSwitcher({ current }: { current: DemoScenarioId }) {
  const router = useRouter();
  const pathname = usePathname();

  return (
    <label className="flex items-center gap-2">
      <span className="hidden md:inline text-xs font-medium text-slate-500 uppercase tracking-wide">
        Демо
      </span>
      <span className="relative inline-flex items-center">
        <FlaskConical
          size={15}
          className="absolute left-3 text-slate-500 pointer-events-none"
          aria-hidden
        />
        <select
          value={current}
          onChange={(e) => {
            const id = e.target.value;
            router.replace(`${pathname}?demo=${id}`, { scroll: false });
          }}
          aria-label="Демо-сценарий"
          className="h-[42px] sm:h-11 appearance-none rounded-xl border-0 bg-[#F1F4FA] pl-8 pr-8 sm:pl-9 sm:pr-9 text-[13px] sm:text-sm font-medium text-[#101828] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#315BE8] transition-colors hover:bg-[#E9EEF7]"
          style={{ boxShadow: 'inset 0 0 0 1px rgba(210,220,235,.6)' }}
        >
          {SCENARIOS.map((s) => (
            <option key={s.id} value={s.id}>
              {s.label}
            </option>
          ))}
        </select>
        <ChevronDown
          size={15}
          className="absolute right-3 text-slate-500 pointer-events-none"
          aria-hidden
        />
      </span>
    </label>
  );
}

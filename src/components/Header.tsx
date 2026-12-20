import { DemoSwitcher } from './DemoSwitcher';
import { Logo } from './Logo';
import type { DemoScenarioId } from '@/domain/order';

export function Header({ current }: { current: DemoScenarioId }) {
  return (
    <header
      className="sticky top-0 z-40 border-b"
      style={{
        background: 'rgba(255,255,255,.88)',
        backdropFilter: 'blur(18px)',
        WebkitBackdropFilter: 'blur(18px)',
        borderBottomColor: 'rgba(220,227,238,.85)',
      }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 h-16 sm:h-[72px] flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <Logo />
          <div className="leading-tight min-w-0">
            <div className="flex items-baseline gap-2">
              <span className="font-bold tracking-[0.08em] text-[#101828] text-base sm:text-lg">ПЛАЗМА</span>
              <span className="hidden sm:inline text-slate-300 select-none">/</span>
              <span className="hidden sm:inline text-sm text-slate-500">Кабинет покупателя</span>
            </div>
          </div>
        </div>
        <DemoSwitcher current={current} />
      </div>
    </header>
  );
}

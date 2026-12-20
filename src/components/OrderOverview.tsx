'use client';

import { useState } from 'react';
import type { OrderItem, ScenarioState } from '@/domain/order';
import { PROCESSING_STEPS, stepIndex } from '@/domain/statuses';
import {
  ChevronDown,
  Check,
  ArrowRight,
  Inbox,
  Search,
  PackageCheck,
  CheckCheck,
} from 'lucide-react';

const NEXT_STEP_HINTS: Record<string, string> = {
  received: 'Пока ничего делать не нужно. Менеджер приступит к обработке заявки.',
  matching: 'Подбор продолжается. Дождитесь подготовки предложения.',
  partial:
    'Скачайте счёт на 9 позиций. Стоимость последнего товара уточняется.',
  paid: 'Оплата за 9 позиций получена. Подбор оставшегося товара продолжается.',
};

function statusIcon(code: string) {
  switch (code) {
    case 'received':
      return { Icon: Inbox, bg: '#EFF3F8', color: '#526A9A' };
    case 'matching':
      return { Icon: Search, bg: '#EDF2FF', color: '#315BE8' };
    case 'ready':
      return { Icon: CheckCheck, bg: '#E8F8F1', color: '#087A55' };
    default:
      return { Icon: PackageCheck, bg: '#EDF2FF', color: '#315BE8' };
  }
}

export function OrderOverview({
  scenario,
  items,
  totalCount,
}: {
  scenario: ScenarioState;
  items: OrderItem[];
  totalCount: number;
}) {
  const [stepsOpen, setStepsOpen] = useState(false);
  const currentIdx = stepIndex(scenario.processingStatus);
  const step = PROCESSING_STEPS[currentIdx];
  const pendingNow = totalCount - scenario.processedCount;
  const { Icon, bg, color } = statusIcon(scenario.processingStatus);

  return (
    <section data-steps-open={stepsOpen || undefined} className="panel p-4 sm:p-6 h-full flex flex-col">
      <div className="flex items-start sm:items-center gap-3 sm:gap-3.5">
        <div
          className="w-[38px] h-[38px] sm:w-[42px] sm:h-[42px] rounded-[13px] flex items-center justify-center shrink-0 mt-0.5 sm:mt-0"
          style={{ background: bg }}
        >
          <Icon size={21} style={{ color }} aria-hidden />
        </div>
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
            <h2
              className="font-semibold text-[#101828] tracking-tight"
              style={{ fontSize: 'clamp(17px, 4.6vw, 24px)', letterSpacing: '-0.02em' }}
            >
              {step.title}
            </h2>
            {pendingNow > 0 && scenario.processedCount > 0 && (
              <span
                className="text-xs font-medium px-2.5 py-1 rounded-full"
                style={{ background: '#FFF6E5', color: '#92400E' }}
              >
                В подборе: {pendingNow}
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="mt-3 sm:mt-4 flex items-baseline justify-between gap-3">
        <span className="text-sm text-slate-500">Подобрано товаров</span>
        <span className="text-sm text-slate-500">
          <span
            className="font-bold text-[#101828] tabular-nums"
            style={{ fontSize: 23, letterSpacing: '-0.02em' }}
          >
            {scenario.processedCount}
          </span>{' '}
          из {totalCount}
        </span>
      </div>

      <div
        className="mt-2.5 flex gap-1.5"
        role="progressbar"
        aria-valuenow={scenario.processedCount}
        aria-valuemin={0}
        aria-valuemax={totalCount}
        aria-label={`Подобрано ${scenario.processedCount} из ${totalCount} позиций`}
      >
        {items.map((item, i) => (
          <div
            key={item.id}
            className={`h-2.5 min-w-0 flex-1 rounded-full ${
              item.status === 'matched' ? 'segment-fill' : ''
            }`}
            style={{
              background: item.status === 'matched' ? '#315BE8' : '#E5EAF3',
              animationDelay: `${i * 25}ms`,
            }}
          />
        ))}
      </div>

      {scenario.processedCount === totalCount && (
        <p className="mt-3 text-sm font-medium" style={{ color: '#087A55' }}>
          Все позиции подобраны, итоговая стоимость известна.
        </p>
      )}

      <div
        className="mt-2.5 flex items-start gap-2.5 rounded-xl px-3.5 py-2.5"
        style={{ background: '#EDF2FF', border: '1px solid #DDE6FD' }}
      >
        <ArrowRight size={16} className="shrink-0 mt-0.5" style={{ color: '#315BE8' }} aria-hidden />
        <p className="text-sm text-[#101828] leading-snug">
          <span className="font-medium">Что дальше: </span>
          {NEXT_STEP_HINTS[scenario.id] ?? NEXT_STEP_HINTS.partial}
        </p>
      </div>

      <div className="mt-auto pt-2">
        <button
          type="button"
          onClick={() => setStepsOpen((v) => !v)}
          aria-expanded={stepsOpen}
          className="inline-flex items-center gap-1.5 text-sm font-medium rounded min-h-[44px] sm:min-h-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#315BE8]"
          style={{ color: '#315BE8' }}
        >
          Этапы обработки
          <ChevronDown
            size={16}
            className="transition-transform duration-200"
            style={{ transform: stepsOpen ? 'rotate(180deg)' : 'none' }}
            aria-hidden
          />
        </button>

        {stepsOpen && (
          <ol className="disclose mt-2 border-l-2 ml-1.5" style={{ borderColor: '#E3E8F0' }}>
            {PROCESSING_STEPS.map((s, idx) => {
              const done = idx < currentIdx;
              const current = idx === currentIdx;
              return (
                <li key={s.code} className="relative pl-5 py-2">
                  <span
                    className="absolute -left-[9px] top-2.5 w-4 h-4 rounded-full flex items-center justify-center text-white"
                    style={{
                      background: done ? '#087A55' : current ? '#315BE8' : '#fff',
                      border: done || current ? 'none' : '2px solid #CBD5E1',
                    }}
                    aria-hidden
                  >
                    {done && <Check size={10} strokeWidth={3} />}
                    {current && (
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-white"
                        style={{ animation: 'none' }}
                      />
                    )}
                  </span>
                  <div
                    className="text-sm font-medium"
                    style={{
                      color: current ? '#101828' : done ? '#475569' : '#94A3B8',
                    }}
                  >
                    {s.title}
                    {current && (
                      <span className="ml-2 text-xs font-normal" style={{ color: '#315BE8' }}>
                        сейчас
                      </span>
                    )}
                  </div>
                  {(current || done) && (
                    <div className="text-xs text-slate-500 mt-0.5">{s.description}</div>
                  )}
                </li>
              );
            })}
          </ol>
        )}
      </div>
    </section>
  );
}

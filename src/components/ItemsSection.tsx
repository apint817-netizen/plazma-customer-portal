'use client';

import { useState } from 'react';
import type { OrderItem } from '@/domain/order';
import { ItemsTable } from './ItemsTable';
import { ItemCard } from './ItemCard';
import { PackageSearch, Info } from 'lucide-react';
import { formatRubles } from '@/lib/format';

type Filter = 'all' | 'matched' | 'pending';

export function ItemsSection({
  items,
  neutralPending = false,
  sumKopecks,
  matchedPositions,
  totalCount,
}: {
  items: OrderItem[];
  neutralPending?: boolean;
  sumKopecks: number;
  matchedPositions: number;
  totalCount: number;
}) {
  const [filter, setFilter] = useState<Filter>('all');
  const matched = matchedPositions;
  const pending = totalCount - matchedPositions;

  const visible =
    filter === 'all' ? items : items.filter((it) => it.status === filter);

  const pendingLabel = neutralPending ? 'Ожидают' : 'В подборе';

  const segments: { id: Filter; label: string; count: number }[] = [
    { id: 'all', label: 'Все', count: items.length },
    { id: 'matched', label: 'Подобрано', count: matched },
    { id: 'pending', label: pendingLabel, count: pending },
  ];

  return (
    <section aria-label="Состав заявки">
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-3 mb-4">
        <h2
          className="font-semibold text-[#101828] tracking-tight"
          style={{ fontSize: 'clamp(18px, 2vw, 20px)', letterSpacing: '-0.02em' }}
        >
          Состав заявки
        </h2>
        <div
          className="flex gap-[3px] p-1 rounded-[14px]"
          style={{ background: '#E9EEF6' }}
          role="group"
          aria-label="Фильтр позиций"
        >
          {segments.map((seg) => {
            const active = filter === seg.id;
            return (
              <button
                key={seg.id}
                type="button"
                onClick={() => setFilter(seg.id)}
                aria-pressed={active}
                className="min-h-[36px] px-3 sm:px-4 rounded-[10px] text-[13px] sm:text-sm font-medium whitespace-nowrap transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#315BE8]"
                style={
                  active
                    ? {
                        background: '#FFFFFF',
                        color: '#18243D',
                        boxShadow: '0 1px 3px rgba(16,24,40,.10), 0 1px 2px rgba(16,24,40,.04)',
                      }
                    : { background: 'transparent', color: '#64748B' }
                }
              >
                {seg.label}{' '}
                <span
                  className="tabular-nums font-semibold"
                  style={{ color: active ? '#315BE8' : '#94A3B8' }}
                >
                  {seg.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {visible.length === 0 ? (
        <div className="panel px-5 py-10 text-center">
          <div className="mx-auto w-11 h-11 rounded-xl flex items-center justify-center" style={{ background: '#F0F4FA' }}>
            <PackageSearch size={22} className="text-slate-400" aria-hidden />
          </div>
          <p className="mt-3 text-sm font-medium text-[#101828]">
            {filter === 'matched' ? 'Подобранных товаров пока нет' : 'Позиций в подборе нет'}
          </p>
          <p className="mt-1 text-sm text-slate-500">
            {filter === 'matched'
              ? 'Менеджер ещё не подобрал ни одной позиции по этой заявке.'
              : 'Все позиции уже подобраны.'}
          </p>
          <button
            type="button"
            onClick={() => setFilter('all')}
            className="mt-4 inline-flex items-center justify-center min-h-[44px] px-5 rounded-xl border border-slate-300 bg-white text-sm font-medium hover:border-[#315BE8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#315BE8] transition-colors"
            style={{ color: '#315BE8' }}
          >
            Показать все позиции
          </button>
        </div>
      ) : (
        <>
          <ItemsTable
            items={visible}
            neutralPending={neutralPending}
            sumKopecks={sumKopecks}
            matchedPositions={matchedPositions}
            totalCount={totalCount}
          />

          <div className="lg:hidden space-y-3">
            {visible.map((item) => (
              <ItemCard key={item.id} item={item} neutralPending={neutralPending} />
            ))}

            <div
              className="rounded-2xl px-4 py-4"
              style={{
                background: '#F8FAFD',
                border: '1px solid #E3E8F0',
              }}
            >
              <div className="flex items-baseline justify-between gap-3">
                <span className="text-[13px] text-slate-600">
                  Подобрано {matchedPositions} из {totalCount}
                </span>
                {sumKopecks > 0 ? (
                  <span className="text-right">
                    <span className="block text-[11px] text-slate-500">
                      Итого по подобранным
                    </span>
                    <span
                      className="font-bold text-[#101828] tabular-nums"
                      style={{ fontSize: 22, letterSpacing: '-0.02em' }}
                    >
                      {formatRubles(sumKopecks)}
                    </span>
                  </span>
                ) : (
                  <span className="text-sm font-semibold text-slate-500">
                    Стоимость уточняется
                  </span>
                )}
              </div>
              {pending > 0 && sumKopecks > 0 && (
                <div className="mt-2.5 flex items-start gap-2 pt-2.5 text-xs text-slate-500" style={{ borderTop: '1px solid #E9EDF4' }}>
                  <Info size={13} className="shrink-0 mt-0.5 text-slate-400" aria-hidden />
                  {pending === 1
                    ? 'Одна позиция ещё в подборе — итоговая сумма может измениться.'
                    : `Позиций в подборе: ${pending} — итоговая сумма может измениться.`}
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </section>
  );
}

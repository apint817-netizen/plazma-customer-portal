import type { OrderItem } from '@/domain/order';
import { formatRubles } from '@/lib/format';
import { ItemIcon } from './ItemIcon';
import { Clock } from 'lucide-react';

export function ItemCard({
  item,
  neutralPending = false,
}: {
  item: OrderItem;
  neutralPending?: boolean;
}) {
  if (item.status === 'pending') {
    return (
      <article
        className="rounded-2xl p-4"
        style={
          neutralPending
            ? {
                background: '#fff',
                border: '1px solid #E3E8F0',
                boxShadow: '0 2px 4px rgba(16,24,40,.025)',
              }
            : { background: '#FFFAF0', border: '1px solid #F5E6C4' }
        }
      >
        <div className="flex items-start gap-3">
          <ItemIcon name={item.clientName} pending={!neutralPending} size={36} />
          <div className="min-w-0 flex-1">
            <div className="font-medium text-[#101828] leading-snug text-[15px]">
              <span className="text-slate-400 font-normal mr-1.5 text-[13px]">{item.id}.</span>
              {item.clientName}
            </div>
            {neutralPending ? (
              <div className="mt-1 text-[13px] text-slate-500">Ожидает обработки</div>
            ) : (
              <div
                className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium"
                style={{ color: '#A16207' }}
              >
                <Clock size={13} aria-hidden />
                Подбираем товар
              </div>
            )}
          </div>
        </div>
        <div className="mt-3 flex items-baseline justify-between text-sm pl-12">
          <span className="text-slate-500">Количество</span>
          <span className="tabular-nums text-[#101828] font-medium">
            {item.quantity} {item.unit}
          </span>
        </div>
      </article>
    );
  }

  return (
    <article
      className="rounded-2xl p-4"
      style={{
        background: '#fff',
        border: '1px solid #E3E8F0',
        boxShadow: '0 2px 4px rgba(16,24,40,.025)',
      }}
    >
      <div className="flex items-start gap-3">
        <ItemIcon name={item.supplierName ?? item.clientName} size={36} />
        <div className="min-w-0 flex-1">
          <div className="font-medium text-[#101828] leading-snug text-[15px]">
            <span className="text-slate-400 font-normal mr-1.5 text-[13px]">{item.id}.</span>
            {item.supplierName}
          </div>
          <div className="mt-1 text-[13px] text-slate-500 leading-snug">
            Ваша заявка: {item.clientName}
          </div>
          {item.supplierSku && (
            <span
              className="inline-block mt-1.5 px-1.5 py-0.5 rounded text-[11px] tabular-nums"
              style={{
                background: '#F0F4FA',
                color: '#526A9A',
                fontFamily: 'ui-monospace, monospace',
              }}
            >
              {item.supplierSku}
            </span>
          )}
        </div>
      </div>

      <dl className="mt-3 space-y-1.5 text-sm pl-12">
        <div className="flex items-baseline justify-between gap-3">
          <dt className="text-slate-500">Количество</dt>
          <dd className="tabular-nums text-[#101828]">
            {item.quantity} {item.unit}
          </dd>
        </div>
        <div className="flex items-baseline justify-between gap-3">
          <dt className="text-slate-500">Цена</dt>
          <dd className="tabular-nums text-slate-600">
            {item.unitPriceKopecks != null ? formatRubles(item.unitPriceKopecks) : '—'}
          </dd>
        </div>
        <div className="flex items-baseline justify-between gap-3">
          <dt className="text-slate-500">Сумма</dt>
          <dd className="tabular-nums font-semibold text-[#101828]">
            {item.lineTotalKopecks != null ? formatRubles(item.lineTotalKopecks) : '—'}
          </dd>
        </div>
        <div className="flex items-baseline justify-between gap-3">
          <dt className="text-slate-500 shrink-0">Отгрузка</dt>
          <dd className="text-slate-600 text-right text-xs leading-snug">
            {item.shippingEta ?? '—'}
          </dd>
        </div>
      </dl>
    </article>
  );
}

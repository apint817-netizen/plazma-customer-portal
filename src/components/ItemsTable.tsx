import type { OrderItem } from '@/domain/order';
import { formatRubles } from '@/lib/format';
import { ItemIcon } from './ItemIcon';
import { Clock, Truck, Info } from 'lucide-react';

function SkuBadge({ sku }: { sku: string }) {
  return (
    <span
      className="inline-block mt-1.5 px-1.5 py-0.5 rounded text-[11px] tabular-nums"
      style={{
        background: '#F0F4FA',
        color: '#526A9A',
        fontFamily: 'ui-monospace, monospace',
      }}
    >
      {sku}
    </span>
  );
}

export function ItemsTable({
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
  const pending = totalCount - matchedPositions;

  return (
    <div
      className="hidden lg:block bg-white overflow-hidden"
      style={{
        border: '1px solid #E3E8F0',
        borderRadius: 20,
        boxShadow: '0 2px 4px rgba(16,24,40,.025), 0 8px 24px rgba(16,24,40,.035)',
      }}
    >
      <table className="w-full text-sm">
        <thead>
          <tr
            className="text-left text-xs uppercase tracking-wide"
            style={{ background: '#F8FAFC', color: '#64748B', borderBottom: '1px solid #E9EDF4' }}
          >
            <th className="pl-4 pr-3 py-3.5 font-medium w-12">№</th>
            <th className="px-3 py-3.5 font-medium">Товар</th>
            <th className="px-3 py-3.5 font-medium text-right">Кол-во</th>
            <th className="px-3 py-3.5 font-medium text-right">Цена</th>
            <th className="px-3 py-3.5 font-medium text-right">Сумма</th>
            <th className="pl-3 pr-5 py-3.5 font-medium">Отгрузка</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) =>
            item.status === 'matched' ? (
              <tr
                key={item.id}
                className="align-top transition-colors duration-150"
                style={{ borderBottom: '1px solid #E9EDF4' }}
                onMouseEnter={(e) => (e.currentTarget.style.background = '#F7F9FF')}
                onMouseLeave={(e) => (e.currentTarget.style.background = '')}
              >
                <td className="pl-4 pr-3 py-[18px] text-[13px] text-slate-400 tabular-nums">
                  {item.id}
                </td>
                <td className="px-3 py-[18px]">
                  <div className="flex items-start gap-3">
                    <ItemIcon name={item.supplierName ?? item.clientName} />
                    <div className="min-w-0">
                      <div className="font-medium text-[#101828] leading-snug text-[15px]">
                        {item.supplierName}
                      </div>
                      <div className="mt-1 text-[13px] text-slate-500 leading-snug">
                        Ваша заявка: {item.clientName}
                      </div>
                      {item.supplierSku && <SkuBadge sku={item.supplierSku} />}
                    </div>
                  </div>
                </td>
                <td className="px-3 py-[18px] text-right tabular-nums whitespace-nowrap text-[#101828]">
                  {item.quantity} {item.unit}
                </td>
                <td className="px-3 py-[18px] text-right tabular-nums whitespace-nowrap text-slate-600">
                  {item.unitPriceKopecks != null ? formatRubles(item.unitPriceKopecks) : '—'}
                </td>
                <td className="px-3 py-[18px] text-right tabular-nums whitespace-nowrap font-semibold text-[#101828]">
                  {item.lineTotalKopecks != null ? formatRubles(item.lineTotalKopecks) : '—'}
                </td>
                <td className="pl-3 pr-5 py-[18px] text-[13px] text-slate-600 leading-snug">
                  {item.shippingEta ? (
                    <span className="inline-flex items-start gap-1.5">
                      <Truck size={14} className="text-slate-400 shrink-0 mt-0.5" aria-hidden />
                      {item.shippingEta}
                    </span>
                  ) : (
                    '—'
                  )}
                </td>
              </tr>
            ) : (
              <tr
                key={item.id}
                className="align-top"
                style={{
                  borderBottom: '1px solid #E9EDF4',
                  background: neutralPending ? undefined : '#FFFAF0',
                }}
              >
                <td className="pl-4 pr-3 py-[18px] text-[13px] text-slate-400 tabular-nums">
                  {item.id}
                </td>
                <td className="px-3 py-[18px]">
                  <div className="flex items-start gap-3">
                    <ItemIcon name={item.clientName} pending={!neutralPending} />
                    <div className="min-w-0">
                      <div className="font-medium text-[#101828] leading-snug text-[15px]">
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
                </td>
                <td className="px-3 py-[18px] text-right tabular-nums whitespace-nowrap text-[#101828]">
                  {item.quantity} {item.unit}
                </td>
                <td className="px-3 py-[18px] text-right tabular-nums text-slate-400">—</td>
                <td className="px-3 py-[18px] text-right tabular-nums text-slate-400">—</td>
                <td className="pl-3 pr-5 py-[18px] text-sm text-slate-400">—</td>
              </tr>
            ),
          )}
        </tbody>
      </table>

      <div
        className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 py-4"
        style={{ background: '#F8FAFD', borderTop: '1px solid #E9EDF4' }}
      >
        <div className="text-sm text-slate-600">
          Подобрано {matchedPositions} из {totalCount} позиций
        </div>
        <div className="flex items-baseline gap-3">
          {sumKopecks > 0 ? (
            <>
              <span className="text-xs text-slate-500">Итого по подобранным товарам</span>
              <span
                className="font-bold text-[#101828] tabular-nums"
                style={{ fontSize: 26, letterSpacing: '-0.02em' }}
              >
                {formatRubles(sumKopecks)}
              </span>
            </>
          ) : (
            <span className="text-lg font-semibold text-slate-500">Стоимость уточняется</span>
          )}
        </div>
        {pending > 0 && sumKopecks > 0 && (
          <div className="w-full flex items-start gap-2 pt-1 text-[13px] text-slate-500">
            <Info size={14} className="shrink-0 mt-0.5 text-slate-400" aria-hidden />
            {pending === 1
              ? 'Одна позиция ещё в подборе. После согласования её стоимости общая сумма заявки может измениться.'
              : `Позиций в подборе: ${pending}. После согласования их стоимости общая сумма заявки может измениться.`}
          </div>
        )}
      </div>
    </div>
  );
}

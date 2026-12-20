import { formatRubles } from '@/lib/format';

export function OrderTotal({
  matched,
  total,
  sumKopecks,
}: {
  matched: number;
  total: number;
  sumKopecks: number;
}) {
  const pending = total - matched;
  return (
    <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
        <div className="text-sm text-slate-600">
          Подобрано {matched} из {total} позиций
        </div>
        <div className="text-right">
          {sumKopecks > 0 ? (
            <>
              <div className="text-xs text-slate-500">Итого по подобранным товарам</div>
              <div className="text-2xl font-bold text-[#172033] tabular-nums tracking-tight">
                {formatRubles(sumKopecks)}
              </div>
            </>
          ) : (
            <div className="text-lg font-semibold text-slate-500">Стоимость уточняется</div>
          )}
        </div>
      </div>
      {pending > 0 && sumKopecks > 0 && (
        <p className="mt-3 text-sm text-slate-600 border-t border-slate-100 pt-3">
          {pending === 1
            ? 'Одна позиция ещё в подборе. После согласования её стоимости общая сумма заявки может измениться.'
            : `Позиций в подборе: ${pending}. После согласования их стоимости общая сумма заявки может измениться.`}
        </p>
      )}
    </section>
  );
}

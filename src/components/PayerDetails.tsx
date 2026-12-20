import type { Payer } from '@/domain/order';

export function PayerDetails({ payer }: { payer: Payer }) {
  return (
    <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 text-sm">
      <div>
        <dt className="text-slate-500">Плательщик</dt>
        <dd className="text-[#172033] font-medium mt-0.5">{payer.name}</dd>
      </div>
      <div>
        <dt className="text-slate-500">Email</dt>
        <dd className="text-[#172033] mt-0.5 break-all">{payer.email}</dd>
      </div>
      <div>
        <dt className="text-slate-500">ИНН / КПП</dt>
        <dd className="text-[#172033] mt-0.5 tabular-nums">
          {payer.inn} / {payer.kpp}
        </dd>
      </div>
      <div>
        <dt className="text-slate-500">Адрес</dt>
        <dd className="text-[#172033] mt-0.5">{payer.address}</dd>
      </div>
    </dl>
  );
}

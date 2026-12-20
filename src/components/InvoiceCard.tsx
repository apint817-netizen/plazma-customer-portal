import type { Invoice, PaymentStatus } from '@/domain/order';
import { PAYMENT_LABELS } from '@/domain/statuses';
import { formatRubles } from '@/lib/format';
import { Download, FileText, Clock, CheckCircle2 } from 'lucide-react';

/** Декоративная графика: изгибающиеся линии технического чертежа трубопровода. */
function PipeGraphics({ dark }: { dark: boolean }) {
  return (
    <svg
      viewBox="0 0 240 240"
      aria-hidden="true"
      className={`pointer-events-none absolute -right-2 -top-8 w-64 ${
        dark ? 'opacity-[0.15]' : 'opacity-[0.10]'
      }`}
      fill="none"
      style={{ maskImage: 'linear-gradient(to right, transparent 0%, black 35%)', WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 35%)' }}
    >
      {Array.from({ length: 10 }, (_, i) => (
        <path
          key={i}
          d={`M ${48 + i * 10} -20 V 60 Q ${48 + i * 10} ${110 + i * 10} ${98 + i * 10} ${
            110 + i * 10
          } H 280`}
          stroke={dark ? 'white' : '#315BE8'}
          strokeWidth="1.2"
        />
      ))}
    </svg>
  );
}

export function InvoiceCard({
  invoice,
  paymentStatus,
  invoiceAvailable,
  totalKopecks,
  matchedPositions,
}: {
  invoice: Invoice;
  paymentStatus: PaymentStatus;
  invoiceAvailable: boolean;
  totalKopecks: number;
  matchedPositions: number;
}) {
  if (!invoiceAvailable) {
    return (
      <section className="panel relative overflow-hidden p-5 sm:p-6 h-full">
        <PipeGraphics dark={false} />
        <div className="relative">
          <div
            className="w-[42px] h-[42px] rounded-[13px] flex items-center justify-center"
            style={{ background: '#EFF3F8' }}
          >
            <FileText size={21} className="text-slate-500" aria-hidden />
          </div>
          <h2 className="mt-4 text-lg font-semibold text-[#101828] tracking-tight">Счёт</h2>
          <p className="mt-1.5 text-sm text-slate-600 leading-snug">
            Счёт появится после подготовки предложения.
          </p>
        </div>
      </section>
    );
  }

  const paid = paymentStatus === 'paid';

  return (
    <section className="invoice-panel relative overflow-hidden p-4 sm:p-6 h-full text-white">
      <PipeGraphics dark />
      <div className="relative flex flex-col h-full">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <div
            className="w-[42px] h-[42px] rounded-[13px] flex items-center justify-center shrink-0"
            style={{ background: 'rgba(255,255,255,.14)' }}
          >
            <FileText size={21} className="text-white" aria-hidden />
          </div>
          <h2 className="text-[15px] font-medium text-white/85 whitespace-nowrap">
            Счёт № {invoice.number}
          </h2>
          <span
            className="inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-full whitespace-nowrap"
            style={
              paid
                ? { background: '#D1FAE5', color: '#065F46' }
                : { background: '#FFF0CB', color: '#854D0E' }
            }
          >
            {paid ? <CheckCircle2 size={12} aria-hidden /> : <Clock size={12} aria-hidden />}
            {PAYMENT_LABELS[paymentStatus]}
          </span>
        </div>

        <div
          className="mt-3 sm:mt-5 font-bold text-white tabular-nums"
          style={{ fontSize: 'clamp(30px, 9vw, 42px)', lineHeight: 1.05, letterSpacing: '-0.02em' }}
        >
          {formatRubles(totalKopecks)}
        </div>
        <p className="mt-1.5 text-[13px]" style={{ color: '#D8E3FF' }}>
          По {matchedPositions} подобранным позициям
        </p>

        <div className="mt-auto pt-4">
          <a
            href={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${invoice.url}`}
            download={`Счёт-${invoice.number}.pdf`}
            className="invoice-download inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 text-sm font-semibold min-h-[48px] focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-white"
          >
            <Download size={16} aria-hidden />
            Скачать счёт
          </a>
          <p className="mt-2.5 text-xs text-white/60 text-center">PDF · Учебный счёт</p>
        </div>
      </div>
    </section>
  );
}

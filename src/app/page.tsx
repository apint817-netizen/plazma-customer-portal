import orderData from '@/data/order.json';
import type { Order } from '@/domain/order';
import { getScenario } from '@/domain/scenarios';
import { deriveItems, sumKopecks, matchedCount } from '@/domain/calculations';
import { Header } from '@/components/Header';
import { OrderOverview } from '@/components/OrderOverview';
import { InvoiceCard } from '@/components/InvoiceCard';
import { ItemsSection } from '@/components/ItemsSection';
import { PayerDisclosure } from '@/components/PayerDisclosure';
import { Building2 } from 'lucide-react';

const order = orderData as unknown as Order;

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ demo?: string }>;
}) {
  const { demo } = await searchParams;
  const scenario = getScenario(demo);

  const items = deriveItems(order.items, scenario.processedCount);
  const sum = sumKopecks(items);
  const matched = matchedCount(items);

  return (
    <div className="min-h-screen">
      <Header current={scenario.id} />

      <main className="mx-auto max-w-7xl px-4 sm:px-6 pb-10">
        <div className="pt-4 sm:pt-8 pb-4 sm:pb-6">
          <h1
            className="font-bold text-[#101828]"
            style={{
              fontSize: 'clamp(27px, 3.5vw, 36px)',
              letterSpacing: '-0.035em',
              lineHeight: 1.1,
            }}
          >
            Заявка № {order.number}
          </h1>
          <div className="mt-1.5 sm:mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1.5">
            <span className="inline-flex items-center gap-2 text-[15px] text-slate-600">
              <Building2 size={16} className="text-slate-400" aria-hidden />
              {order.payer.name}
            </span>
            <span className="hidden sm:inline w-px h-4 bg-slate-300" aria-hidden />
            <PayerDisclosure payer={order.payer} />
          </div>
        </div>

        <div className="overview-grid grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-4 sm:gap-6">
          <div className="rise-in">
            <OrderOverview scenario={scenario} items={items} totalCount={order.totalCount} />
          </div>
          <div className="rise-in rise-in-1 invoice-col">
            <InvoiceCard
              invoice={order.invoice}
              paymentStatus={scenario.paymentStatus}
              invoiceAvailable={scenario.invoiceAvailable}
              totalKopecks={sum}
              matchedPositions={matched}
            />
          </div>
        </div>

        <div className="mt-6 sm:mt-8 rise-in rise-in-2">
          <ItemsSection
            key={scenario.id}
            items={items}
            neutralPending={scenario.processedCount === 0}
            sumKopecks={sum}
            matchedPositions={matched}
            totalCount={order.totalCount}
          />
        </div>

        <footer className="pt-4 pb-6 text-xs text-slate-400 leading-relaxed">
          Прототип кабинета покупателя. Реквизиты и документы учебные, счёт не предназначен
          для оплаты.
        </footer>
      </main>
    </div>
  );
}

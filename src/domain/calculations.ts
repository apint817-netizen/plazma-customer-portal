import type { Order, OrderItem } from './order';

/**
 * Производное состояние позиций для демо-сценария.
 * Подобранными становятся первые matchedCount позиций, у которых в исходных
 * данных есть предложение поставщика (цена и сумма). Остальные — в подборе,
 * их коммерческие поля скрываются. Порядок позиций в JSON значения не имеет.
 * Исходные данные не мутируются.
 */
export function deriveItems(items: OrderItem[], count: number): OrderItem[] {
  let remaining = count;
  return items.map((item) => {
    const hasSupplierOffer = item.unitPriceKopecks != null && item.lineTotalKopecks != null;
    if (hasSupplierOffer && remaining > 0) {
      remaining -= 1;
      return { ...item, status: 'matched' as const };
    }
    return {
      ...item,
      supplierName: null,
      supplierSku: null,
      unitPriceKopecks: null,
      lineTotalKopecks: null,
      shippingEta: null,
      status: 'pending' as const,
    };
  });
}

/** Сумма только по подобранным позициям. Позиции в подборе никогда не входят в итог. */
export function sumKopecks(items: OrderItem[]): number {
  return items.reduce(
    (sum, item) => (item.status === 'matched' ? sum + (item.lineTotalKopecks ?? 0) : sum),
    0,
  );
}

export function matchedCount(items: OrderItem[]): number {
  return items.filter((it) => it.status === 'matched').length;
}

export function pendingCount(items: OrderItem[]): number {
  return items.filter((it) => it.status === 'pending').length;
}

/** Контрольная сверка: сумма по позициям исходной заявки равна объявленному итогу. */
export function totalMatches(order: Order): boolean {
  return sumKopecks(order.items) === order.totalKopecks;
}

/** Проверка qty*price == lineTotal для каждой подобранной позиции. */
export function linesConsistent(items: OrderItem[]): boolean {
  return items.every((it) => {
    if (it.status !== 'matched') return true;
    if (it.unitPriceKopecks == null || it.lineTotalKopecks == null) return false;
    return it.quantity * it.unitPriceKopecks === it.lineTotalKopecks;
  });
}

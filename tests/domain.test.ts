import { describe, it, expect } from 'vitest';
import orderData from '../src/data/order.json';
import type { Order } from '../src/domain/order';
import {
  deriveItems,
  sumKopecks,
  matchedCount,
  pendingCount,
  totalMatches,
  linesConsistent,
} from '../src/domain/calculations';
import { SCENARIOS, getScenario, DEFAULT_SCENARIO } from '../src/domain/scenarios';

const order = orderData as unknown as Order;

describe('исходные учебные данные', () => {
  it('ровно 10 позиций', () => {
    expect(order.items).toHaveLength(10);
  });
  it('9 подобрано, 1 ожидает', () => {
    expect(matchedCount(order.items)).toBe(9);
    expect(pendingCount(order.items)).toBe(1);
  });
  it('сумма совпадает с объявленным итогом 13 178 600 копеек', () => {
    expect(sumKopecks(order.items)).toBe(13178600);
    expect(totalMatches(order)).toBe(true);
  });
  it('каждая подобранная строка: qty * price == lineTotal', () => {
    expect(linesConsistent(order.items)).toBe(true);
  });
  it('pending-позиция исключена из суммы', () => {
    const pending = order.items.find((it) => it.status === 'pending')!;
    expect(pending.lineTotalKopecks).toBeNull();
    expect(pending.unitPriceKopecks).toBeNull();
    expect(pending.id).toBe(10);
  });
});

describe('демо-сценарии', () => {
  it('их четыре и есть сценарий по умолчанию', () => {
    expect(SCENARIOS).toHaveLength(4);
    expect(getScenario(null).id).toBe(DEFAULT_SCENARIO);
    expect(getScenario('paid').id).toBe('paid');
    expect(getScenario('unknown').id).toBe(DEFAULT_SCENARIO);
  });
  it('deriveItems: 0/10 — все в подборе, сумма 0', () => {
    const items = deriveItems(order.items, 0);
    expect(matchedCount(items)).toBe(0);
    expect(sumKopecks(items)).toBe(0);
  });
  it('deriveItems: 4/10 — четыре подобраны, сумма отличается от полной', () => {
    const items = deriveItems(order.items, 4);
    expect(matchedCount(items)).toBe(4);
    expect(pendingCount(items)).toBe(6);
    expect(sumKopecks(items)).toBe(1630400 + 2896000 + 492000 + 455000);
  });
  it('deriveItems: 9/10 — сумма равна исходной', () => {
    const items = deriveItems(order.items, 9);
    expect(sumKopecks(items)).toBe(13178600);
  });
  it('сценарии не мутируют исходный JSON', () => {
    const before = JSON.stringify(order.items);
    deriveItems(order.items, 0);
    deriveItems(order.items, 4);
    expect(JSON.stringify(order.items)).toBe(before);
  });
  it('оплата не меняет количество подобранных позиций', () => {
    const partial = getScenario('partial');
    const paid = getScenario('paid');
    expect(partial.processedCount).toBe(paid.processedCount);
    expect(paid.paymentStatus).toBe('paid');
  });
  it('счёт доступен только когда выставлен', () => {
    expect(getScenario('received').invoiceAvailable).toBe(false);
    expect(getScenario('matching').invoiceAvailable).toBe(false);
    expect(getScenario('partial').invoiceAvailable).toBe(true);
    expect(getScenario('paid').invoiceAvailable).toBe(true);
  });
});

describe('защита расчётов (ревью 003)', () => {
  it('pending-позиция с искусственной суммой не входит в итог', () => {
    const items = deriveItems(order.items, 9).map((it) =>
      it.status === 'pending' ? { ...it, lineTotalKopecks: 999999 } : it,
    );
    expect(sumKopecks(items)).toBe(13178600);
  });
  it('deriveItems не зависит от позиции ожидающего товара в массиве', () => {
    const shuffled = [...order.items].reverse();
    const derived = deriveItems(shuffled, 9);
    expect(matchedCount(derived)).toBe(9);
    expect(pendingCount(derived)).toBe(1);
    expect(sumKopecks(derived)).toBe(13178600);
  });
});

describe('форматирование денег', () => {
  it('целые рубли без копеек', async () => {
    const { formatRubles } = await import('../src/lib/format');
    expect(formatRubles(13178600)).not.toContain(',00');
    expect(formatRubles(13178600)).toContain('131');
  });
  it('копейки отображаются с двумя знаками', async () => {
    const { formatRubles } = await import('../src/lib/format');
    const s = formatRubles(123456);
    expect(s).toMatch(/1\s?234[,.]56/);
  });
});

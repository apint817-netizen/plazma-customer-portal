const rubWhole = new Intl.NumberFormat('ru-RU', {
  style: 'currency',
  currency: 'RUB',
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});

const rubFraction = new Intl.NumberFormat('ru-RU', {
  style: 'currency',
  currency: 'RUB',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const num = new Intl.NumberFormat('ru-RU');

/** Целые рубли — без копеек, дробные — с двумя знаками. Округления нет: копейки целые. */
export function formatRubles(kopecks: number): string {
  return kopecks % 100 === 0
    ? rubWhole.format(kopecks / 100)
    : rubFraction.format(kopecks / 100);
}

export function formatNumber(n: number): string {
  return num.format(n);
}

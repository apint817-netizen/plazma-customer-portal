type IconType = 'pipe' | 'elbow' | 'tee' | 'coupling' | 'valve';

/** Определение категории товара по названию. Порядок важен: сначала специфичные слова. */
export function classifyItem(name: string): IconType {
  const n = name.toLowerCase();
  if (n.includes('клапан')) return 'valve';
  if (n.includes('тройник')) return 'tee';
  if (n.includes('отвод')) return 'elbow';
  if (n.includes('муфта') || n.includes('заглушка')) return 'coupling';
  return 'pipe';
}

function Glyph({ type, stroke }: { type: IconType; stroke: string }) {
  const common = {
    fill: 'none' as const,
    stroke,
    strokeWidth: 1.7,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  };
  switch (type) {
    case 'pipe':
      // Прямая труба: цилиндр в перспективе
      return (
        <g {...common}>
          <path d="M4 10.5h20" />
          <path d="M4 17.5h20" />
          <ellipse cx="4" cy="14" rx="1.8" ry="3.5" />
          <ellipse cx="24" cy="14" rx="1.8" ry="3.5" />
          <path d="M9 10.5v7" opacity="0.45" />
        </g>
      );
    case 'elbow':
      // Отвод: труба с изгибом 90°
      return (
        <g {...common}>
          <path d="M5 11h8.5c4 0 7 3 7 7v6" />
          <path d="M5 17.5h7c2.5 0 4.5 2 4.5 4.5v2" />
          <path d="M5 11v6.5" />
          <path d="M20.5 24v-6" opacity="0.45" />
        </g>
      );
    case 'tee':
      // Тройник: Т-образное соединение
      return (
        <g {...common}>
          <path d="M4 11h20" />
          <path d="M4 17h20" />
          <path d="M4 11v6" />
          <path d="M24 11v6" />
          <path d="M12.5 17v7" />
          <path d="M15.5 17v7" />
          <path d="M12.5 24h3" />
        </g>
      );
    case 'coupling':
      // Муфта: короткий цилиндр с бортиками
      return (
        <g {...common}>
          <path d="M7 10.5h14" />
          <path d="M7 17.5h14" />
          <ellipse cx="7" cy="14" rx="1.8" ry="3.5" />
          <ellipse cx="21" cy="14" rx="1.8" ry="3.5" />
          <path d="M12.5 10.5v7" />
          <path d="M15.5 10.5v7" />
        </g>
      );
    case 'valve':
      // Обратный клапан: труба с заслонкой
      return (
        <g {...common}>
          <path d="M3 11h22" />
          <path d="M3 17h22" />
          <path d="M3 11v6" />
          <path d="M25 11v6" />
          <path d="M11 17.5 16.5 10" />
          <circle cx="16.5" cy="10" r="1.2" />
        </g>
      );
  }
}

export function ItemIcon({
  name,
  pending = false,
  size = 44,
}: {
  name: string;
  pending?: boolean;
  size?: number;
}) {
  const type = classifyItem(name);
  const bg = pending ? '#FFF2D8' : '#F0F4FA';
  const stroke = pending ? '#A16207' : '#526A9A';
  const glyph = Math.round(size * 0.64);
  return (
    <div
      className="flex items-center justify-center shrink-0 rounded-xl"
      style={{ width: size, height: size, background: bg }}
      aria-hidden
    >
      <svg width={glyph} height={glyph} viewBox="0 0 28 28">
        <Glyph type={type} stroke={stroke} />
      </svg>
    </div>
  );
}

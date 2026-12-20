export function Logo({ size = 38 }: { size?: number }) {
  return (
    <div
      className="flex items-center justify-center shrink-0"
      style={{
        width: size,
        height: size,
        borderRadius: 11,
        background: 'linear-gradient(145deg, #517BFF, #2449D8)',
        boxShadow: '0 2px 6px rgba(36, 73, 216, 0.30)',
      }}
      aria-hidden
    >
      <svg
        width={size * 0.62}
        height={size * 0.62}
        viewBox="0 0 24 24"
        fill="none"
        stroke="white"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Стык труб: входящая линия, колено и два смещённых контура соединения */}
        <path d="M4 9h6" />
        <path d="M4 15h6" />
        <path d="M14 5v6q0 2 2 2h4" />
        <path d="M14 19v-2" opacity="0.55" />
        <path d="M20 17v-2" opacity="0.55" />
      </svg>
    </div>
  );
}

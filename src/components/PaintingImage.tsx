export default function PaintingImage({
  title,
  gradient,
  size = "md",
}: {
  title: string;
  gradient: string;
  size?: "sm" | "md" | "lg" | "xl";
}) {
  const sizes = {
    sm: "h-40",
    md: "h-64",
    lg: "h-80",
    xl: "h-96 lg:h-[500px]",
  };

  return (
    <div
      className={`${sizes[size]} rounded-xl flex flex-col items-center justify-center relative overflow-hidden group`}
      style={{ background: gradient }}
    >
      <div className="absolute inset-0 opacity-10 group-hover:opacity-20 transition-opacity duration-500">
        <svg width="100%" height="100%" viewBox="0 0 400 300">
          <circle cx="80" cy="60" r="40" fill="white" opacity="0.3" />
          <circle cx="320" cy="80" r="25" fill="white" opacity="0.2" />
          <path d="M0 200 Q100 150 200 200 Q300 250 400 200 V300 H0 Z" fill="white" opacity="0.15" />
          <path d="M0 230 Q150 180 250 230 Q350 280 400 230 V300 H0 Z" fill="white" opacity="0.1" />
        </svg>
      </div>
      <svg
        className="w-16 h-16 text-white/30 mb-2 relative z-10 group-hover:scale-110 transition-transform duration-500"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1}
          d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
        />
      </svg>
      <span className="text-white/50 text-sm font-medium relative z-10">
        {title}
      </span>
    </div>
  );
}

interface FlagProps {
  isoCode: string;
  name: string;
  size?: number;
  className?: string;
}

export default function Flag({ isoCode, name, size = 40, className = "" }: FlagProps) {
  if (!isoCode) {
    return (
      <div
        className={`bg-gray-200 rounded inline-flex items-center justify-center ${className}`}
        style={{ width: size, height: (size * 3) / 4 }}
      >
        <span className="text-gray-400 text-xs">?</span>
      </div>
    );
  }

  return (
    <img
      src={`https://flagcdn.com/w${size}/${isoCode}.png`}
      alt={`Flag of ${name}`}
      title={name}
      className={`inline-block rounded shadow-sm object-cover ${className}`}
      style={{ width: size, height: (size * 3) / 4 }}
      loading="lazy"
      onError={(e) => {
        (e.target as HTMLImageElement).style.display = "none";
      }}
    />
  );
}

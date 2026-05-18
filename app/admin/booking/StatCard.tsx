type Props = {
  label: string;
  value: string | number;
  valueColor?: string;
  description?: string;
};

export default function StatCard({
  label,
  value,
  valueColor = "text-main",
  description,
}: Props) {
  return (
    <div className="bg-card p-6 rounded-xl border border-white/10 hover-lift">

      <p className="text-sm text-muted select-none">
        {label}
      </p>

      <h3
        className={`text-4xl font-black mt-3 select-none ${valueColor}`}
      >
        {value}
      </h3>

      {description && (
        <p className="text-xs text-muted mt-2 select-none">
          {description}
        </p>
      )}

    </div>
  );
}
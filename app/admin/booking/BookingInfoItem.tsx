type Props = {
  label: string;
  value: React.ReactNode;
};

export default function BookingInfoItem({
  label,
  value,
}: Props) {
  return (
    <div className="bg-base-sec rounded-2xl p-4 border border-white/5">

      <p className="text-xs text-muted uppercase tracking-wider">
        {label}
      </p>

      <p className="font-semibold mt-2">
        {value}
      </p>
    </div>
  );
}
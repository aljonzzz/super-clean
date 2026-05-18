// components/settings/SettingsCard.tsx

type Props = {
  title: string;
  description: string;
  children?: React.ReactNode;
  onClick?: () => void;
};

export default function SettingsCard({
  title,
  description,
  children,
  onClick,
}: Props) {
  return (
    <div
      className="
        rounded-xl
        hover-lift
        border border-white/10
        bg-white/5
        backdrop-blur-xl
        p-6
        transition
        hover:bg-white/10
        hover:border-white/20
      "
    >
      <div className="flex items-start justify-between gap-4">
        
        <div>
          <h2 className="text-lg text-semibold">
            {title}
          </h2>

          <p className="mt-2 text-sm text-muted">
            {description}
          </p>
        </div>

        {children}
      </div>

      {onClick && (
        <button
          onClick={onClick}
          className="
            mt-5
            group
            flex items-center gap-2
            text-sm font-medium
            opacity-70
            hover:opacity-100
            transition
          "
        >
          Open

          <span className="group-hover:translate-x-1 transition">
            →
          </span>
        </button>
      )}
    </div>
  );
}
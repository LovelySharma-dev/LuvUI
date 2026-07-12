import { X } from "lucide-react";

const Drawer = ({
  open,
  onClose,
  title,
  children,
  position = "right",
}) => {
  if (!open) return null;

  const positions = {
    right: "right-0",
    left: "left-0",
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`
          absolute top-0 h-full w-80
          border-[var(--border)]
          bg-[var(--card)]
          shadow-[var(--shadow-lg)]
          animate-slide-in-right
          ${positions[position]}
        `}
      >
        <div className="flex items-center justify-between border-b border-[var(--border)] p-5">
          <h2 className="text-lg font-semibold">
            {title}
          </h2>

          <button
            onClick={onClose}
            className="rounded-md p-2 hover:bg-[var(--muted)]"
          >
            <X size={18} />
          </button>
        </div>

        <div className="overflow-y-auto p-5">
          {children}
        </div>
      </div>
    </div>
  );
};

export default Drawer;
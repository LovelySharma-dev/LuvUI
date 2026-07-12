import { useState } from "react";

const Tooltip = ({
  children,
  content,
  position = "top",
}) => {
  const [open, setOpen] = useState(false);

  const positions = {
    top: "bottom-full left-1/2 mb-2 -translate-x-1/2",
    bottom: "top-full left-1/2 mt-2 -translate-x-1/2",
    left: "right-full top-1/2 mr-2 -translate-y-1/2",
    right: "left-full top-1/2 ml-2 -translate-y-1/2",
  };

  return (
    <div
      className="relative inline-flex"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      {children}

      {open && (
        <div
          className={`
            absolute z-50
            whitespace-nowrap
            rounded-[var(--radius-sm)]
            border border-[var(--border)]
            bg-[var(--popover)]
            px-3 py-2
            text-xs
            text-[var(--popover-foreground)]
            shadow-[var(--shadow-md)]
            animate-fade-scale
            ${positions[position]}
          `}
        >
          {content}
        </div>
      )}
    </div>
  );
};

export default Tooltip;
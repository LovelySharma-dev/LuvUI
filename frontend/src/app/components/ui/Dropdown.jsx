import { useEffect, useRef, useState } from "react";

const Dropdown = ({
  trigger,
  items = [],
  align = "right",
}) => {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () =>
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );
  }, []);

  return (
    <div
      ref={dropdownRef}
      className="relative inline-block"
    >
      <div onClick={() => setOpen((prev) => !prev)}>
        {trigger}
      </div>

      {open && (
        <div
          className={`
            absolute z-50 mt-2 min-w-48
            rounded-[var(--radius)]
            border border-[var(--border)]
            bg-[var(--card)]
            shadow-[var(--shadow-lg)]
            animate-slide-down
            ${
              align === "right"
                ? "right-0"
                : "left-0"
            }
          `}
        >
          {items.map((item) => (
            <button
              key={item.label}
              onClick={() => {
                item.onClick?.();
                setOpen(false);
              }}
              className="
                flex w-full items-center gap-3
                px-4 py-3 text-left
                text-sm
                hover:bg-[var(--muted)]
                transition-colors
              "
            >
              {item.icon}

              <span>{item.label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default Dropdown;
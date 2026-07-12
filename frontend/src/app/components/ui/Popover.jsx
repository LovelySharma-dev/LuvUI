import { useEffect, useRef, useState } from "react";

const Popover = ({
  trigger,
  children,
  align = "center",
}) => {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handleClick = (e) => {
      if (
        ref.current &&
        !ref.current.contains(e.target)
      ) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClick);

    return () =>
      document.removeEventListener(
        "mousedown",
        handleClick
      );
  }, []);

  const alignment = {
    left: "left-0",
    center: "left-1/2 -translate-x-1/2",
    right: "right-0",
  };

  return (
    <div
      ref={ref}
      className="relative inline-block"
    >
      <div onClick={() => setOpen((v) => !v)}>
        {trigger}
      </div>

      {open && (
        <div
          className={`
            absolute z-50 mt-2
            min-w-56
            rounded-[var(--radius)]
            border border-[var(--border)]
            bg-[var(--popover)]
            p-4
            shadow-[var(--shadow-lg)]
            animate-fade-scale
            ${alignment[align]}
          `}
        >
          {children}
        </div>
      )}
    </div>
  );
};

export default Popover;
import React from "react";

const Switch = ({
  checked,
  onChange,
  disabled = false,
}) => {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      disabled={disabled}
      onClick={() => onChange?.(!checked)}
      className={`
        relative
        h-6
        w-11
        rounded-full
        transition-all
        duration-200
        ${
          checked
            ? "bg-[var(--primary)]"
            : "bg-[var(--secondary)]"
        }
      `}
    >
      <span
        className={`
          absolute
          top-0.5
          left-0.5
          h-5
          w-5
          rounded-full
          bg-white
          transition-all
          duration-200
          ${checked ? "translate-x-5" : ""}
        `}
      />
    </button>
  );
};

export default Switch;
import React from "react";

const Checkbox = ({
  label,
  className = "",
  ...props
}) => {
  return (
    <label
      className={`
        flex
        items-center
        gap-3
        cursor-pointer
        text-[var(--foreground)]
        ${className}
      `}
    >
      <input
        type="checkbox"
        className="
          h-4
          w-4
          accent-[var(--primary)]
        "
        {...props}
      />

      {label}
    </label>
  );
};

export default Checkbox;
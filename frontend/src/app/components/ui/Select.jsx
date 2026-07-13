import React from "react";

const Select = ({
  label,
  error,
  options = [],
  className = "",
  ...props
}) => {
  return (
    <div className="w-full space-y-2">
      {label && (
        <label className="text-sm font-medium text-[var(--foreground)]">
          {label}
        </label>
      )}

      <select
        className={`
          w-full
          rounded-[var(--radius)]
          border
          border-[var(--border)]
          bg-[var(--input-background)]
          pl-4
          pr-10
          py-2.5
          text-[var(--foreground)]
          outline-none
          transition-all
          duration-200
          focus:border-[var(--border-focus)]
          focus:ring-2
          focus:ring-[var(--ring)]
          ${className}
        `}
        {...props}
      >
        {options.map((option) => (
          <option
            key={option.value}
            value={option.value}
          >
            {option.label}
          </option>
        ))}
      </select>

      {error && (
        <p className="text-sm text-[var(--destructive)]">
          {error}
        </p>
      )}
    </div>
  );
};

export default Select;
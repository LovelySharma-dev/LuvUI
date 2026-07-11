import React from "react";

const Modal = ({
  open,
  onClose,
  title,
  children,
  footer,
}) => {
  if (!open) return null;

  return (
    <div
      className="
        fixed
        inset-0
        z-50
        flex
        items-center
        justify-center
        bg-black/60
        backdrop-blur-sm
      "
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="
          w-full
          max-w-lg
          rounded-[var(--radius-lg)]
          border
          border-[var(--border)]
          bg-[var(--card)]
          shadow-[var(--shadow-lg)]
        "
      >
        {title && (
          <div className="border-b border-[var(--border)] p-5">
            <h2 className="text-xl font-semibold">
              {title}
            </h2>
          </div>
        )}

        <div className="p-5">
          {children}
        </div>

        {footer && (
          <div className="border-t border-[var(--border)] p-5">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
};

export default Modal;
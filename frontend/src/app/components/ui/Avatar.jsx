import React from "react";

const Avatar = ({
  src,
  name,
  alt = "Avatar",
  size = "md",
  className = "",
}) => {
  const sizes = {
    sm: "w-8 h-8 text-sm",
    md: "w-10 h-10 text-base",
    lg: "w-14 h-14 text-lg",
    xl: "w-20 h-20 text-2xl",
  };

  const initials = alt
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return src ? (
    <img
      src={src}
      name={name}
      alt={alt}
      className={`
        rounded-full
        object-cover
        border
        border-[var(--border)]
        ${sizes[size] || sizes.md}
        ${className}
      `}
    />
  ) : (
    <div
      className={`
        flex
        items-center
        justify-center
        rounded-full
        bg-[var(--primary)]
        text-white
        font-semibold
        border
        border-[var(--border)]
        ${sizes[size] || sizes.md}
        ${className}
      `}
    >
      {initials}
    </div>
  );
};

export default Avatar;
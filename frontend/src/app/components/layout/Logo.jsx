import { Link } from "react-router-dom";

const Logo = ({ size = "md" }) => {
  const textSize = {
    sm: "text-xl",
    md: "text-2xl",
    lg: "text-3xl",
  };

  const iconSize = {
    sm: "w-9 h-9",
    md: "w-10 h-10",
    lg: "w-12 h-12",
  };

  return (
    <Link
      to="/"
      className="flex items-center gap-3 select-none"
    >
      <div
        className={`
          ${iconSize[size]}
          flex items-center justify-center
          rounded-xl
          bg-[var(--primary)]
          text-white
          font-bold
          shadow-[var(--shadow-glow)]
        `}
      >
        L
      </div>

      <span
        className={`
          ${textSize[size]}
          font-bold
          text-[var(--foreground)]
        `}
      >
        LuvUI
      </span>
    </Link>
  );
};

export default Logo;
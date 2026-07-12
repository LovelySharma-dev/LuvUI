import { Heart } from "lucide-react";

const FavoriteButton = ({
  active = false,
  onClick,
}) => {
  return (
    <button
      onClick={onClick}
      className="
        rounded-full
        p-2
        transition-colors
        hover:bg-[var(--muted)]
      "
    >
      <Heart
        size={18}
        className={
          active
            ? "fill-[var(--destructive)] text-[var(--destructive)]"
            : "text-[var(--muted-foreground)]"
        }
      />
    </button>
  );
};

export default FavoriteButton;
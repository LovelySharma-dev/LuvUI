import clsx from "clsx";

const Divider = ({
  orientation = "horizontal",
  className = "",
}) => {
  return (
    <div
      role="separator"
      aria-orientation={orientation}
      className={clsx(
        orientation === "horizontal"
          ? "h-px w-full"
          : "h-full w-px",
        "bg-[var(--border)]",
        className
      )}
    />
  );
};

export default Divider;
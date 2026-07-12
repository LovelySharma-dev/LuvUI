import clsx from "clsx";

const Skeleton = ({
  className = "",
}) => {
  return (
    <div
      className={clsx(
        "animate-skeleton rounded-md bg-[var(--muted)]",
        className
      )}
    />
  );
};

export default Skeleton;
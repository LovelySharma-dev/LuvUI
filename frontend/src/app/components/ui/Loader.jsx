import Spinner from "./Spinner";

const Loader = ({
  title = "Loading...",
  description,
  fullScreen = false,
}) => {
  return (
    <div
      className={`
        flex flex-col items-center justify-center gap-4
        ${fullScreen ? "min-h-screen" : "py-16"}
      `}
    >
      <Spinner size="lg" />

      <div className="text-center">
        <h2 className="text-lg font-semibold">
          {title}
        </h2>

        {description && (
          <p className="mt-1 text-sm text-[var(--muted-foreground)]">
            {description}
          </p>
        )}
      </div>
    </div>
  );
};

export default Loader;
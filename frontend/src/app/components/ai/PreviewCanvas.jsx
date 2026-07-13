import Loader from "../ui/Loader";
import EmptyState from "../ui/EmptyState";

const PreviewCanvas = ({ loading, code }) => {
  if (loading) {
    return (
      <Loader
        title="Generating component..."
        description="AI is creating your component."
      />
    );
  }

  if (!code) {
    return (
      <EmptyState
        title="No Preview"
        description="Generate a component to see the preview."
      />
    );
  }

  return (
    <div className="rounded-[var(--radius)] border border-[var(--border)] p-8 text-center">
      Live Preview
    </div>
  );
};

export default PreviewCanvas;
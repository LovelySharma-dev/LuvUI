import Card from "../ui/Card";
import EmptyState from "../ui/EmptyState";
import Loader from "../ui/Loader";

const GeneratedCode = ({
  code,
  loading,
}) => {
  return (
    <Card title="Generated Code">
      {loading ? (
        <Loader
          title="Generating..."
          description="AI is writing your component."
        />
      ) : code ? (
        <pre className="overflow-auto rounded-[var(--radius)] bg-[var(--background-deep)] p-4 text-sm">
          <code>{code}</code>
        </pre>
      ) : (
        <EmptyState
          title="No generated code"
          description="Generate a component to see the output."
        />
      )}
    </Card>
  );
};

export default GeneratedCode;
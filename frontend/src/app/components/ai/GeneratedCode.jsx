import Card from "../ui/Card";

const GeneratedCode = ({
  code,
}) => {
  return (
    <Card title="Generated Code">
      <pre className="overflow-auto rounded-[var(--radius)] bg-[var(--background-deep)] p-4 text-sm">
        {code || "// Generated code will appear here..."}
      </pre>
    </Card>
  );
};

export default GeneratedCode;
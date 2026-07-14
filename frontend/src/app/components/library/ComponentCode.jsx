import Card from "../ui/Card";

const ComponentCode = ({ component }) => {
  return (
    <Card>
      <pre className="overflow-auto rounded-[var(--radius)] bg-[var(--background-deep)] p-4 text-sm">
        {component.generatedCode ?? component.npmImport}
      </pre>
    </Card>
  );
};

export default ComponentCode;

import Card from "../ui/Card";

const ComponentCode = () => {
  return (
    <Card>
      <pre className="overflow-auto rounded-[var(--radius)] bg-[var(--background-deep)] p-4 text-sm">
{`<Button>
  Click Me
</Button>`}
      </pre>
    </Card>
  );
};

export default ComponentCode;
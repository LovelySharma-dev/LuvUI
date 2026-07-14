import Card from "../ui/Card";

const ComponentProps = ({component}) => {
  return (
    <Card>
      <p className="text-[var(--muted-foreground)]">
        {component.documentation}
      </p>
    </Card>
  );
};

export default ComponentProps;
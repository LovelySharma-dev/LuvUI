import Button from "../ui/Button";

const ComponentActions = ({
  component,
  onCopy = () => {},
  onDownload = () => {},
}) => {
  return (
    <div className="flex flex-wrap gap-3">
      <Button onClick={() => onCopy(component)}>
        Copy Code
      </Button>

      <Button
        variant="secondary"
        onClick={() => onDownload(component)}
      >
        Download
      </Button>
    </div>
  );
};

export default ComponentActions;
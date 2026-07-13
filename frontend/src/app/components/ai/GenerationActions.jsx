import Button from "../ui/Button";

const GenerationActions = ({
  disabled = false,
  onCopy,
  onDownload,
  onSave,
}) => {
  return (
    <div className="mt-4 flex flex-wrap gap-3">
      <Button
        disabled={disabled}
        onClick={onCopy}
      >
        Copy
      </Button>

      <Button
        variant="secondary"
        disabled={disabled}
        onClick={onDownload}
      >
        Download
      </Button>

      <Button
        variant="outline"
        disabled={disabled}
        onClick={onSave}
      >
        Save
      </Button>
    </div>
  );
};

export default GenerationActions;
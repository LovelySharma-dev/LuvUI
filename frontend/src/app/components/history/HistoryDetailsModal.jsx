import Modal from "../ui/Modal";
import Badge from "../ui/Badge";
import Button from "../ui/Button";

const HistoryDetailsModal = ({
  open,
  onClose,
  generation,
  onCopy,
  onDownload,
}) => {
  if (!generation) return null;

  const {
    prompt,
    model,
    generatedCode,
    creditsUsed,
    status,
    createdAt,
  } = generation;
const modelName = model
  ?.split("/")
  .pop()
  ?.replace(":free", "")
  ?.toUpperCase() ?? "Unknown";
  const formattedDate = new Date(createdAt).toLocaleDateString(
    "en-GB",
    {
      day: "numeric",
      month: "short",
      year: "numeric",
    }
  );

  const badgeVariant = {
    success: "success",
    failed: "destructive",
    pending: "secondary",
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Generation Details"
      footer={
        <div className="flex justify-end gap-3">
          <Button
            variant="secondary"
            onClick={() => onCopy(generation)}
          >
            Copy
          </Button>

          <Button
            onClick={() => onDownload(generation)}
          >
            Download
          </Button>
        </div>
      }
    >
      <div className="space-y-6">
        <div>
          <h3 className="mb-2 font-semibold">
            Prompt
          </h3>

          <p className="rounded-[var(--radius)] bg-[var(--secondary)] p-4 text-sm">
            {prompt}
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <Badge variant={badgeVariant[status] ?? "secondary"}>
            {status}
          </Badge>

          <Badge variant="accent">
            {creditsUsed}{" "}
            {creditsUsed === 1 ? "Credit" : "Credits"}
          </Badge>

          <Badge variant="secondary">
            {modelName}
          </Badge>

          <span className="text-sm text-[var(--muted-foreground)]">
            {formattedDate}
          </span>
        </div>

        <div>
          <h3 className="mb-2 font-semibold">
            Generated Code
          </h3>

          <pre className="max-h-80 overflow-auto rounded-[var(--radius)] bg-[var(--background-deep)] p-4 text-sm">
            <code>{generatedCode}</code>
          </pre>
        </div>
      </div>
    </Modal>
  );
};

export default HistoryDetailsModal;
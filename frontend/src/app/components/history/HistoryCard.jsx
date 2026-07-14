import Card from "../ui/Card";
import Badge from "../ui/Badge";
import Button from "../ui/Button";

const HistoryCard = ({ generation, onView, onCopy, onDownload, onDelete }) => {
  if (!generation) return null;

  const { prompt, model, creditsUsed, status, createdAt } = generation;

  const formattedDate = new Date(createdAt).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  const badgeVariant = {
    success: "success",
    failed: "destructive",
    pending: "secondary",
  };
  const modelName = model
  ?.split("/")
  .pop()
  ?.replace(":free", "")
  ?.toUpperCase() ?? "Unknown";
  return (
    <Card>
      <div className="space-y-4">
        <div>
          <h3
            className="text-lg
    font-semibold
    line-clamp-2"
          >
            {prompt}
          </h3>

          <p className="mt-1 text-sm text-[var(--muted-foreground)]">
            {modelName}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Badge variant={badgeVariant[status] ?? "secondary"}>{status}</Badge>

          <Badge variant="accent">
            {creditsUsed} {creditsUsed === 1 ? "Credit" : "Credits"}
          </Badge>

          <span className="text-sm text-[var(--muted-foreground)]">
            {formattedDate}
          </span>
        </div>

        <div className="flex flex-wrap gap-3">
          <Button size="sm" onClick={() => onView?.(generation)}>
            View
          </Button>

          <Button
            size="sm"
            variant="secondary"
            onClick={() => onCopy?.(generation)}
          >
            Copy
          </Button>

          <Button
            size="sm"
            variant="outline"
            onClick={() => onDownload?.(generation)}
          >
            Download
          </Button>

          <Button
            size="sm"
            variant="destructive"
            onClick={() => onDelete?.(generation)}
          >
            Delete
          </Button>
        </div>
      </div>
    </Card>
  );
};

export default HistoryCard;

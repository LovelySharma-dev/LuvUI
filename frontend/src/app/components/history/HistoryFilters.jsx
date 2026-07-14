import Input from "../ui/Input";
import Select from "../ui/Select";
import Card from "../ui/Card";

const HistoryFilters = ({
  search,
  onSearchChange,
  status,
  onStatusChange,
}) => {
  return (
    <Card>
      <div className="grid gap-4 md:grid-cols-2">
        <Input
          placeholder="Search by prompt..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
        />

        <Select
          value={status}
          onChange={(e) => onStatusChange(e.target.value)}
          options={[
            {
              value: "all",
              label: "All Status",
            },
            {
              value: "success",
              label: "Success",
            },
            {
              value: "failed",
              label: "Failed",
            },
            {
              value: "pending",
              label: "Pending",
            },
          ]}
        />
      </div>
    </Card>
  );
};

export default HistoryFilters;
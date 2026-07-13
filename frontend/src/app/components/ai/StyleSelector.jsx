import Card from "../ui/Card";
import Select from "../ui/Select";

const StyleSelector = ({
  value,
  onChange,
}) => {
  return (
    <Card title="Styling">
      <Select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        options={[
          {
            value: "tailwind",
            label: "Tailwind CSS",
          },
          {
            value: "css",
            label: "CSS",
          },
          {
            value: "scss",
            label: "SCSS",
          },
        ]}
      />
    </Card>
  );
};

export default StyleSelector;
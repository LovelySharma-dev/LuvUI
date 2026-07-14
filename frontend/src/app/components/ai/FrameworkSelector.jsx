import Card from "../ui/Card";
import Select from "../ui/Select";

const FrameworkSelector = ({
  value,
  onChange,
}) => {
  return (
    <Card title="Framework">
      <Select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        options={[
          {
            value: "react",
            label: "React",
          },
          {
            value: "vue",
            label: "Vue",
          },
          {
            value: "nextjs",
            label: "Next.js",
          },
        ]}
      />
    </Card>
  );
};

export default FrameworkSelector;
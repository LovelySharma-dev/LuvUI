import Textarea from "../ui/Textarea";
import Card from "../ui/Card";

const PromptEditor = ({
  value,
  onChange,
}) => {
  return (
    <Card title="Prompt">
      <Textarea
        placeholder="Describe the component you want to generate..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </Card>
  );
};

export default PromptEditor;
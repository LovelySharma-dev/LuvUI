import Button from "../ui/Button";

const GenerationControls = ({
  loading,
  onGenerate,
  disabled
}) => {
  return (
    <Button
      className="w-full"
      variant="ai"
      loading={loading}
      onClick={onGenerate}
      disabled={disabled}
    >
      Generate Component
    </Button>
  );
};

export default GenerationControls;
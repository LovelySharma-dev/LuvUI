import Select from "../ui/Select";

const CategoryFilter = ({
  value,
  onChange,
}) => {
  return (
    <Select
      value={value}
      onChange={(e) =>
        onChange(e.target.value)
      }
      options={[
        {
          value: "all",
          label: "All Categories",
        },
        {
          value: "buttons",
          label: "Buttons",
        },
        {
          value: "cards",
          label: "Cards",
        },
        {
          value: "forms",
          label: "Forms",
        },
        {
          value: "navigation",
          label: "Navigation",
        },
      ]}
    />
  );
};

export default CategoryFilter;
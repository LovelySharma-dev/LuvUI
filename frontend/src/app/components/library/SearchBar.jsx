import { Search } from "lucide-react";
import Input from "../ui/Input";

const SearchBar = ({
  value,
  onChange,
}) => {
  return (
    <Input
      placeholder="Search components..."
      value={value}
      onChange={(e) =>
        onChange(e.target.value)
      }
      icon={<Search size={18} />}
    />
  );
};

export default SearchBar;
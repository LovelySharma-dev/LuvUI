import Input from "../ui/Input";

const SearchBar = (props) => {
  return (
    <Input
      placeholder="Search..."
      {...props}
    />
  );
};

export default SearchBar;
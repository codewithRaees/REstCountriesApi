import SelectMenu from "./SelectMenu";
import InputField from "./InputField";

const SearchBar = ({ setQuery }) => {
  return (
    <div className="search-filter-container w-auto">
      <InputField setQuery={setQuery} />
      <SelectMenu />
    </div>
  );
};

export default SearchBar;

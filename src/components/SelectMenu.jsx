const SelectMenu = () => {
  return (
    <select
      onChange={(e) => e.target.value}
      className="filter-by-region sm:w-100"
    >
      <option hidden>Filter by Region</option>
      <option value="Africa">Africa</option>
      <option value="America">America</option>
      <option value="Asia">Asia</option>
      <option value="Europe">Europe</option>
      <option value="Oceania">Oceania</option>
    </select>
  );
};

export default SelectMenu;

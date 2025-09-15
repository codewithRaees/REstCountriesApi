import { useContext, useEffect, useState } from "react";
import CountriesContainer from "./CountriesContainer";
import Header from "./Header";
import SearchBar from "./SearchBar";
import data from "../data.json";
import "../App.css";
import { useOutletContext } from "react-router";
import { ThemeContext } from "../context/ThemeContext";
let allCountriesData = data;
const Home = () => {
  const [query, setQuery] = useState("");
  const filteredCountry = allCountriesData.filter((Country) =>
    Country.name.toLowerCase().includes(query)
  );
  const [isDark, setIsDark] = useContext(ThemeContext);
  return (
    <main className={`${isDark ? "dark" : ""}`}>
      <SearchBar setQuery={setQuery} />
      <CountriesContainer filteredCountry={filteredCountry} />
    </main>
  );
};

export default Home;

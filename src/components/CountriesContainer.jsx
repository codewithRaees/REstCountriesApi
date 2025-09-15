import CountryCard from "./CountryCard";

const CountriesContainer = ({ filteredCountry }) => {
  return (
    <>
      <div className="countries-container">
        {filteredCountry.map((country, key) => (
          <CountryCard
            key={key}
            title={country.name}
            flag={country.flags.svg}
            region={country.region}
            population={country.population.toLocaleString("en-IN")}
            capital={country.capital}
          />
        ))}
      </div>
    </>
  );
};

export default CountriesContainer;

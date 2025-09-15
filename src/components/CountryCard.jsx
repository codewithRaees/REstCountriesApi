const CountryCard = ({ title, flag, region, population, capital }) => {
  return (
    <>
      <a className="country-card" href="#">
        <img src={flag} alt={`${title} flag`} />
        <div className="card-text">
          <h3 className="card-title">{title}</h3>
          <p>
            <b>Population: </b>
            {population}
          </p>
          <p>
            <b>Region: </b>
            {region}
          </p>
          <p>
            <b>Capital: </b>
            {capital}
          </p>
        </div>
      </a>
    </>
  );
};

export default CountryCard;

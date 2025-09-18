import React, { useContext, useEffect } from "react";
import MyWeatherApp from "./Context/MyWeatherApp";

const Rest = () => {
  const { selectRegion, cityName, countries, error, getAllCountries } =
    useContext(MyWeatherApp);
  // {
  //   useEffect(() => {
  //     async function fetchValues() {
  //       const data = getAllCountries();
  //       setCountries(data);
  //     }
  //     fetchValues();
  //   }, []);
  // }
  // const { getAllCountries } = useContext(MyWeatherApp);

  useEffect(() => {
    getAllCountries();
  }, []);

  if (error) return <p>Error: {error}</p>;
  if (!countries.length) return <p>Loading...</p>;

  return (
    <>
      <div className="grid grid-cols-4 gap-5 p-5 m-5">
        {console.log(cityName, selectRegion)}

        {cityName
          ? countries
              .filter(
                (c) => c.name.common.toLowerCase() === cityName.toLowerCase()
              )
              .map((c) => (
                <div className="border gap-5 m-9" key={c.name.common}>
                  <div className="box-border w-[250px] h-[150px]">
                    <img src={c.flags.png} className="w-full h-full" />
                  </div>
                  <div className="p-5">
                    <h3 className="text-xl font-bold">{c.name.common}</h3>
                    <p>Population: {c.population}</p>
                    <p>Region: {c.region}</p>
                    <p>Capital: {c.capital}</p>
                  </div>
                </div>
              ))
          : selectRegion
          ? countries
              .filter(
                (c) => c.region.toLowerCase() === selectRegion.toLowerCase()
              )
              .map((c) => (
                <div className="border gap-5 m-9" key={c.name.common}>
                  <div className="box-border w-[250px] h-[150px]">
                    <img src={c.flags.png} className="w-full h-full" />
                  </div>
                  <div className="p-5">
                    <h3 className="text-xl font-bold">{c.name.common}</h3>
                    <p>Population: {c.population}</p>
                    <p>Region: {c.region}</p>
                    <p>Capital: {c.capital}</p>
                  </div>
                </div>
              ))
          : countries.map((c) => (
              <div className="border gap-5 m-9" key={c.name.common}>
                <div className="box-border w-[250px] h-[150px]">
                  <img src={c.flags.png} className="w-full h-full" />
                </div>
                <div className="p-5">
                  <h3 className="text-xl font-bold">{c.name.common}</h3>
                  <p>Population: {c.population}</p>
                  <p>Region: {c.region}</p>
                  <p>Capital: {c.capital}</p>
                </div>
              </div>
            ))}
      </div>
    </>
  );
};

export default Rest;

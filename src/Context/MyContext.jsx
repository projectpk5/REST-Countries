import React, { useState } from "react";
import MyWeatherApp from "./MyWeatherApp";

const MyContext = ({ children }) => {
  const [filter, setFilter] = useState([]);
  const [cityName, setCityName] = useState();
  const [inputCity, setInputCity] = useState();
  const [selectRegion, setSelectRegion] = useState("");
  const [countries, setCountries] = useState([]);
  const [error, setError] = useState(null);
  function getRegions() {
    return fetch(
      "https://restcountries.com/v3.1/all?fields=name,population,region,flag,capital"
    )
      .then((res) => res.json())
      .then((countries) => {
        const regions = countries.map((c) => c.region).filter(Boolean);
        return [...new Set(regions)];
      })
      .then((data) => setFilter(data));
  }
  async function getAllCountries() {
    try {
      const res = await fetch(
        "https://restcountries.com/v3.1/all?fields=name,population,region,flags,capital"
      );
      const data = await res.json();
      if (Array.isArray(data)) {
        setCountries(data);
      } else {
        throw new Error("API did not return an array");
      }
    } catch (err) {
      setError(err.message);
    }
  }
  return (
    <>
      <MyWeatherApp.Provider
        value={{
          getRegions,
          getAllCountries,
          filter,
          setFilter,
          cityName,
          setCityName,
          inputCity,
          setInputCity,
          selectRegion,
          setSelectRegion,
          countries,
          setCountries,
          error,
          setError,
        }}
      >
        {children}
      </MyWeatherApp.Provider>
    </>
  );
};

export default MyContext;

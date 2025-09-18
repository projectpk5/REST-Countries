import React, { useContext, useEffect } from "react";
import MyWeatherApp from "./Context/MyWeatherApp";
//name, population, capital, region, flag
const Input = () => {
  const {
    getRegions,
    filter,
    cityName,
    setCityName,
    selectRegion,
    setSelectRegion,
  } = useContext(MyWeatherApp);

  {
    useEffect(() => {
      getRegions();
    }, []);
  }
  const handleSelect = (e) => {
    e.preventDefault();
    setSelectRegion(e.target.value);
    console.log(e.target.value);
  };
  const handleInput = (e) => {
    e.preventDefault();
    setCityName(e.target.value);
    console.log(e.target.value);
  };
  return (
    <>
      <div className="navbar bg-base-100 shadow-sm">
        <div className="flex-1 ml-5">
          <a className="text-xl">Where in the World?</a>
        </div>
        <div className="flex-none">
          <button className="btn btn-square btn-ghost mr-4">
            <label className="swap swap-rotate">
              {/* this hidden checkbox controls the state */}
              <input
                type="checkbox"
                className="theme-controller"
                value="synthwave"
              />

              {/* sun icon */}
              <svg
                className="swap-off h-10 w-10 fill-current"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
              >
                <path d="M5.64,17l-.71.71a1,1,0,0,0,0,1.41,1,1,0,0,0,1.41,0l.71-.71A1,1,0,0,0,5.64,17ZM5,12a1,1,0,0,0-1-1H3a1,1,0,0,0,0,2H4A1,1,0,0,0,5,12Zm7-7a1,1,0,0,0,1-1V3a1,1,0,0,0-2,0V4A1,1,0,0,0,12,5ZM5.64,7.05a1,1,0,0,0,.7.29,1,1,0,0,0,.71-.29,1,1,0,0,0,0-1.41l-.71-.71A1,1,0,0,0,4.93,6.34Zm12,.29a1,1,0,0,0,.7-.29l.71-.71a1,1,0,1,0-1.41-1.41L17,5.64a1,1,0,0,0,0,1.41A1,1,0,0,0,17.66,7.34ZM21,11H20a1,1,0,0,0,0,2h1a1,1,0,0,0,0-2Zm-9,8a1,1,0,0,0-1,1v1a1,1,0,0,0,2,0V20A1,1,0,0,0,12,19ZM18.36,17A1,1,0,0,0,17,18.36l.71.71a1,1,0,0,0,1.41,0,1,1,0,0,0,0-1.41ZM12,6.5A5.5,5.5,0,1,0,17.5,12,5.51,5.51,0,0,0,12,6.5Zm0,9A3.5,3.5,0,1,1,15.5,12,3.5,3.5,0,0,1,12,15.5Z" />
              </svg>

              {/* moon icon */}
              <svg
                className="swap-on h-10 w-10 fill-current"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
              >
                <path d="M21.64,13a1,1,0,0,0-1.05-.14,8.05,8.05,0,0,1-3.37.73A8.15,8.15,0,0,1,9.08,5.49a8.59,8.59,0,0,1,.25-2A1,1,0,0,0,8,2.36,10.14,10.14,0,1,0,22,14.05,1,1,0,0,0,21.64,13Zm-9.5,6.69A8.14,8.14,0,0,1,7.08,5.22v.27A10.15,10.15,0,0,0,17.22,15.63a9.79,9.79,0,0,0,2.1-.22A8.11,8.11,0,0,1,12.14,19.73Z" />
              </svg>
            </label>
          </button>
        </div>
      </div>
      <div className="flex p-5 m-5 justify-between">
        <div>
          <input value={cityName} onChange={handleInput} />
        </div>
        <div>
          <select
            value={selectRegion}
            onChange={handleSelect}
            className="dropdown-content menu bg-base-100 rounded-box w-52 p-2 shadow-sm"
          >
            <option disabled selected>
              Filter By Region &#9660;
            </option>
            {filter.map((country) => (
              <option key={country}>{country}</option>
            ))}
          </select>
        </div>
      </div>
    </>
  );
};

export default Input;

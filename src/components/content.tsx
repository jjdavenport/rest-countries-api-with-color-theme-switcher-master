import { useEffect, useState } from "react";
import useTheme from "../hooks/theme-provider";

export const Wrapper = ({ children }) => {
  return (
    <>
      <div className="bg-veryLightGray font-custom dark:bg-veryDarkBlueDarkMode flex h-full min-h-screen flex-col">
        {children}
      </div>
    </>
  );
};

export const Detail = ({ data, onClick, onBorder }) => {
  useEffect(() => {
    console.log(data);
  }, []);

  return (
    <>
      <article className="flex flex-col gap-14 p-4 text-base md:p-0 lg:gap-16 dark:text-white">
        <button
          className="dark:bg-darkBlue flex w-fit items-center gap-2 rounded-md bg-white px-8 py-2 shadow-2xl"
          onClick={onClick}
        >
          <svg
            className="h-5 w-5 dark:fill-white"
            height="800px"
            width="800px"
            version="1.1"
            id="Layer_1"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 476.213 476.213"
          >
            <polygon
              points="476.213,223.107 57.427,223.107 151.82,128.713 130.607,107.5 0,238.106 130.607,368.714 151.82,347.5 
    57.427,253.107 476.213,253.107 "
            />
          </svg>
          Back
        </button>
        <div className="flex flex-col gap-10 lg:flex-row xl:gap-20">
          <img className="lg:w-1/2" src={data.flags.png} />
          <div className="flex flex-1 flex-col gap-4 lg:justify-center">
            <div className="flex flex-col gap-8">
              <span className="text-2xl font-extrabold lg:text-4xl">
                {data.name.common}
              </span>
              <div className="flex flex-col gap-8 whitespace-nowrap lg:flex-row lg:justify-between">
                <div className="flex flex-col gap-4">
                  <ul className="flex flex-col gap-2 font-light">
                    <li>
                      <span className="font-semibold">Native name: </span>
                      {Object.values(data.name.nativeName)[0]?.common}
                    </li>
                    <li>
                      <span className="font-semibold">Population: </span>
                      {data.population.toLocaleString(2)}
                    </li>
                    <li>
                      <span className="font-semibold">Region:</span>{" "}
                      {data.region}
                    </li>
                    <li>
                      <span className="font-semibold">Sub Region: </span>
                      {data.subregion}
                    </li>
                    <li>
                      <span className="font-semibold">Capital: </span>{" "}
                      {data.capital}
                    </li>
                  </ul>
                </div>
                <ul className="flex flex-col gap-2 font-light">
                  <li>
                    <span className="font-semibold">Top Level Domain: </span>{" "}
                    {data.tld}
                  </li>
                  <li>
                    <span className="font-semibold">Currencies: </span>{" "}
                    {Object.values(data.currencies)[0]?.name}
                  </li>
                  <li className="flex gap-1">
                    <span className="font-semibold">Languages:</span>
                    {Object.values(data.languages).map((language, index) => (
                      <span key={index}>
                        {language}
                        {index < Object.values(data.languages).length - 1
                          ? ", "
                          : ""}
                      </span>
                    ))}
                  </li>
                </ul>
              </div>
              {data.borders && data.borders.length > 0 ? (
                <>
                  <div className="flex flex-col gap-4 md:gap-2 xl:flex-row">
                    <span className="flex items-center text-lg font-semibold md:text-base">
                      Border Countries:
                    </span>
                    <ul className="flex flex-wrap gap-2">
                      {data.borders.map((border, index) => (
                        <li key={index}>
                          <button
                            onClick={onBorder}
                            className="dark:bg-darkBlue rounded-sm px-4 py-1 text-sm shadow-md"
                          >
                            {border}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                </>
              ) : null}
            </div>
          </div>
        </div>
      </article>
    </>
  );
};

export const Filter = ({ regions, onClick }) => {
  const [menu, setMenu] = useState(false);

  const toggle = () => setMenu(!menu);
  return (
    <section className="dark:bg-darkBlue relative w-fit rounded-md bg-white text-sm shadow-md">
      <button
        className="flex items-center gap-12 px-6 py-3 font-medium focus:outline-none md:px-4 md:py-4 dark:text-white"
        onClick={toggle}
      >
        Filter by Region
        <svg
          className={`h-2 w-2 ${
            menu ? "rotate-0" : "rotate-180"
          } transition-all duration-300 ease-in-out dark:fill-white`}
          fill="#000000"
          height="800px"
          width="800px"
          version="1.1"
          id="Layer_1"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 330 330"
        >
          <path
            id="XMLID_225_"
            d="M325.607,79.393c-5.857-5.857-15.355-5.858-21.213,0.001l-139.39,139.393L25.607,79.393
    c-5.857-5.857-15.355-5.858-21.213,0.001c-5.858,5.858-5.858,15.355,0,21.213l150.004,150c2.813,2.813,6.628,4.393,10.606,4.393
    s7.794-1.581,10.606-4.394l149.996-150C331.465,94.749,331.465,85.251,325.607,79.393z"
          />
        </svg>
      </button>
      {menu && (
        <div className="dark:bg-darkBlue absolute top-12 left-0 m-0 flex w-full flex-col rounded-md bg-white p-4 md:top-14">
          <ul className="flex flex-col gap-2 font-medium">
            {regions.map((i, index) => (
              <li key={index}>
                <button className="dark:text-white" onClick={() => onClick(i)}>
                  {i}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
};

export const Header = () => {
  const { darkMode, setDarkMode } = useTheme();

  return (
    <header className="dark:bg-darkBlue flex justify-between bg-white px-6 py-7 text-sm shadow-md md:px-10 md:py-6 lg:px-20">
      <h1 className="font-black md:text-2xl dark:text-white">
        Where in the world?
      </h1>
      <div className="flex items-center gap-2 md:gap-3">
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="flex items-center gap-2"
        >
          <svg
            className={`absolute h-4 w-4 fill-white transition-all ${
              darkMode ? "scale-100" : "scale-0"
            }`}
            fill="#000000"
            version="1.1"
            id="Capa_1"
            xmlns="http://www.w3.org/2000/svg"
            width="800px"
            height="800px"
            viewBox="0 0 292.299 292.299"
          >
            <g>
              <g>
                <path
                  d="M153.699,292.138C68.95,292.138,0,223.185,0,138.439C0,79.742,32.675,27.002,85.28,0.807
			c2.369-1.174,5.215-0.718,7.077,1.144c1.864,1.864,2.345,4.711,1.183,7.074C83.941,28.527,79.077,49.496,79.077,71.33
			c0,77.972,63.432,141.407,141.395,141.407c22.08,0,43.247-4.978,62.942-14.777c2.366-1.177,5.213-0.721,7.074,1.141
			c1.873,1.867,2.342,4.714,1.177,7.073C265.61,259.195,212.738,292.138,153.699,292.138z"
                />
              </g>
            </g>
          </svg>
          <svg
            className={`h-4 w-4 transition-all ${darkMode ? "scale-0" : "scale-100"}`}
            height="800px"
            width="800px"
            version="1.1"
            id="Capa_1"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 47.539 47.539"
          >
            <g>
              <g>
                <path
                  style={{ fill: "#010002" }}
                  d="M24.997,47.511C11.214,47.511,0,36.298,0,22.515C0,12.969,5.314,4.392,13.869,0.132
			c0.385-0.191,0.848-0.117,1.151,0.186s0.381,0.766,0.192,1.15C13.651,4.64,12.86,8.05,12.86,11.601
			c0,12.681,10.316,22.997,22.997,22.997c3.59,0,7.033-0.809,10.236-2.403c0.386-0.191,0.848-0.117,1.151,0.186
			c0.304,0.303,0.381,0.766,0.192,1.15C43.196,42.153,34.597,47.511,24.997,47.511z M12.248,3.372C5.862,7.608,2,14.709,2,22.515
			c0,12.68,10.316,22.996,22.997,22.996c7.854,0,14.981-3.898,19.207-10.343c-2.668,0.95-5.464,1.43-8.346,1.43
			c-13.783,0-24.997-11.214-24.997-24.997C10.861,8.761,11.327,6.005,12.248,3.372z"
                />
              </g>
            </g>
          </svg>
          <label className="font-bold md:text-base dark:text-white">
            Dark mode
          </label>
        </button>
      </div>
    </header>
  );
};

export const Input = () => {
  return (
    <>
      <section className="dark:bg-darkBlue flex items-center gap-4 rounded-md bg-white py-2 pl-6 text-sm shadow-md md:w-4/12">
        <svg
          className="h-8"
          enableBackground="new 0 0 50 50"
          viewBox="0 0 50 50"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            className="fill-darkGray dark:fill-white"
            d="m20.745 32.62c2.883 0 5.606-1.022 7.773-2.881l10.534 10.561c.195.196.452.294.708.294.255 0 .511-.097.706-.292.391-.39.392-1.023.002-1.414l-10.543-10.569c3.947-4.714 3.717-11.773-.705-16.205-2.264-2.27-5.274-3.52-8.476-3.52s-6.212 1.25-8.476 3.52c-4.671 4.683-4.671 12.304 0 16.987 2.265 2.269 5.275 3.519 8.477 3.519zm-7.06-19.094c1.886-1.891 4.393-2.932 7.06-2.932s5.174 1.041 7.06 2.932c3.895 3.905 3.895 10.258 0 14.163-1.886 1.891-4.393 2.932-7.06 2.932s-5.174-1.041-7.06-2.932c-3.894-3.905-3.894-10.258 0-14.163z"
            fill="#231f20"
          />
        </svg>
        <input
          className="default placeholder:text-darkGray dark:bg-darkBlue w-full cursor-pointer bg-white focus:cursor-auto focus:outline-none dark:text-white dark:placeholder:text-white"
          type="search"
          placeholder="Search for a country..."
        />
      </section>
    </>
  );
};

export const Summary = ({ data, onClick }) => {
  return (
    <li className="dark:bg-darkBlue w-10/12 overflow-hidden rounded-md bg-white text-sm shadow-md md:w-full dark:text-white">
      <button className="w-full" onClick={onClick}>
        <img
          className="h-40 w-full object-cover"
          src={data?.flags.png}
          alt={data?.name.common}
        />
        <div className="flex flex-col gap-4 px-6 pt-8 pb-12 text-left md:px-4 md:pt-6 md:pb-10">
          <span className="text-lg font-extrabold">{data?.name.common}</span>
          <ul className="flex flex-col gap-1">
            <li className="font-bold">
              Population:
              <span className="text-darkGrey pl-1 font-normal">
                {data?.population.toLocaleString(2)}
              </span>
            </li>
            <li className="font-bold">
              Region:
              <span className="text-darkGrey pl-1 font-normal">
                {data?.region}
              </span>
            </li>
            <li className="font-bold">
              Capital:
              <span className="text-darkGrey pl-1 font-normal">
                {data?.capital}
              </span>
            </li>
          </ul>
        </div>
      </button>
    </li>
  );
};

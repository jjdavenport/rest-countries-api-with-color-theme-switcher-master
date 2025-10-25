import { useState } from "react";
import {
  Input,
  Filter,
  Summary,
  Detail,
  Wrapper,
  Header,
} from "./components/content";
import useData from "./hooks/data-provider";

function App() {
  const { data, setData } = useData();
  const [detail, setDetail] = useState(null);
  const [regions, setRegions] = useState([
    "Africa",
    "America",
    "Asia",
    "Europe",
    "Oceania",
  ]);

  const render = (i) => setDetail(i);

  return (
    <>
      <Wrapper>
        <Header />
        <main className="flex flex-col gap-10 px-4 py-6 md:gap-14 md:px-10 md:py-14 lg:px-20 lg:py-16">
          {detail ? (
            <Detail onClick={() => setDetail(null)} data={detail} />
          ) : (
            <>
              <div className="flex flex-col justify-between gap-8 md:flex-row">
                <Input />
                <Filter regions={regions} />
              </div>
              <ul className="flex flex-col items-center gap-10 md:grid md:grid-cols-2 md:gap-12 lg:grid-cols-3 lg:grid-rows-2 lg:gap-14 xl:grid-cols-4 xl:gap-16">
                <Summary />
              </ul>
            </>
          )}
        </main>
      </Wrapper>
    </>
  );
}

export default App;

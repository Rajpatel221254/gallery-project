import React, { useEffect, useState } from "react";
import Photoscontainer from "../Componenets/Photoscontainer";
import Buttons from "../Componenets/Buttons";
import axios from "axios";

const App = () => {
  const [data, setData] = useState([]);
  const [page, setPage] = useState(1)

  async function getData() {
    const response = await axios.get(
      `https://picsum.photos/v2/list?page=${page}&limit=10`
    );
    setData(response.data);
  }

  useEffect(function () {
    getData();
  }, [page]);


  return (
    <div className="py-8 px-8 h-screen w-full bg-[#222] text-white">
      <Photoscontainer data={data} />
      <Buttons page={page} setPage={setPage}/>
      <h1></h1>
    </div>
  );
};

export default App;
App;

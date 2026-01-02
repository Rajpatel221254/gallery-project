import React from "react";
import "../Styles/photo.css";

const Photoscontainer = (props) => {

  return (
    <div className="flex gap-4 flex-wrap items-center justify-center h-[80%] w-full overflow-auto main">

{props.data.map(function(elem,idx){
            return <div key={idx} className="relative w-55 h-55 container overflow-hidden">
        <img
          className="w-full h-full rounded overflow-hidden object-cover"
          src={elem.download_url}
          alt=""
        />
        <h1 className="name text-white font-bold absolute -bottom-7 right-2 text-xl opacity-0">
          {elem.author}
        </h1>
        <div className="gradient name h-10 w-full bg-linear-to-t from-black from-0% via-[#22222287] via-70% to-transparent to-90% absolute left-0 -bottom-10 opacity-0"></div>
      </div>
        })}



      
    </div>
  );
};

export default Photoscontainer;



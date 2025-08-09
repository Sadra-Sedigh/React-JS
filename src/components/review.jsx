import React, { useState } from "react";
import "./index.css";
import Man from "../assets/manprofile.avif";
import Woman from "../assets/womanprofile.avif";

export const Review = () => {
  const [name, setName] = useState("John Doe");
  const [major, setMajor] = useState("Backend Developer");
  const [img, setImg] = useState(Man);

  function changeState() {
    if (name === "John Doe") {
      setName("Jane Doe");
      setMajor("Frontend Developer");
      setImg(Woman);
      setFade(true)
    } else {
      setName("John Doe");
      setMajor("Backend Developer");
      setImg(Man);
    }
  }

  return (
    <div className="flex flex-col justify-center items-center mt-[200px] w-full">
      <h3 className="font-Poppins dark:text-white font-semibold text-[2rem] mb-10">
        Employees
      </h3>
      <div className={` fade-out w-1/2 mb-10 py-5 shadow-2xl cursor-pointer dark:bg-slate-800 text-center hover:border-teal-700 hover:border-t-[5px] transition-all`}>
        <div className="flex flex-col justify-center items-center">
          <img
            
            key={img}
            className="w-[150px] h-[150px] rounded-[50%] fade-out"
            src={img}
            alt="Profile"
          />
        </div>
        <p className="pt-2 font-Poppins font-semibold">{name}</p>
        <p className="pb-3 font-Poppins text-sky-400" >{major}</p>
        <p className="px-4 text-slate-500 font-Script ">
          Lorem ipsum dolor sit, amet consectetur adipisicing elit. Numquam
          facere enim amet consectetur, facilis illo at eligendi perferendis,
          quod ab molestias repellendus qui, itaque magni. Lorem ipsum dolor
          sit, amet consectetur adipisicing elit. Numquam facere enim amet
          consectetur, facilis illo at eligendi perferendis, quod ab molestias
          repellendus qui, itaque magni. Lorem ipsum dolor sit, amet consectetur
          adipisicing elit. Numquam facere enim amet consectetur, facilis illo
          at eligendi perferendis, quod ab molestias repellendus qui, itaque
          magni.
        </p>
        <button className="text-sky-400 text-[2rem] m-3" onClick={changeState}>&lt;</button>
        <button className="text-sky-400 text-[2rem] m-3" onClick={changeState}>&gt;</button>
        <div>
          <button className="bg-sky-100 text-sky-400 px-3 py-1 ">About our Employees</button>
        </div>
      </div>
    </div>
  );
};

import React, { useEffect, useState } from "react";
import Header from "./Header";

export const Plans = () => {
  const [backgroundColor, setBackgroundColor] = useState("");
  const [secondary, setSecondary] = useState("");
  const [title, setTitle] = useState("Pro");
  const [price, setPrice] = useState("$349");
  const [btn, setbtncolor] = useState("#7c3aed");

  function changeContext() {
    if (title === "Pro") {
      setBackgroundColor("#4f46e5");
      setSecondary("#6366f1");
      setTitle("Intermediate");
      setPrice("$129");
      setbtncolor("#1e1b4b");
    } else if (title === "Intermediate") {
      setBackgroundColor("#2563eb");
      setSecondary("#3b82f6");
      setTitle("Team");
      setPrice("$423");
      setbtncolor("#172554");
    } else if (title === "Team") {
      if(document.documentElement.classList.contains("dark")){
        setBackgroundColor("#1e293b");
        setSecondary("#334155");
      }
      else {
        setBackgroundColor("#fff");
        setSecondary("#d6d3d1");
      }
      setTitle("Pro");
      setPrice("$349");
      setbtncolor("#7c3aed");
    }
    if (document.documentElement.classList.contains("dark") && title === "Team") {
      setBackgroundColor("#1e293b");
      setSecondary("#334155");
      setTitle("Pro");
      setPrice("$349");
      setbtncolor("#7c3aed");
    }
  }
  return (
    <div
      style={{ backgroundColor }}
      className=" dark:bg-slate-800 flex font-Poppins mt-[200px] m-20 border-2 rounded-md py-10 px-5 dark:border-none "
    >
      <div className="gap-8 flex flex-col p-5">
        <div>
          <h3 className="text-lg font-semibold text-black dark:text-white">
            Lifetime membership
          </h3>
        </div>
        <div>
          <p className="text-sm text-gray-400">
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Inventore
            soluta at dolorem. Aperiam explicabo, necessitatibus ratione
            consectetur nihil excepturi quam pariatur accusantium minus quos.
            Suscipit blanditiis soluta tempora sint enim.
          </p>
        </div>
        <div>
          <h4 style={{ color: btn }} className="text-[#7c3aed] font-semibold">
            What's Included
          </h4>
        </div>
        <div className="grid grid-cols-2">
          <p className="text-black dark:text-white gap-2 ">
            <i style={{ color: btn }} className="bx bx-check mr-2 "></i>
            Private forum access
          </p>
          <p className="text-black dark:text-white gap-2 ">
            <i style={{ color: btn }} className="bx bx-check mr-2"></i>
            Member Resources
          </p>
          <p className="text-black dark:text-white gap-2 ">
            <i style={{ color: btn }} className="bx bx-check mr-2"></i>
            Entry to annual conference
          </p>
          <p className="text-black dark:text-white gap-2 ">
            <i style={{ color: btn }} className="bx bx-check mr-2"></i>
            Official member t-shirt
          </p>
        </div>
      </div>
      <div
        className="flex flex-col gap-4 justify-center items-center text-center rounded-md bg-slate-300 dark:bg-slate-700"
        style={{ backgroundColor: secondary }}
      >
        <h3 className="font-semibold text-sm dark:text-white">{title}</h3>
        <h2 className="font-bold dark:text-white text-[3rem]">
          {price} <span className="text-[1rem]">USD</span>
        </h2>
        <button
          className="text-white px-4 py-2 rounded-md"
          style={{ backgroundColor: btn }}
          onClick={changeContext}
        >
          Change Plan
        </button>

        <p className="px-5 text-white text-xs ">
          invoices and receipts available for easy company reimbursement
        </p>
      </div>
    </div>
  );
};

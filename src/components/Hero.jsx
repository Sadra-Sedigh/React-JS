import React, { useState } from "react";
import Portrait from "../assets/portrait.jpg";
import Front from "../assets/Front.png";
import Back from "../assets/Back.png";
import Full from "../assets/Full.png";

export const Hero = () => {
  const [price, setPrice] = useState(false);
  const [innerText, setInnerText] = useState("Roadmaps");
  const [fade,setFade] = useState(false);

  function animate() {
    setFade((prev) => !prev);
  }

  function changeSection() {
    setPrice((value) => !value);
    setInnerText(innerText === "Roadmaps" ? "Info" : "Roadmaps");
  }
  return (
    <>
      {price ? (
        <div className={`${fade ? "fade-in" : "fade-out"}`}>
          <header className="flex items-center justify-center">
            <button
              onClickCapture={changeSection}
              onClick={animate}
              className="bg-transparent border-blue-500 border-2 text-blue-500 dark:text-slate-50 font-semibold px-[15px] py-[10px] rounded-md  "
            >
              Meet My {innerText} &gt;
            </button>
          </header>
          <section className="grid grid-cols-1 md:grid-cols-3 sm:grid-cols-2 mx-5 my-10">
            <article className="shadow-lg px-4 mr-5 dark:bg-slate-800">
              <div>
                <img className="aspect-auto" src={Front} />
              </div>
              <div>
                <h3 className=" font-Poppins text-[1rem] font-bold dark:text-white ">
                  Frontend Roadmap
                </h3>
                <p className="text-gray-500 font-Poppins text-sm">
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. Quia
                  aperiam magnam, quibusdam eum fugiat nemo mollitia veniam
                  sequi aliquam minus neque quas ipsa quos quod voluptates totam
                  soluta vitae omnis?
                </p>
              </div>
            </article>
            <article className="shadow-lg p-4 mr-5 dark:bg-slate-800">
              <div>
                <img className="aspect-auto" src={Back} />
              </div>
              <div>
                <h3 className=" font-Poppins text-[1rem] font-bold dark:text-white ">
                  Backend Roadmap
                </h3>
                <p className="text-gray-500 font-Poppins text-sm">
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. Quia
                  aperiam magnam, quibusdam eum fugiat nemo mollitia veniam
                  sequi aliquam minus neque quas ipsa quos quod voluptates totam
                  soluta vitae omnis?
                </p>
              </div>
            </article>
            <article className="shadow-lg p-4 mr-5 dark:bg-slate-800">
              <div className="flex justify-center items-center">
                <img className="w-80 h-[240px]" src={Full} />
              </div>
              <div>
                <h3 className=" font-Poppins text-[1rem] font-bold dark:text-white ">
                  Full-Stack Roadmap
                </h3>
                <p className="text-gray-500 font-Poppins text-sm">
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. Quia
                  aperiam magnam, quibusdam eum fugiat nemo mollitia veniam
                  sequi aliquam minus neque quas ipsa quos quod voluptates totam
                  soluta vitae omnis?
                </p>
              </div>
            </article>
          </section>
        </div>
      ) : (
        <section className={`flex justify-center fade-out`}>
          <article className="p-10">
            <img src={Portrait} className="rounded-lg w-[650px]" />
          </article>
          <article>
            <div className="flex flex-col p-10">
              <h2 className="font-Poppins text-[3rem] font-bold dark:text-white ">
                I'm Sadra Sedigh
              </h2>
              <h3 className="font-Script italic text-[2rem] dark:text-white">
                Full-Stack Web Developer
              </h3>
              <p className="text-gray-500 font-Poppins">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Voluptates quasi cumque minima, adipisci reprehenderit iusto
                magni mollitia accusamus dolorem blanditiis ducimus, laboriosam
                aut vero consectetur culpa quam rem reiciendis temporibus!
              </p>
            </div>
            <div className="p-10">
              <button
                onClick={animate}
                onClickCapture={changeSection}
                className="bg-blue-500 text-white font-semibold px-[15px] py-[10px] rounded-md hover:bg-blue-700 "
              >
                Meet My {innerText} &gt;
              </button>
            </div>
          </article>
        </section>
      )}
    </>
  );
};

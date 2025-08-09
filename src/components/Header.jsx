import { useEffect, useState } from "react";
import "./index.css";
import { faItalic } from "@fortawesome/free-solid-svg-icons";

export default function Header({showForm,buttonText }) {
  const [theme, setTheme] = useState("light");
  const [content, setContent] = useState("Dark Mode");


  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [theme]);
  const handleThemeSwitch = () => {
    setTheme(theme === "dark" ? "light" : "dark");
    setContent(content === "Dark Mode" ? "Light Mode" : "Dark Mode");
  };
  return (
    <>
      <header className="flex justify-between items-center m-5 shadow-2xl rounded-l-md rounded-bl-md rounded-r-sm rounded-br-sm p-4 font-Poppins dark:bg-slate-800  ">
        <nav className="px-3 text-sm font-semibold dark:text-white">
          <a className="mr-9" href="#">Home</a>
          <a className="mr-9" href="#">Pricing Plans</a>
          <a className="mr-9" href="#">Our Team</a>
          <a className="mr-9" href="#">Features</a>
          <a className="mr-9" href="#">About</a>
        </nav>
        <div className="px-3 py-2">
          <button
            id="btn"
            className="bg-slate-900 text-white p-2 rounded-md dark: dark:bg-slate-300 dark:text-black font-semibold "
            onClick={handleThemeSwitch}
          >
            {content}
          </button>
          <button
            id="btn"
            className="bg-slate-900 text-white p-2 rounded-md ml-10 dark: dark:bg-slate-300 dark:text-black font-semibold "
            onClick={showForm}
          >
           {buttonText}
          </button>
        </div>
      </header>
    </>
  );
}

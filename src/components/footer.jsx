import React from "react";

export const Footer = () => {
  return (
    <footer className="pt-5 font-Poppins mt-[250px] border-t-2 border-gray-300 dark:border-slate-800 dark:bg-slate-800 text-gray-600 dark:text-white flex flex-col justify-center items-center text-center gap-5">
      <div className="flex gap-5">
        <p>About</p>
        <p>Blogs</p>
        <p>Jobs</p>
        <p>Press</p>
        <p>Accessibility</p>
        <p>Partners</p>
      </div>
      <div className="flex gap-5 text-[1.5rem]">
        <i class="bx bxl-linkedin-square"></i>
        <i class="bx bxl-instagram"></i>
        <i class="bx bxl-youtube"></i>
        <i class="bx bxl-github"></i>
        <i class="bx bxl-facebook-square"></i>
      </div>
      <div>
        <p>
          <i class="bx bx-copyright"></i>
          2024 Your Company,inc All rights reserved
        </p>
      </div>
    </footer>
  );
};

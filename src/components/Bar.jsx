import React from "react";
import { styles } from "../styles";
import { Link } from "react-router-dom";


const Bar = () => {
  return (
    <>
      <nav
        className={`${styles.paddingX} w-full flex items-center py-7 fixed 
      top-0 z-20 bg-red sm:opacity-[0.97] xxs:h-[12vh]`}
      >
        <div className="w-full flex justify-between items-center max-w-7xl mx-auto">
          <Link
            to="/"
            className="flex items-center gap-2 font-bold underline"
            onClick={() => {
              setActive("");
              window.scrollTo(0, 0);
            }}
          >
            Go Home
          </Link>
          <Link
            to="/systemic-bilingual"
            className="flex items-center gap-2 font-bold underline"
            onClick={() => {
              setActive("");
              window.scrollTo(0, 0);
            }}
          >
            See Next Project
          </Link>
        </div>
      </nav>
    </>
  );
};

export default Bar;

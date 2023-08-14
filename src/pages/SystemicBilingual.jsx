import React from "react";
import { motion } from "framer-motion";
import { styles } from "../styles";
import { mockup, systemic, videos } from "../assets/index";

import systemicvideos from "../assets/projects/systemicvideos.mp4";
import { Link } from "react-router-dom";

const SystemicBilingual = () => {
  return (
    <body className="color-flashWhite">
         <nav
        className={`${styles.paddingX}font-futura w-full flex items-center py-7 fixed 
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
            to="/canva-online"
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
      <div className="mt-[6rem] relative z-0 ">
        <main className="grow bg-flashWhite">
          {/*  Page illustration */}
          <div
            className="relative max-w-6xl mx-auto h-0 pointer-events-none"
            aria-hidden="true"
          >
            <div className="max-w-5xl mx-auto px-4 sm:px-6 m-8">
              <div className="pt-16 pb-12 md:pt-10 md:pb-20">
                {/* Page header */}
                <div className="max-w-7xl mx-auto text-left pb-12 md:pb-20 md:max-w-10xl">
                  <div className="w-full text-left flex flex-col justify-between items-start max-sm:flex-col max-md:flex-col max-md:items-start">
                    <h1 className="text-flashWhite text-5xl font-bold font-futuraHeavy">
                      Systemic Bilingual
                    </h1>
                    <div className="max-w-xs pt-8"></div>
                    <img
                      src={systemic}
                      alt=""
                      className="h-[40rem] w-[1000px] my-8 rounded max-sm:h-[16rem] m-auto max-sm:my-4"
                    />
                    <div className="w-full text-left font-futura text-2xl max-sm:text-xl ">
                      <br></br>
                      <div className="flex ">
                        <p className="font-bold mr-4">Audience:</p>{" "}
                        <p>6th to 12th grade students.</p>
                      </div>
                      <div className="flex ">
                        <p className="font-bold mr-4">Responsibilities:</p>
                        <p>
                          Curriculum Design, Instructional Design, eLearning
                          Development, Content Revision.
                        </p>
                      </div>
                      <div className="flex ">
                        <p className="font-bold mr-4">
                          Authoring eLearning Softwares:{" "}
                        </p>
                        <p>Canva, Adobe Cloud, Issuu and H5P.</p>
                      </div>
                      <p className="mt-8  text-2xl">
                        Since 2021, I have been working as a Instructional
                        Designer and Content Reviewer for one of Brazil's most
                        recognized bilingual teaching franchises. The position
                        allowed me to be involved in all stages of the learning
                        process, including reviewing written material aligned
                        with the Official Brazilian Curriculum (BNCC) and
                        designing classroom and online activities in partnership
                        with Subject Matter Experts.
                      </p>
                      <br></br>

                    
                      <video className="" controls autoPlay>
                        <source src={systemicvideos} type="video/mp4" />
                      </video>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </body>
  );
};

export default SystemicBilingual;

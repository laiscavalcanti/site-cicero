import React from "react";
import { motion } from "framer-motion";
import { styles } from "../styles";
import { projectb } from "../assets/index";
import { Link } from "react-router-dom";

import video from "../assets/projects/video.mp4";

const CanvaOnline = () => {
  return (
    <body className="color-flashWhite">
         <nav
        className={`${styles.paddingX} font-futura w-full flex items-center py-7 fixed 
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
            to="/learning-experience-design"
            className="flex items-center gap-2 font-bold underline"
            onClick={() => {
              setActive("");
              window.scrollTo(0, 0);
            }}
          >
            See Previous Project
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
                      Canva Online Courses for “School2you”
                    </h1>
                    <img
                      src={projectb}
                      alt=""
                      className="h-[38rem] w-[1000px] my-8 rounded max-sm:h-[16rem] m-auto max-sm:my-4"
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
                    </div>
                    <div className="max-w-xs pt-8"></div>
                    <div className="w-full text-left font-futura text-2xl max-sm:text-xl ">
                      <p className="  mt-8  text-2xl">
                        Since 2021 I have been designing online courses as well
                        as revising content and designing visuals for an online
                        open education plataform “School2you” based in Argyle,
                        Texas.
                      </p>
                      <br></br>
                      <video className="" controls autoPlay>
                        <source src={video} type="video/mp4" />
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

export default CanvaOnline;

import React from "react";
import { styles } from "../styles";
import { Link } from "react-router-dom";

import video_agri from "../assets/projects/video_agri.mp4";
import cover_agri from "../assets/projects/cover_agri.jpg";

const Agritech = () => {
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
              window.scrollTo(0, 0);
            }}
          >
            Home
          </Link>
          <Link
            to="/bala-de-prata"
            className="flex items-center gap-2 font-bold underline"
            onClick={() => {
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
                      AI & Rural Insurance
                    </h1>
                    <img
                      src={cover_agri}
                      alt=""
                      className="h-[40rem] w-[1000px] my-8 rounded max-sm:h-[16rem] m-auto max-sm:my-4"
                    />

                    <div className="w-full text-left font-futura text-2xl max-sm:text-xl ">
                      <br></br>
                      <div className="flex ">
                        <p className="font-bold mr-4">Audience:</p>{" "}
                        <p>
                          New employees of agricultural insurers for Agritech in
                          Brazil
                        </p>
                      </div>
                      <div className="flex ">
                        <p className="font-bold mr-4">Responsibilities:</p>
                        <p>
                          Curriculum Design, Instructional Design, eLearning
                          Development.
                        </p>
                      </div>
                      <div className="flex ">
                        <p className="font-bold mr-4">
                          eLearning Authoring Tools:{" "}
                        </p>
                        <p>
                          Mural, Articulate Storyline, Text to Speech AI Tools,
                          HeyGen, Camtasia
                        </p>
                      </div>
                    </div>
                    <div className="max-w-xs pt-8"></div>
                    <div className="w-full text-left font-futura text-2xl max-sm:text-xl ">
                      <p className=" mt-8  text-2xl">
                        This video showcases my instructional design approach
                        for highly technical and specialized subjects — in this
                        case, the rural insurance sector. By using AI as a
                        creative partner to streamline complex processes, I
                        designed a learning experience that helps new hires
                        confidently apply AgriTech’s best practices while
                        supporting clients in accessing premiums from the
                        Ministry of Agriculture’s Rural Insurance Premium
                        Subsidy Program (PSR).
                      </p>
                      <br></br>
                      <video className="mt-12" controls autoPlay>
                        <source src={video_agri} type="video/mp4" />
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

export default Agritech;

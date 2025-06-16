import React from "react";
import { motion } from "framer-motion";
import { styles } from "../styles";
import { projectb } from "../assets/index";
import { Link } from "react-router-dom";

import comma from "../assets/projects/comma.mp4";

const Comma = () => {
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
                      "Hello, Comma!" - Grammar and Literature Freelance Lessons
                    </h1>
                   <video className="mt-12" controls autoPlay>
                        <source src={comma} type="video/mp4" />
                      </video>
                    <div className="w-full text-left font-futura text-2xl max-sm:text-xl ">
                      <br></br>
                      <div className="flex ">
                        <p className="font-bold mr-4">Audience:</p>{" "}
                        <p>High school students (ages 15 to 17)</p>
                      </div>
                      <div className="flex ">
                        <p className="font-bold mr-4">Responsibilities:</p>
                        <p>
                          Curriculum Design, eLearning Design, Graphic Design
                        </p>
                      </div>
                      <div className="flex ">
                        <p className="font-bold mr-4">
                          eLearning Authoring Tools:{" "}
                        </p>
                        <p>Canva, Blackboard</p>
                      </div>
                    </div>
                    <div className="max-w-xs pt-8"></div>
                    <div className="w-full text-left font-futura text-2xl max-sm:text-xl ">
                      <p className=" mt-8  text-2xl">
                        Throughout my career as a Learning Manager, Trainer, and
                        Instructional Designer, I have periodically worked as a
                        freelancer for different schools in Brazil.
                      </p>
                      <p className="  mt-4  text-2xl">
                        These opportunities expanded after the 2020 pandemic,
                        when schools were forced to rethink the traditional
                        model of synchronous, on site learning and shift toward
                        hybrid models. .
                      </p>
                      <p className="  mt-4  text-2xl">
                        As someone passionate about teaching grammar and
                        literature, I naturally gravitated around those
                        subjects, focusing on high school students preparing for
                        the ENEM (National High School Exam). “Olá, vírgula” or
                        “Hello Comma” is one such example — a module excerpt
                        made available on an LMS platform used by a network of
                        primary and secondary schools in the Federal District of
                        Brasília.{" "}
                      </p>
                      <p className="  mt-4  text-2xl">
                        In addition to the video lessons, each module includes a
                        downloadable PDF booklet covering the topic.
                      </p>
                      <br></br>
                    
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

export default Comma;

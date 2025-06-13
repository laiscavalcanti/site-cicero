import React from "react";
import { motion } from "framer-motion";
import { styles } from "../styles";

import { bala01, bala02 } from "../assets/index";
import { Link, Routes, Route, Router } from "react-router-dom";

const BaladePrata = () => {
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
            to="/minotaur"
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
                      "Bala de Prata" - A Novel about Schooling.
                    </h1>
                    <img
                      src={bala01}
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
                        In 2022, I committed myself to writing something about
                        education. After several years working as an
                        Instructional Designer — and nearly a decade as a
                        manager, teacher, or trainer in various educational
                        settings — I had gathered a collection of insights.
                        These, combined with a range of technical and fictional
                        readings, helped me shape a concise vision of my own
                        educational journey — here understood in its broadest
                        sense: the shaping of one’s personality and character
                        into adulthood.
                      </p>
                    </div>
                    <div className="w-full text-left font-futura text-2xl max-sm:text-xl ">
                      <p className="  mt-8  text-2xl">
                        I could have written a technical book, as many educators
                        do, but I chose instead to write a novel — something
                        accessible not only to students but also to teachers,
                        school staff, parents, and families who sometimes
                        support and sometimes challenge the principles of formal
                        education.
                      </p>
                    </div>
                    <div className="w-full text-left font-futura text-2xl max-sm:text-xl ">
                      <p className="  mt-8  text-2xl">
                        The result was my first novel, published in 2025, titled
                        Bala de Prata or Silver Bullet. Beyond telling the story
                        of the place and time where my education unfolded — a
                        period of what we currently call ninth grade class in
                        the Brazilian schooling system — the novel is
                        fundamentally about the challenges faced by a preteen
                        learning to navigate growing responsibilities, both as a
                        student and as a young person in development.
                      </p>
                      <br></br>
                    </div>
                  </div>
                  <div className="w-full text-left font-futura text-2xl max-sm:text-xl ">
                    <p className=" mt-8 font-bold text-3xl">
                      Some of the novel’s underlying learning themes include:
                    </p>
                    <br></br>
                  </div>
                  <div className="w-full text-left font-futura text-2xl max-sm:text-xl ">
                    <p className="font-black ml-8 mt-4"> The challenges of personalized learning </p>
                       <p className=" ml-8 mt-2"> Brazilian public schools aim to provide universal education, which often results in major challenges for school administrators: overcrowded classrooms, communication barriers with a diverse student body, and competing interests. </p>  
                    <br></br>
                  </div>
                     <div className="w-full text-left font-futura text-2xl max-sm:text-xl ">
                    <p className="font-black ml-8 mt-4"> The tension between teachers’ lesson plans and the demands of the Ministry of Education (BNCC) </p>
                       <p className=" ml-8 mt-2"> Due to often poorly formed human and limited material resources, the extensive curriculum often cannot be fully covered forcing teachers to negotiate and make difficult decisions about what can realistically be taught within the school year.</p>  
                    <br></br>
                  </div>
                   <div className="w-full text-left font-futura text-2xl max-sm:text-xl ">
                    <p className="font-black ml-8 mt-4"> The struggle to involve families and communities in students’ education </p>
                       <p className=" ml-8 mt-2">Bureaucratic regulation of classroom content, along with a general lack of engagement from families, contributes to a disconnection of pedagogical purposes for children. The novel explores how to bridge the gap between schools and the closed doors of Brazilian homes affect learning and children’s personalities. </p>  
                    <br></br>
                  </div>
                     <img
                      src={bala02}
                      alt=""
                      className="h-[38rem] w-[1000px] rounded max-sm:h-[16rem] m-auto "
                    />
                </div>
                  <div className="w-full text-left font-futura text-2xl max-sm:text-xl ">
                      <p className="  text-2xl">
                    The novel was well received by the public, selling around 300 copies within the first two months of its release. Its first edition is due to be sold out by the end of the year. 
                      </p>
                      <br></br>
                    </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </body>
  );
};
export default BaladePrata;

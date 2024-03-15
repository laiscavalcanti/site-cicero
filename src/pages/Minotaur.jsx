import React from "react";
import { motion } from "framer-motion";
import { styles } from "../styles";
import {
  mino1,
  mino2,
  mino3,
  mino4,
  mino5,
  mino6,
  mino7,
} from "../assets/index";

import { Link } from "react-router-dom";

const Minotaur = () => {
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
            to="/learning-experience-design"
            className="flex items-center gap-2 font-bold underline"
            onClick={() => {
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
                      The Quest of the Minotaur - An Interactive Mythological
                      Adventure
                    </h1>
                    <div className="max-w-xs pt-8"></div>
                    <img
                      src={mino1}
                      alt=""
                      className="h-[36rem] w-[1000px] my-8 rounded max-sm:h-[16rem] m-auto max-sm:my-4"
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
                          Storyboarding, Visual Design, eLearning Development.
                        </p>
                      </div>
                      <div className="flex ">
                        <p className="font-bold mr-4">
                          Authoring eLearning Softwares:{" "}
                        </p>
                        <p>Articulate Storyline, Figma.</p>
                      </div>
                      <p className="mt-8  text-2xl">
                        "The Quest of the Minotaur" is a personal project
                        inspired by my experience creating learning content for
                        students from 6th to 12th grade. Although schools often
                        overlook the topic, I noticed that young people are
                        enthusiastic about Greek mythology themes and stories.
                        The aim of this project is to narrate one of Greece's
                        most famous myths – the myth of the Minotaur of Crete –
                        in an interactive and entertaining way.
                      </p>
                      <h4 className="font-futura  text-4xl text-left pt-8 font-futuraHeavy">
                        Storyboarding
                      </h4>
                      <div className="w-full font-futura text-2xl max-sm:text-2xl ">
                        <p className="  mt-8  text-2xl">
                          Once the goal was defined, as well as the script of
                          evaluative questions, the next step was the creation
                          of the Storyboard through Figma. In this experience,
                          the user starts from a historical contextualization
                          until reaching the main screen: a maze, where Theseus,
                          our hero, must navigate through the labyrinth and
                          correctly answer four questions to obtain the items
                          necessary to defeat the Cretan monster.
                        </p>
                      </div>
                      <img
                        src={mino2}
                        alt=""
                        className="h-[38rem] w-[1000px] my-8 rounded max-sm:h-[16rem] m-auto max-sm:my-4"
                      />
                      <br></br>
                      <h4 className="font-futura  text-4xl text-left pt-8 font-futuraHeavy">
                        Style Guide
                      </h4>
                      <div className="w-full font-futura text-2xl max-sm:text-2xl ">
                        <p className="  mt-8  text-2xl">
                          Creating a Style Guide is important as it helps us
                          save time during design. This is the moment when we
                          can research color palettes, fonts, and anticipate the
                          design of character states.
                        </p>
                      </div>
                      <img
                        src={mino4}
                        alt=""
                        className="h-[30rem] w-[1000px] my-8 rounded max-sm:h-[16rem] m-auto max-sm:my-4"
                      />
                      <br></br>
                      <h4 className="font-futura  text-4xl text-left pt-8 font-futuraHeavy">
                        Design
                      </h4>
                      <div className="w-full font-futura text-2xl max-sm:text-2xl ">
                        <p className="  mt-8  text-2xl">
                          In projects with complex designs like this, it's
                          always useful to create the screens directly in Figma
                          with as much precision as possible. Not only is
                          editing and handling images in this software much
                          easier, but this practice also saves a lot of time and
                          makes the course construction much more
                          straightforward in Articulate Storyline. Below are
                          some of the screens. The first image refers to the
                          initial screen, contexts, and the main screen: the
                          maze.
                        </p>
                      </div>
                      <img
                        src={mino5}
                        alt=""
                        className="h-[36rem] w-[1000px] my-8 rounded max-sm:h-[16rem] m-auto max-sm:my-4"
                      />
                      <div className="w-full font-futura text-2xl max-sm:text-2xl ">
                        <p className="  mt-8  text-2xl">
                          For the Knowledge Checks, I explore some of the main
                          formats allowed by Storyline: Multiple Choice, Drag
                          and Drop, Data Entry, and Hotspots.
                        </p>
                      </div>
                      <img
                        src={mino6}
                        alt=""
                        className="h-[36rem] w-[1000px] my-8 rounded max-sm:h-[16rem] m-auto max-sm:my-4"
                      />
                      <div className="w-full font-futura text-2xl max-sm:text-2xl ">
                        <p className="  mt-8  text-2xl">
                          Finally, below we have some feedback screens. These
                          change according to each question, describing the
                          correct answer in case of negative feedback. The last
                          screen refers to the final scene, after the user has
                          achieved the goal.
                        </p>
                        <img
                          src={mino7}
                          alt=""
                          className="h-[36rem] w-[1000px] my-8 rounded max-sm:h-[16rem] m-auto max-sm:my-4"
                        />
                      </div>
                      <br></br>
                      <h4 className="font-futura  text-4xl text-left pt-8 font-futuraHeavy">
                        Articulate Storyline
                      </h4>
                      <div className="w-full font-futura text-2xl max-sm:text-2xl ">
                        <p className="  mt-8  text-2xl">
                          After finishing the Storyboard design, we move on to
                          the insertion and creation of interactivity in
                          Articulate Storyline. For the audio tracks, I used
                          sound effects and free tracks available on the
                          internet, and for the characters' lines, I used an
                          online Text-to-Speech audio production program. I have
                          also added some triggers according to the rules of the
                          game, for instance, everytime Theseus touches the
                          labyrinth walls he gets a shock and goes back to the
                          starting line.
                        </p>
                      </div>
                      <img
                        src={mino4}
                        alt=""
                        className="h-[30rem] w-[1000px] my-8 rounded max-sm:h-[16rem] m-auto max-sm:my-4"
                      />
                      <div className="w-full font-futura text-2xl max-sm:text-2xl ">
                        <p className="  mt-8  text-2xl">
                          Furthermore, instead of creating the questionnaires
                          within the available templates in the program, I chose
                          to layer them, which would align with the overall
                          usability and aesthetics of the experience.
                        </p>
                      </div>
                     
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

export default Minotaur;

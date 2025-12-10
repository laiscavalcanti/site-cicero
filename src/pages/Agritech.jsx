import { motion } from "framer-motion";
import { styles } from "../styles";
import { Link } from "react-router-dom";
import cover_agri from "../assets/projects/cover_agri.jpg";
import "react-vertical-timeline-component/style.min.css";
import agro01 from "../assets/projects/agro01.png";
import agro02 from "../assets/projects/agro02.png";
import agri03 from "../assets/projects/agri03.png";

const Agritech = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, delay: 1 }}
      transition={{
        ease: "easeInOut",
        duration: 0.6,
        delay: 0.15,
      }}
      className=" mx-auto  sm:mt-10"
    >
      <div className="color-flashWhite">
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
              to="/microlearning"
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
            <div className="relative max-w-6xl mx-auto h-0 " aria-hidden="true">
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
                            New employees of agricultural insurers for Agritech
                            in Brazil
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
                            Mural, Articulate Storyline, Text to Speech AI
                            Tools, HeyGen, Camtasia
                          </p>
                        </div>
                        <div className="flex">
                          <p className="">
                            <strong>Instructional Strategies: </strong>ADDIE, Bloom’s Taxonomy, Storytelling,
                            Scenario-based learning, Micro-assessment,
                            Reflection prompt.
                          </p>
                          <p>
                            
                          </p>
                        </div>
                      </div>
                      <div className="max-w-xs pt-8"></div>
                      <div className="w-full text-left font-futura text-2xl max-sm:text-xl ">
                        <p className=" mt-8  text-2xl">
                          By using AI as a creative partner to streamline
                          complex processes, I designed a learning experience
                          that helps new hires apply AgriTech’s best practices
                          while supporting clients in accessing premiums from
                          the Ministry of Agriculture’s Rural Insurance Premium
                          Subsidy Program (PSR).
                        </p>
                        <br></br>
                        <h3 className=" text-4xl text-left pt-8 font-futuraHeavy">
                          Needs Analysis
                        </h3>
                        <p className=" mt-8  text-2xl">
                          It is very important for the Instructional Designer to
                          do their homework before talking to a Subject Matter
                          Expert. This means conducting thorough research, not
                          only using the material provided by Agritech but also
                          consulting official documents from the Ministry of
                          Agriculture, which allowed me to validate the process
                          flow for granting subsidies to Agritech clients’
                          insurance policies.
                        </p>
                        <div className="pt-4">
                          <img
                            src={agro01}
                            alt=""
                            className="h-[32rem] w-[1000px] my-4 rounded max-sm:h-[16rem] m-auto max-sm:my-4"
                          />
                        </div>
                        <p className=" mt-8  text-2xl">
                          From there, it became much easier to define the main
                          learning objective:{" "}
                          <strong>
                            {" "}
                            Enable new hires to apply AgriTech’s best practices
                            to assist farmers in accessing premiums under the
                            Ministry of Agriculture’s Rural Insurance Premium
                            Subsidy Program (PSR).{" "}
                          </strong>
                        </p>
                        <p className=" mt-8  text-2xl">
                          Based on this premise, it was possible to map out the
                          specific objectives, as well as the curriculum — that
                          is, the tools and methods used, the assessment method,
                          the minimum passing grade, and a reflection point, as
                          shown in the table below:
                        </p>
                        <div className="pt-4">
                          <img
                            src={agri03}
                            alt=""
                            className="h-[32rem] w-[1000px] my-4 rounded max-sm:h-[16rem] m-auto max-sm:my-4"
                          />
                        </div>
                        <br></br>
                        <h3 className=" text-4xl text-left pt-8 font-futuraHeavy">
                          Storyboard - From Paper to Figma
                        </h3>
                        <p className=" mt-8  text-2xl">
                          Once the script was finished, it was time to build the
                          storyboard. Whenever possible, I start by sketching it
                          on paper before creating a high-fidelity prototype in
                          Figma.
                        </p>
                        <div className="pt-4">
                          <img
                            src={agro02}
                            alt=""
                            className="h-[38rem] w-[1000px] my-4 rounded max-sm:h-[16rem] m-auto max-sm:my-4"
                          />
                        </div>
                        <h3 className=" text-4xl text-left pt-8 font-futuraHeavy">
                          Design, Implementation, and Feedback
                        </h3>
                        <p className=" mt-8  text-2xl">
                          Although the entire experience was hosted on
                          Articulate Storyline, several tools were required:
                          primarily Keygen for producing videos with artificial
                          intelligence, text-to-speech tools, and Camtasia for
                          image editing.
                        </p>
                        <p className=" mt-8  text-2xl">
                          The result was a 40-minute training composed of six
                          modules, delivered to a group of 165 new hires,
                          receiving an overall experience feedback score of
                          4.95.
                        </p>
                        <p className=" mt-8 text-2xl">
                          A sample of the experience can be viewed at the
                          following 👉
                          <a
                            className="hover:text-red max-sm:mb-4 underline gap-2"
                            target="_blank"
                            e
                            rel="noopener noreferrer"
                            href="https://youtu.be/Jk7QjmKWAxE"
                          >
                            YouTube Link
                          </a>
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
    </motion.div>
  );
};

export default Agritech;

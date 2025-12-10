import { motion } from "framer-motion";
import { styles } from "../styles";
import { Link } from "react-router-dom";
import micro01 from "../assets/projects/micro01.png";
import micro02 from "../assets/projects/micro02.png";
import micro03 from "../assets/projects/micro03.gif";
import micro04 from "../assets/projects/micro04.png";

const Microlearning = () => {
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
              to="/automobile"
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
                        Microlearning
                      </h1>
                      <div className="pt-4">
                        <img
                          src={micro03}
                          alt=""
                          className="h-[32rem] w-[1000px] my-4 rounded max-sm:h-[16rem] m-auto max-sm:my-4"
                        />
                      </div>
                      <div className="w-full text-left font-futura text-2xl max-sm:text-xl ">
                        <br></br>
                        <div className="flex ">
                          <p className="font-bold mr-4">Audience:</p>{" "}
                          <p>Employees of Farmers Insurance</p>
                        </div>
                        <div className="flex ">
                          <p className="font-bold mr-4">
                            eLearning Authoring Tools:{" "}
                          </p>
                          <p>
                            Figma, Text to Speech AI Tools, Animaker, Camtasia
                          </p>
                        </div>
                        <div className="flex">
                          <p className="">
                            <strong>Instructional Strategies: </strong>ABC,
                            Bloom’s Taxonomy, ADDIE, Storytelling,
                            Scenario-based learning, Micro-assessment.
                          </p>
                          <p></p>
                        </div>
                      </div>
                      <div className="max-w-xs pt-8"></div>
                      <div className="w-full text-left font-futura text-2xl max-sm:text-xl ">
                        <h3 className=" text-4xl text-left pt-8 font-futuraHeavy">
                          Challenge
                        </h3>
                        <p className=" mt-8  text-2xl">
                          Farmers Insurance asked me to design a microlearning
                          asset that helps Farmers Insurance employees take one
                          concrete action demonstrating cross-functional
                          thinking.
                        </p>
                        <br></br>
                        <h3 className=" text-4xl text-left pt-8 font-futuraHeavy">
                          Solution
                        </h3>
                        <p className=" mt-8  text-2xl">
                          I created a three-minute animated video titled “How’s
                          Your ‘T’?”—produced in Animaker and voiced with an AI
                          Text-to-Speech tool inspired by Farmers’ Professor
                          Burke, a fictional character featured on Farmer’s ads.
                        </p>
                        <p className=" mt-8  text-2xl">
                          The video introduces the “T-diagram” concept, inviting
                          learners to identify both their depth of expertise
                          (vertical line) and breadth of cross-functional skills
                          (horizontal line), as outlined in the following table
                        </p>
                        <div className="pt-4">
                          <img
                            src={micro02}
                            alt=""
                            className="h-[16rem] w-[1000px] my-4 rounded max-sm:h-[16rem] m-auto max-sm:my-4"
                          />
                        </div>
                        <br></br>
                        <h3 className=" text-4xl text-left pt-8 font-futuraHeavy">
                          Strategy
                        </h3>
                        <p className=" mt-8  text-2xl">
                          To ensure high engagement, I launched the video
                          through Microsoft Teams rather than the LMS or email.
                          Research supports this strategy: according to Slack’s
                          State of Work Report (2023) and Microsoft’s internal
                          analytics, employees are 3–5 times more likely to
                          engage with content shared through workplace
                          communication apps than via email or LMS
                          announcements. Additionally, emails carry a phishing
                          risk—one of the top security concerns in corporate
                          learning distribution (Proofpoint, 2024).
                        </p>
                        <p className=" mt-8  text-2xl">
                          The video premiered in a new Teams channel called
                          “Drops of Learning”, designed as a microlearning hub
                          that leverages emojis, reactions, and feedback threads
                          to foster continuous engagement. The post also
                          included a downloadable T-diagram PDF for employees to
                          personalize their own cross-functional skill maps,
                          linking directly to Farmers’ LMS for extended
                          learning.
                        </p>

                        <div className="pt-4">
                          <img
                            src={micro04}
                            alt=""
                            className="h-[28rem] w-[1000px] my-4 rounded max-sm:h-[16rem] m-auto max-sm:my-4"
                          />
                        </div>
                        <br></br>
                        <h3 className=" text-4xl text-left pt-8 font-futuraHeavy">
                          Impact
                        </h3>
                        <p className=" mt-8  text-2xl">
                          The campaign was well received by Farmers employees
                          according to the following metrics:
                        </p>
                        <div>
                          <ul className=" list-disc ml-[3rem] mt-4">
                            <li>
                              87% engagement rate, 3× higher than LMS
                              announcements.
                            </li>
                            <li>94% completion rate for the 3-minute video.</li>
                            <li>240 employees downloaded the T-diagram.</li>
                            <li>
                              Effectively communicate their design solutions.
                            </li>
                            <li>4.8/5 satisfaction score from LMS viewers</li>
                          </ul>
                        </div>
                        <p className=" mt-8  text-2xl">
                          A fast, practical, and adaptable microlearning
                          experience that models the very principle it
                          teaches—thinking and acting across functions.
                        </p>
                        <p className=" mt-8 text-2xl">
                          The video can be viewed at the following 👉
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

export default Microlearning;

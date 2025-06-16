import React from "react";
import { motion } from "framer-motion";
import { styles } from "../styles";
import {
  mockup,
  meet,
  persona,
  sum,
  chart,
  img1,
  img4,
  img3,
  img2,
  img5,
  img6,
  gifford,
} from "../assets/index";
import { Link } from "react-router-dom";

const Automobile = () => {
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
            to="/comma"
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
                    <h1 className="text-flashWhite text-5xl  font-futuraHeavy">
                      How to Prevent Call Escalations? – Onboarding for Call
                      Center Agents at a Multinational Automotive Company
                    </h1>
                    <div className=" pt-8">
                      <img
                        src={gifford}
                        alt=""
                        className="h-[38rem] w-[1000px] my-8 rounded max-sm:h-[16rem] m-auto max-sm:my-4"
                      />
                    </div>
                    <div className="w-full text-left font-futura text-2xl max-sm:text-xl ">
                      <br></br>
                      <div className="flex ">
                        <p className="font-bold mr-4">Audience:</p>{" "}
                        <p>
                          Around 90 new hires for the CX Team over the course of
                          one year.
                        </p>
                      </div>
                      <div className="flex ">
                        <p className="font-bold mr-4">Responsibilities:</p>
                        <p>
                          Curriculum Design, Onsite Training, eLearning Design,
                          Graphic Design
                        </p>
                      </div>
                      <div className="flex ">
                        <p className="font-bold mr-4">
                          eLearning Authoring Tools:{" "}
                        </p>
                        <p>PowerPoint, Audacity.</p>
                      </div>
                    </div>
                    <div className="w-full text-left font-futura text-2xl max-sm:text-2xl ">
                      <p className="  mt-8  text-2xl">
                        In one of the most rewarding experiences of my career, I
                        had the opportunity to work as an Instructional Designer
                        and Trainer for a company providing services to a major
                        multinational automotive corporation operating in five
                        Latin American countries.
                      </p>
                      <p className="  mt-8  text-2xl">
                        By applying best practices from the ADDIE model, I
                        worked closely with subject matter experts to identify
                        one of the most pressing issues faced by the automaker
                        in Latin America: the need to prevent the escalation of
                        issues that could be resolved without legal
                        intervention. From there, we defined learning objectives
                        that directly addressed this need.
                      </p>
                      <p className="  mt-8  text-2xl">
                        The following script was transformed into a business
                        week-long training program in which combined various
                        blended learning tools: progressive role-playing,group
                        discussions, formative and summative evaluation, debrief
                        activities, and a supplemental resource designed to
                        guide new hires throughout that segment of their
                        onboarding.
                      </p>
                      <br></br>
                      <h4 className=" text-5xl text-left pt-8 font-futuraHeavy">
                        The Script
                      </h4>
                      <div>
                        <h3 className=" text-4xl text-left pt-8 font-futuraHeavy">
                          Day 1 – Learning to Listen (1h)
                        </h3>
                        <br></br>
                        <div className="">
                          <p className=" mr-4 mt-4 font-futuraHeavy">
                            Introduction (5 min)
                          </p>
                          <p className=" mr-4 mt-4 font-futuraHeavy">
                            Objectives (5 min)
                          </p>
                        </div>
                        <div className="">
                          <p className=" mr-4 mt-4 font-futuraHeavy">
                            Icebreaker (15 min):
                          </p>
                          <p>
                            Sharing personal stories of legal escalations or
                            poor customer service experiences
                          </p>
                        </div>

                        <div className="">
                          <p className=" mr-4 mt-4 font-futuraHeavy">
                            Group Activity – Learning to Listen (25 min)
                          </p>
                          <p>
                            In this activity, students listened to an edited
                            call recording where a customer questions the denial
                            of a goodwill repair, believing the vehicle is still
                            under warranty. The customer insists on being a
                            long-time client and complains about the three-week
                            delay in getting a response. In the end, he asks to
                            speak with a manager and threatens to sue. Using a
                            supplemental handout, students identified the core
                            issue, recognized the customer’s emotions, and
                            reflected on the appropriate emotional stance to
                            handle the situation.
                          </p>
                        </div>
                        <div className="">
                          <p className=" mr-4 mt-4 font-futuraHeavy">
                            Debrief (5 min):
                          </p>
                          <p>Short and long term action to develop empathy.</p>
                        </div>
                        <div className="">
                          <p className=" mr-4 mt-4 font-futuraHeavy">
                            Next Steps (5 min)
                          </p>
                        </div>
                      </div>
                      <br></br>
                      <div>
                        <h3 className=" text-4xl text-left pt-8 font-futuraHeavy">
                          Day 2 – Learning to Acknowledge the Customer’s Pain
                          (1h)
                        </h3>
                        <br></br>
                        <div className="">
                          <p className=" mr-4 mt-4 font-futuraHeavy">
                            Introduction (5 min)
                          </p>
                          <p className=" mr-4 mt-4 font-futuraHeavy">
                            Objectives (5 min)
                          </p>
                        </div>
                        <div className="">
                          <p className=" mr-4 mt-4 font-futuraHeavy">
                            Icebreaker (15 min):
                          </p>
                          <p>Recapping the previous day’s activity</p>
                        </div>
                      </div>
                      <div className="">
                        <p className=" mr-4 mt-4 font-futuraHeavy">
                          Acknowledge Activity (35 min)
                        </p>
                        <p>
                          Using a second call recording, new hires will
                          progressively build a service script to prevent legal
                          escalations. With the help of a supplemental resource,
                          they will select or create their own version of a
                          problem-recognition script, including:
                        </p>
                        <ol className="mt-4 ml-4">
                          <li className="ml-8">
                            1.A phrase to replace “I’m sorry” or “Forgive me”;{" "}
                          </li>
                          <li className="ml-8">
                            2.One or two sentences to acknowledge the customer's
                            frustration;{" "}
                          </li>
                          <li className="ml-8">
                            3.Phrases for when the customer asks for a manager
                            or threatens legal action;{" "}
                          </li>
                          <li className="ml-8">
                            4.A clear, paraphrased statement of the issue.
                          </li>
                        </ol>
                        <br></br>
                        <p>
                          The selected audio involves a customer whose vehicle
                          had a factory defect that was repaired by the Company.
                          In the fourth year, the car broke down again due to
                          the same issue. After 40 days of immobilization, the
                          Company denied a goodwill repair, claiming some
                          scheduled services were missed. The customer requests
                          a re-evaluation, claiming it is a case of a “hidden
                          defect” (“the car shakes like a Chihuahua”) and
                          demands documents such as a report and work order,
                          which were not sent by the dealership. However, the
                          agent cannot provide these documents and instead
                          instructs the customer to request them from the
                          dealership.
                        </p>
                      </div>
                      <div className="">
                        <p className=" mr-4 mt-4 font-futuraHeavy">
                          Debrief (5 min):
                        </p>
                        <p>
                          Short and long term action to develop communication
                          skills.
                        </p>
                      </div>
                      <div className="">
                        <p className=" mr-4 mt-4 font-futuraHeavy">
                          Next Steps (5 min)
                        </p>
                      </div>
                      <br></br>
                      <div>
                        <h3 className=" text-4xl text-left pt-8 font-futuraHeavy">
                          Day 3 – Learning to Act (1h)
                        </h3>
                        <br></br>
                        <div className="">
                          <p className=" mr-4 mt-4 font-futuraHeavy">
                            Introduction (5 min)
                          </p>
                          <p className=" mr-4 mt-4 font-futuraHeavy">
                            Objectives (5 min)
                          </p>
                        </div>
                        <div className="">
                          <p className=" mr-4 mt-4 font-futuraHeavy">
                            Icebreaker (15 min):
                          </p>
                          <p>Recapping the previous day’s activity</p>
                        </div>

                        <div className="">
                          <p className=" mr-4 mt-4 font-futuraHeavy">
                            Group Activity (30 min)
                          </p>
                          <p>
                            Building on the previous audio, students learned how
                            to steer a call toward a proper closure. They will
                            practice using clear, close-ended questions and
                            brainstorm possible solutions for seemingly
                            unsolvable cases, including how to potentially
                            exceed customer expectations.
                          </p>
                        </div>
                        <div className="">
                          <p className=" mr-4 mt-4 font-futuraHeavy">
                            Debrief (5 min):
                          </p>
                          <p>Minimizing internal and external problems.</p>
                        </div>
                        <div className="">
                          <p className=" mr-4 mt-4 font-futuraHeavy">
                            Next Steps (5 min)
                          </p>
                        </div>
                      </div>
                      <div>
                        <h3 className=" text-4xl text-left pt-8 font-futuraHeavy">
                          Day 4 – Learning to Act (1h)
                        </h3>
                        <br></br>
                        <div className="">
                          <p className=" mr-4 mt-4 font-futuraHeavy">
                            Introduction (5 min)
                          </p>
                          <p className=" mr-4 mt-4 font-futuraHeavy">
                            Objectives (5 min)
                          </p>
                        </div>
                        <div className="">
                          <p className=" mr-4 mt-4 font-futuraHeavy">
                            Icebreaker (15 min):
                          </p>
                          <p>Recapping the previous day’s activity</p>
                        </div>

                        <div className="">
                          <p className=" mr-4 mt-4 font-futuraHeavy">
                            Activity (35 min):
                          </p>
                          <p>
                            Using the transcript of a third call (Audio 3), in
                            which a customer requests a loaner car after their
                            Territory vehicle needs repairs for the second time
                            and remains immobilized for 10 days. The agent asks
                            for the VIN to verify eligibility but doesn’t handle
                            the process well. Unable to find the record, she
                            asks for the license plate instead, only to discover
                            the customer isn’t eligible. The customer then
                            requests a service protocol and threatens legal
                            action if no agreement is reached.Students and the
                            instructor will discuss the pros and cons of the
                            agent's approach, referencing a supplementary
                            “Post-Service Review” resource.
                          </p>
                        </div>
                        <div className="">
                          <p className=" mr-4 mt-4 font-futuraHeavy">
                            Debrief (5 min):
                          </p>
                          <p>Minimizing internal and external problems.</p>
                        </div>
                        <div className="">
                          <p className=" mr-4 mt-4 font-futuraHeavy">
                            Next Steps (5 min)
                          </p>
                        </div>
                      </div>
                      <br></br>
                      <div>
                        <h3 className=" text-4xl text-left pt-8 font-futuraHeavy">
                          Day 5 – Learning to Act (1h)
                        </h3>
                        <br></br>
                        <div className="">
                          <p className=" mr-4 mt-4 font-futuraHeavy">
                            Introduction (5 min)
                          </p>
                          <p className=" mr-4 mt-4 font-futuraHeavy">
                            Objectives (5 min)
                          </p>
                        </div>
                        <div className="">
                          <p className=" mr-4 mt-4 font-futuraHeavy">
                            Icebreaker (15 min):
                          </p>
                          <p>Recapping the previous day’s activity</p>
                        </div>

                        <div className="">
                          <p className=" mr-4 mt-4 font-futuraHeavy">
                            Activity (35 min):
                          </p>
                          <p>
                            Using the script developed throughout the week and
                            summarized in a new supplementary handout, students
                            will engage in a role-playing session based on the
                            call discussed on Day 4.
                          </p>
                        </div>
                        <div className="">
                          <p className=" mr-4 mt-4 font-futuraHeavy">
                            Debrief (5 min):
                          </p>
                          <p>Creating a study and development plan.</p>
                        </div>
                        <div className="">
                          <p className=" mr-4 mt-4 font-futuraHeavy">
                            Next Steps (5 min)
                          </p>
                        </div>
                      </div>
                      <div>
                      <p className=" text-4xl text-left pt-8 font-futuraHeavy">
                        Conclusions
                      </p>
                    </div>
                    <div>
                    <p className="  mt-8  text-2xl">
                      From the script, it is clear that, while it employed
                      progressive role-playing based on real cases and actual
                      calls, other factors that made the project stand out
                      included the focus on developing communication skills
                      (listening, writing, and speaking) and the use of
                      supplemental materials that eventually became reference
                      documents for new hires during their first months on the
                      job. The supplemental material can be downloaded at this
                      link.
                    </p>
                    <p className="  mt-8  text-2xl">
                      As new groups of hires were trained, the training was
                      delivered again, which not only improved the materials but
                      also helped consolidate the procedures to the point that
                      the training is still in use today.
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

export default Automobile;

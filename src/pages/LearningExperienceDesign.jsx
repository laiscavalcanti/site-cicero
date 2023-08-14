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
} from "../assets/index";
import { Link } from "react-router-dom";


const LearningExperienceDesign = () => {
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
            to="/systemic-bilingual"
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
                      From Concept to Showcase: Building your First UX Design
                      Project - Learning Experience Design
                    </h1>
                    <div className="max-w-xs pt-8"></div>
                    <div className="w-full text-left font-futura text-2xl max-sm:text-2xl ">
                      <p className="  mt-8  text-2xl">
                        I designed the Curriculum and the Learning Experience
                        for a UX bootcamp tailored specifically for career
                        changers. The bootcamp was one of the client's most
                        important endeavors and the primary objective was to
                        equip students with the necessary skills to
                        conceptualize, document, and present their initial UX
                        projects. By constructing a compelling portfolio,
                        participants significantly enhance their prospects of
                        securing their inaugural role as a UX designer.
                      </p>
                      <br></br>
                      <div className="flex ">
                        <p className=" mr-4 font-futuraHeavy">Audience:</p>{" "}
                        <p>
                          Career changers, young adults seeking to land a new
                          role in UX.
                        </p>
                      </div>
                      <div className="flex ">
                        <p className=" mr-4 font-futuraHeavy">Responsibilities:</p>
                        <p>
                          Curriculum Design, Instructional Design, eLearning
                          Development.
                        </p>
                      </div>
                      <img
                        src={mockup}
                        alt=""
                        className="h-[38rem] w-[1000px] my-8 rounded max-sm:h-[16rem] m-auto max-sm:my-4"
                      />
                      <h4 className=" text-5xl text-left pt-8 font-futuraHeavy">
                        Research and Methods
                      </h4>
                      <p className="  mt-8  text-2xl">
                        In order to accurately define the profile of a career
                        changer, which will serve as the foundation for creating
                        personas and establishing learning outcomes, I sought
                        assistance from a Subject Matter Expert,{" "}
                        <Link
                          to="https://www.linkedin.com/in/la%C3%ADs-sousa-281aa8129/"
                          target="_blank"
                          className="underline"
                        >
                          {" "}
                          Laís Sousa
                        </Link>
                        , a UX Designer with 6 years of experience in the
                        industry. Based on Laís' insights, career changers in
                        the UX field come from diverse backgrounds such as
                        customer experience, journalism, software development,
                        graphic design and architecture. These individuals,
                        between the age of 25 to 35, face added pressure and
                        anxiety as they embark on a new career path while
                        juggling family and, in most cases, their current job
                        responsibilities. Therefore, it is crucial to provide a
                        practical and immersive course that allows them to see
                        tangible results even in their initial steps.
                      </p>
                      <img
                        src={meet}
                        alt=""
                        className="h-[32rem] w-[1000px] my-8 rounded max-sm:h-[16rem] m-auto max-sm:my-4"
                      />
                      <p className="  mt-8  text-2xl">
                        To represent our student body, I have created a persona
                        named Kendra, who encapsulates the traits and
                        aspirations of our target audience. The image below was
                        built with Figma.
                      </p>
                      <img
                        src={persona}
                        alt=""
                        className="h-[44rem] w-[1000px] my-8 rounded max-sm:h-[16rem] m-auto max-sm:my-4"
                      />
                      <p className="  mt-8  text-2xl">
                        Laís emphasized the significance of having a portfolio
                        as a starting point for enthusiasts to enter the
                        professional world. However, in order to achieve that,
                        it is necessary to grasp the fundamental concepts and
                        become acquainted with the technical language. Drawing
                        inspiration from the Backwards Design method, Laís'
                        insights enabled me to delineate desired outcomes
                        categorized into three ascending levels of significance:
                        "worth being familiar with", "important to know and do"
                        skills, and "enduring understanding" principles. Later
                        on, our Subject Matter Expert confirmed and validated
                        these goals.
                      </p>
                      <img
                        src={chart}
                        alt=""
                        className="h-[30rem] w-[600px] my-8 rounded max-sm:h-[16rem] m-auto max-sm:my-4"
                      />
                      <p className="  mt-8  text-2xl">
                        By employing the ABCD method, it was possible to craft a
                        clear and effective student outcome statement that
                        considers our target audience, desired behavior,
                        relevant conditions, and expected degree of mastery.
                        This method allowed me to create a specific, measurable,
                        and relevant outcome statement to the learning goals of
                        our course:
                      </p>
                      <br></br>

                      <div className=" border-2 p-3 border-solid rounded border-white">
                        <p className=" mr-4 font-futuraHeavy">
                          Learning Outcome Statement:
                        </p>
                        <p className="italic">
                          “By the end of the 10-hour course, career changers and
                          career starters will be able to create the
                          documentation for a UX project that showcases their
                          discoveries, accomplishments, and learnings derived
                          from practical work, employing critical thinking
                          skills and applying relevant UX design principles".
                        </p>
                      </div>
                      <p className="  mt-8  text-2xl">
                        Later, I divided the Learning Outcome Statement into
                        five Course Learning Outcomes (CLOs) and rephrased
                        according to Bloom's Taxonomy, covering creation,
                        analyze, apply and understand levels. The learning
                        outcomes are:
                      </p>
                      <img
                        src={sum}
                        alt=""
                        className="h-[38rem] w-[1000px] my-8 rounded max-sm:h-[16rem] m-auto max-sm:my-4"
                      />
                    </div>
                    <h4 className="font-futura  text-5xl text-left pt-8 font-futuraHeavy">
                      Conclusions
                    </h4>
                    <div className="w-full font-futura text-2xl max-sm:text-2xl ">
                      <p className="  mt-8  text-2xl">
                        The course will be designed for individuals looking to
                        transition into a career in UX, although career starters
                        were also welcome to participate. Recognizing that the
                        target audience has limited free time, and considering
                        the course's duration of 10 hours, it is crucial for the
                        content to be concise and focused, allowing parallel
                        presentation of UX design principles alongside practical
                        activities. Therefore, the ultimate goal of the course
                        is for students to document their first project base on
                        a real-life scenario and include it in their initial
                        portfolio. By the end, participants will have gained the
                        necessary skills to pursue entry-level positions in the
                        UX field. Next, I transcribe the outline of our
                        Curriculum plan for the bootcamp, along with audiovisual
                        resources and procedures, as well as their alignment
                        with module and course outcomes.
                      </p>
                    </div>
                    <div className="relative overflow-x-auto shadow-md sm:rounded-lg">
                      <img
                        src={img1}
                        alt=""
                        className="h-[38rem] w-[1000px] my-8 rounded max-sm:h-[16rem] m-auto max-sm:my-4"
                      />
                      <img
                        src={img2}
                        alt=""
                        className="h-[38rem] w-[1000px] my-8 rounded max-sm:h-[16rem] m-auto max-sm:my-4"
                      />
                      <img
                        src={img3}
                        alt=""
                        className="h-[38rem] w-[1000px] my-8 rounded max-sm:h-[16rem] m-auto max-sm:my-4"
                      />
                      <img
                        src={img4}
                        alt=""
                        className="h-[38rem] w-[1000px] my-8 rounded max-sm:h-[16rem] m-auto max-sm:my-4"
                      />
                      <img
                        src={img5}
                        alt=""
                        className="h-[38rem] w-[1000px] my-8 rounded max-sm:h-[16rem] m-auto max-sm:my-4"
                      />
                      <img
                        src={img6}
                        alt=""
                        className="h-[38rem] w-[1000px] my-8 rounded max-sm:h-[16rem] m-auto max-sm:my-4"
                      />
                    </div>
                    <div className="flex flex-col">
                      {/* 
                        <p className="  mt-8  text-2xl">
                          I have been working in the field of UX design for over
                          a decade, collaborating with renowned companies and
                          contributing to user-centered experiences across
                          various industries. Feel free to explore my portfolio
                          on the course platform to see some of my work. You can
                          also connect with me on LinkedIn for further
                          professional networking.
                        </p>
                        <p className="  mt-8  text-2xl">
                          First and foremost, I commend each of you for taking
                          the step towards a career in UX. This field holds
                          immense value for both the people we design for and
                          the job market. UX design is about creating meaningful
                          experiences that positively impact users' lives. By
                          enrolling in this course, you are embracing the
                          opportunity to make a difference through your design
                          skills.
                        </p>
                        <p className="  mt-8  text-2xl">
                          Our main objective is to equip you with the knowledge
                          and skills needed to build a UX project from scratch.
                          Throughout the course, we'll delve into the
                          principles, methodologies, and best practices of UX
                          design. You'll gain hands-on experience by applying
                          these concepts to a real-life scenario case study,
                          setting a solid foundation for your UX career.
                        </p>
                        <p className="  mt-8  text-2xl">
                          The course is divided into three modules. Module 1
                          focuses on user research and understanding user needs.
                          Module 2 delves into ideation, prototyping, and
                          testing. Finally, Module 3 explores the art of
                          creating intuitive and visually appealing interfaces.
                        </p>
                        <p className="  mt-8  text-2xl">
                          At the end of the course, you'll have the opportunity
                          to showcase your skills through a final assessment.
                          This assessment requires applying what you've learned
                          to present a complete UX project based on the ongoing
                          case study. I'll guide you every step of the way,
                          providing valuable feedback to refine your work.
                        </p>
                        <p className="  mt-8  text-2xl">
                          To address common insecurities in transitioning to a
                          UX career, I recommend reading the provided article.
                          It offers insights into overcoming challenges and
                          provides practical advice to boost your confidence and
                          excel in your journey as a successful UX designer.
                        </p>
                        <p className="  mt-8  text-2xl">
                          Once again, welcome to this Design UX course! Let's
                          dive in together and explore the fascinating world of
                          UX design.
                        </p>
                        */}

                      <br></br>
                      <div className="flex flex-col font-futura">
                        <h4 className=" text-5xl text-left pt-8 font-futuraHeavy">
                          Learning Assessment
                        </h4>
                        <div className="w-full  text-2xl max-sm:text-2xl ">
                         {/** <p className="  mt-8  text-2xl">
                            After having learned about the principles of UX
                            design and market research in the first module,
                            students will further explore the research process
                            for "Blossom & Vine" to create comprehensive
                            documentation for their first portfolio project in
                            the second module. The focus will be on applying UX
                            design principles and conducting in-depth research
                            to inform their portfolio development.
                          </p>
                          <p className="  mt-8  text-2xl">
                            The third module will concentrate on organizing and
                            structuring the documentation, as well as creating a
                            professional profile on Behance, a leading platform
                            for showcasing portfolios. Students will learn how
                            to effectively present their work and highlight
                            their skills to potential employers and clients.
                          </p>
                          <br></br>
                          <h4 className=" text-3xl text-left">
                            Assessment: Behance Portfolio Project Documentation
                          </h4> **/}
                          <p className="  mt-8  text-2xl">
                            For the final assessment, students will create their
                            first project documentation based on the "Blossom &
                            Vine" scenario, showcasing their work in the form of
                            a flagship project description in their Behance
                            portfolio.
                          </p>
                         {/*  <p className="  mt-8   text-2xl">
                            Among the numerous portfolio platforms available
                            (such as Wix, Squarespace, GoDaddy, Webflow, and
                            others), Behance was selected for compelling
                            reasons. Firstly, it stands out as the most popular
                            platform in the market. Moreover, its user-friendly
                            interface and intuitive design make it easy to
                            navigate, making the learning curve relatively low
                            for users. Lastly, Behance provides an extensive
                            range of features without any cost.
                          </p> */}
                          <br></br>
                          <h4 className=" text-3xl text-left font-futuraHeavy ">
                            To fulfill the assignment, students are required to:
                          </h4>
                          <div>
                            <ul className=" list-disc ml-[3rem] mt-4">
                              <li>
                                Consolidate the information and documents
                                generated during the course into a project
                                description within their personal profiles on
                                Behance.
                              </li>
                              <li>
                                Share the project link in the community forum
                                for submission.
                              </li>
                            </ul>
                          </div>
                          <br></br>
                          <h4 className="  text-3xl  text-left font-futuraHeavy">
                            This final evaluation project will assess
                          </h4>
                          <div>
                            <ul className=" list-disc ml-[3rem] mt-4">
                              <li>
                                Students' ability to apply UX design principles,
                              </li>
                              <li>Conduct user research,</li>
                              <li>Create intuitive user interfaces</li>
                              <li>
                                Effectively communicate their design solutions.
                              </li>
                              <li>
                                And the student's willingness to comment on
                                their peers' projects
                              </li>
                            </ul>
                          </div>
                          <p className="  mt-8  text-2xl">
                            Since designs can differ significantly in terms of
                            choices and visuals, evaluating them using a
                            quantitative metric would be counterproductive.
                            Instead, the instructor should provide feedback in
                            the Community Forum that highlights the strengths
                            and weaknesses of each project, along with
                            suggestions for future learning and next steps in
                            their projects. This approach will enable a more
                            comprehensive and tailored assessment of the
                            designs, fostering growth and improvement for the
                            students.
                          </p>
                        </div>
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

export default LearningExperienceDesign;

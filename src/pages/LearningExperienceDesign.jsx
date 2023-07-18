import React from "react";
import { motion } from "framer-motion";
import { styles } from "../styles";
import { mockup, meet, persona, sum, chart } from "../assets/index";
import { Link } from "react-router-dom";

const LearningExperienceDesign = () => {
  return (
    <body className="color-flashWhite">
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
                      From Concept to Showcase: Building your First UX Design
                      Project” - Learning Experience Design
                    </h1>
                    <div className="max-w-xs pt-8"></div>
                    <div className="w-full text-left font-futura text-xl max-sm:text-xl ">
                      <p className="  mt-8  text-xl">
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
                        <p className="font-bold mr-4">Audience:</p>{" "}
                        <p>
                          Career changers, young adults seeking to land a new
                          role in UX.
                        </p>
                      </div>
                      <div className="flex ">
                        <p className="font-bold mr-4">Responsibilities:</p>
                        <p>
                          Curriculum Design, Instructional Design, eLearning
                          Development.
                        </p>
                      </div>
                      <img
                        src={mockup}
                        alt=""
                        className="h-[30rem] w-[800px] my-8 rounded max-sm:h-[16rem] m-auto max-sm:my-4"
                      />
                      <h4 className="font-bold text-3xl text-left pt-8">
                        Research and Methods
                      </h4>
                      <p className="  mt-8  text-xl">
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
                        className="h-[30rem] w-[900px] my-8 rounded max-sm:h-[16rem] m-auto max-sm:my-4"
                      />
                      <p className="  mt-8  text-xl">
                        To represent our student body, I have created a persona
                        named Kendra, who encapsulates the traits and
                        aspirations of our target audience. The image below was
                        built with Figma.
                      </p>
                      <img
                        src={persona}
                        alt=""
                        className="h-[32rem] w-[700px] my-8 rounded max-sm:h-[16rem] m-auto max-sm:my-4"
                      />
                      <p className="  mt-8  text-xl">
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
                        className="h-[30rem] w-[700px] my-8 rounded max-sm:h-[16rem] m-auto max-sm:my-4"
                      />
                      <p className="  mt-8  text-xl">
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
                        <p className="font-bold mr-4">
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
                      <p className="  mt-8  text-xl">
                        Later, I divided the Learning Outcome Statement into
                        five Course Learning Outcomes (CLOs) and rephrased
                        according to Bloom's Taxonomy, covering creation,
                        analyze, apply and understand levels. The learning
                        outcomes are:
                      </p>
                      <img
                        src={sum}
                        alt=""
                        className="h-[30rem] w-[800px] my-8 rounded max-sm:h-[16rem] m-auto max-sm:my-4"
                      />
                    </div>
                    <h4 className="font-futura font-bold text-3xl text-left pt-8">
                        Conclusions
                      </h4>
                      <div className="w-full font-futura text-xl max-sm:text-xl ">
                        <p className="  mt-8  text-xl">
                          The course will be designed for individuals looking to
                          transition into a career in UX, although career
                          starters were also welcome to participate. Recognizing
                          that the target audience has limited free time, and
                          considering the course's duration of 10 hours, it is
                          crucial for the content to be concise and focused,
                          allowing parallel presentation of UX design principles
                          alongside practical activities. Therefore, the
                          ultimate goal of the course is for students to
                          document their first project base on a real-life
                          scenario and include it in their initial portfolio. By
                          the end, participants will have gained the necessary
                          skills to pursue entry-level positions in the UX
                          field. Next, I transcribe the outline of our
                          Curriculum plan for the bootcamp, along with
                          audiovisual resources and procedures, as well as their
                          alignment with module and course outcomes.
                        </p>
                        </div>
                    <div className="relative overflow-x-auto shadow-md sm:rounded-lg">
                      <table className="w-full text-sm text-left rounded text-gray-200 dark:text-gray-400 mt-16 pb-4">
                        <colgroup></colgroup>
                        <thead className=" w-full text-xs text-white-100 rounded uppercase bg-gray-50 dark:bg-gray-700 ">
                          <tr>
                            <th scope="col" class="px-6 py-3">
                              <span>Course title:</span>
                            </th>
                            <th>
                              <span>
                                "From Concept to Showcase: Building your first
                                UX Design Project"
                              </span>
                            </th>
                          </tr>
                        </thead>
                        <tbody className="">
                          <tr className="bg-white  dark:bg-gray-800 ">
                            <td className="px-6 py-4 font-medium text-gray-900 whitespace-pre-wrap dark:text-white">
                              <span>Course learning outcomes:</span>
                            </td>
                            <td className="px-6 py-4 font-medium text-gray-900 whitespace-pre-wrap dark:text-white">
                              <span>
                                CLO1: Organize and present documentation for a
                                portfolio that demonstrates discoveries,
                                accomplishments, and learnings derived from
                                practical work.<br></br>CLO2: Evaluate and apply
                                the foundational principles of UX design to
                                effectively address each pillar of the
                                discipline.
                                <br></br>CLO3: Apply critical thinking skills to
                                identify opportunities and evaluate the user
                                experience in digital products.<br></br>CLO4:
                                Analyze and establish connections between user
                                experience and various business areas.<br></br>
                                CLO5: Comprehend and employ strategies to
                                facilitate idea generation and conduct effective
                                testing methods.
                              </span>
                            </td>
                          </tr>
                          <tr className=" w-auto bg-white  dark:bg-gray-700 ">
                            <td className="px-6 py-4 font-medium text-gray-900 whitespace-pre-wrap dark:text-white">
                              <span>Learner persona:</span>
                            </td>
                            <td className="px-6 py-4 font-medium text-gray-900 whitespace-pre-wrap dark:text-white">
                              <span>
                                Career changers: Mid-career professional working
                                in a field in which they earned a degree, now
                                seeking a change. They have practical business
                                experience, but not much technical expertise and
                                are looking by solving skills deficit through
                                training;<br></br>Career starters: Graduates
                                with basic qualifications who lack employability
                                and digital skills and have limited practical
                                experience as well as limited professional
                                networks
                              </span>
                            </td>
                          </tr>
                          <tr className=" w-auto bg-white  dark:bg-gray-800 ">
                            <td className="px-6 py-4 font-medium text-gray-900 whitespace-pre-wrap dark:text-white">
                              <span>Skills acquired:</span>
                            </td>
                            <td className="px-6 py-4 font-medium text-gray-900 whitespace-pre-wrap dark:text-white">
                              <span>
                                Fundamentals of UX design, Identifying users in
                                UX, UX design work environment, UX research, CSD
                                Matrix, Project Documentation, Flagship project
                                Construction.
                              </span>
                            </td>
                          </tr>
                          <tr className=" w-auto bg-white  dark:bg-gray-700 ">
                            <td className="px-6 py-4 font-medium text-gray-900 whitespace-pre-wrap dark:text-white">
                              <span>Course assessment:</span>
                            </td>
                            <td className="px-6 py-4 font-medium text-gray-900 whitespace-pre-wrap dark:text-white">
                              <span>
                                Build their first project documentation for a
                                flagship project that showcases their work and
                                serves as a valuable addition to their
                                portfolio.
                              </span>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    <div className="relative overflow-x-auto shadow-md rounded sm:rounded-lg pt-8">
                      <table className="w-full text-sm text-left text-gray-200 rounded dark:text-gray-400 mt-16 mb-8">
                        <colgroup></colgroup>
                        <thead className=" w-full text-xs text-white-100 uppercase bg-gray-50 dark:bg-gray-700 ">
                          <tr>
                            <th scope="col" class="px-6 py-3">
                              <span>Module:</span>
                            </th>
                            <th>
                              <span>"Module 1 - Exploring the UX Field"</span>
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr className="w-auto bg-white  dark:bg-gray-800">
                            <td className="px-6 py-4 font-medium text-gray-900 whitespace-pre-wrap dark:text-white">
                              <span>Title:</span>
                            </td>
                            <td>
                              <span>
                                Unveiling UX Design Fundamentals: Market
                                Research and CSD Analysis
                              </span>
                            </td>
                          </tr>
                          <tr className="w-auto bg-white  dark:bg-gray-700">
                            <td className="px-6 py-4 font-medium text-gray-900 whitespace-pre-wrap dark:text-white">
                              <span>Module learning outcomes:</span>
                            </td>
                            <td>
                              <span>
                                MLO1: Understand the foundational concepts of UX
                                design, including the multidimensional nature of
                                experiences and the distinction between clients
                                and users.<br></br>MLO2: Apply research
                                techniques to gather and analyze market data,
                                utilizing tools to visualize the competitive
                                landscape.MLO3: Develop essential project-based
                                skills by conducting market research,
                                constructing a CSD Matrix, and presenting
                                findings for a real-life scenario like "Blossom
                                Vine" Plant Shop.
                              </span>
                            </td>
                          </tr>
                          <tr className="w-auto bg-white  dark:bg-gray-800">
                            <td className="px-6 py-4 font-medium text-gray-900 whitespace-pre-wrap dark:text-white">
                              <span>Content type</span>
                            </td>
                            <td>
                              <span>Topic</span>
                            </td>
                            <td className="px-6 py-4 font-medium text-gray-900 whitespace-pre-wrap dark:text-white">
                              <span>Topic outline:</span>
                            </td>
                            <td>
                              <span>LO alignment:</span>
                            </td>
                          </tr>
                          <tr className="w-auto bg-white  dark:bg-gray-700">
                            <td className="px-6 py-4 font-medium text-gray-900 whitespace-pre-wrap dark:text-white">
                              <span>Introduction Video (5 min)</span>
                            </td>
                            <td>
                              <span>
                                Welcome students;<br></br>Instructor
                                self-presentation;<br></br>Motivation;<br></br>
                                Overall course objective;<br></br>Course
                                overview;
                                <br></br>Present the following article.
                              </span>
                            </td>
                          </tr>
                          <tr className="w-auto bg-white  dark:bg-gray-800">
                            <td className="px-6 py-4 font-medium text-gray-900 whitespace-pre-wrap dark:text-white">
                              <span>Support Text (15 min)</span>
                            </td>
                            <td>
                              <span>
                                Article: “Overcoming Insecurities in
                                Transitioning to a Career in UX Design”
                              </span>
                            </td>
                            <td>
                              <span>
                                Common Insecurities in Transitioning to UX
                                Design
                                <br></br>Applying a Growth Mindset;<br></br>
                                Comprehending Knowledge Gaps;<br></br>
                                Constructing a Professional Network;<br></br>
                                Strategies for Continuous Learning;<br></br>
                                Important links.
                              </span>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    <div className="flex flex-col">
                    
                        {/* 
                        <p className="  mt-8  text-xl">
                          I have been working in the field of UX design for over
                          a decade, collaborating with renowned companies and
                          contributing to user-centered experiences across
                          various industries. Feel free to explore my portfolio
                          on the course platform to see some of my work. You can
                          also connect with me on LinkedIn for further
                          professional networking.
                        </p>
                        <p className="  mt-8  text-xl">
                          First and foremost, I commend each of you for taking
                          the step towards a career in UX. This field holds
                          immense value for both the people we design for and
                          the job market. UX design is about creating meaningful
                          experiences that positively impact users' lives. By
                          enrolling in this course, you are embracing the
                          opportunity to make a difference through your design
                          skills.
                        </p>
                        <p className="  mt-8  text-xl">
                          Our main objective is to equip you with the knowledge
                          and skills needed to build a UX project from scratch.
                          Throughout the course, we'll delve into the
                          principles, methodologies, and best practices of UX
                          design. You'll gain hands-on experience by applying
                          these concepts to a real-life scenario case study,
                          setting a solid foundation for your UX career.
                        </p>
                        <p className="  mt-8  text-xl">
                          The course is divided into three modules. Module 1
                          focuses on user research and understanding user needs.
                          Module 2 delves into ideation, prototyping, and
                          testing. Finally, Module 3 explores the art of
                          creating intuitive and visually appealing interfaces.
                        </p>
                        <p className="  mt-8  text-xl">
                          At the end of the course, you'll have the opportunity
                          to showcase your skills through a final assessment.
                          This assessment requires applying what you've learned
                          to present a complete UX project based on the ongoing
                          case study. I'll guide you every step of the way,
                          providing valuable feedback to refine your work.
                        </p>
                        <p className="  mt-8  text-xl">
                          To address common insecurities in transitioning to a
                          UX career, I recommend reading the provided article.
                          It offers insights into overcoming challenges and
                          provides practical advice to boost your confidence and
                          excel in your journey as a successful UX designer.
                        </p>
                        <p className="  mt-8  text-xl">
                          Once again, welcome to this Design UX course! Let's
                          dive in together and explore the fascinating world of
                          UX design.
                        </p>
                        */}
                    
                      <br></br>
                      <div className="flex flex-col font-futura">
                        <h4 className="font-bold text-3xl text-left pt-8">
                          Learning Assessment
                        </h4>
                        <div className="w-full  text-xl max-sm:text-xl ">
                          <p className="  mt-8  text-xl">
                            After having learned about the principles of UX
                            design and market research in the first module,
                            students will further explore the research process
                            for "Blossom & Vine" to create comprehensive
                            documentation for their first portfolio project in
                            the second module. The focus will be on applying UX
                            design principles and conducting in-depth research
                            to inform their portfolio development.
                          </p>
                          <p className="  mt-8  text-xl">
                            The third module will concentrate on organizing and
                            structuring the documentation, as well as creating a
                            professional profile on Behance, a leading platform
                            for showcasing portfolios. Students will learn how
                            to effectively present their work and highlight
                            their skills to potential employers and clients.
                          </p>
                          <h4 className="font-bold text-xl text-left pt-8 ml-4">
                            Assessment: Behance Portfolio Project Documentation
                          </h4>
                          <p className="  mt-8  text-xl">
                            For the final assessment, students will create their
                            first project documentation based on the "Blossom &
                            Vine" scenario, showcasing their work in the form of
                            a flagship project description in their Behance
                            portfolio.
                          </p>
                          <p className="  mt-8  text-xl">
                            Among the numerous portfolio platforms available
                            (such as Wix, Squarespace, GoDaddy, Webflow, and
                            others), Behance was selected for compelling
                            reasons. Firstly, it stands out as the most popular
                            platform in the market. Moreover, its user-friendly
                            interface and intuitive design make it easy to
                            navigate, making the learning curve relatively low
                            for users. Lastly, Behance provides an extensive
                            range of features without any cost.
                          </p>
                          <h4 className=" text-ls font-bold text-left pt-8 ml-4">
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
                          <h4 className=" text-ls font-bold text-left pt-8 ml-4">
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
                          <p className="  mt-8  text-xl">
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

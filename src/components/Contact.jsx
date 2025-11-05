import { motion } from "framer-motion";
import { styles } from "../styles";
import { SectionWrapper } from "../hoc";
import { slideIn } from "../utils/motion";

const Contact = ({ contact }) => {
  return (
    <div
      className="-mt-[4rem] xl:flex-row flex-col-reverse
      flex gap-10 overflow-hidden"
    >
      <motion.div
        variants={slideIn("left", "tween", 0.2, 1)}
        className="flex-[0.75] bg-jet p-8 rounded-2xl"
      >
        <p className={styles.sectionSubText}>Get in touch</p>
        <h2
          className={` ${styles.heroHeadText} font-futuraHeavy text-platinum hover:text-red `}
        >
          LET'S WORK TOGETHER
        </h2>
        <div
          className="flex-row flex-col-reverse 
      flex gap-10 overflow-hidden"
        >
          <div className=" font-futura  w-[400px] mt-[30px] ">
            <ul>
              <li className="flex flex-row justify-between max-sm:flex-col font-bold font-3xl  ">
                <a
                  href="https://www.linkedin.com/in/cicero-marra-1018466b/"
                  target="_blank"
                  className="hover:text-red max-sm:mb-4"
                >
                  Linkedin
                </a>
                <a
                  href="https://suave-fragrance-0b7.notion.site/Hey-there-I-m-Cicero-1928913aaa1341d597bcc63f5b76b94c"
                  target="_blank"
                  className="hover:text-red max-sm:mb-4"
                >
                  Notion
                </a>
                <a
                  href="mailto:cicero.n.marra@gmail.com"
                  target="_blank"
                  className="hover:text-red max-sm:mb-4"
                >
                  Email
                </a>
                <a
                  href="https://wa.me/5582999465230"
                  target="_blank"
                  className="hover:text-red max-sm:mb-4"
                >
                  Whatsapp
                </a>
              </li>
            </ul>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default SectionWrapper(Contact, "contact");

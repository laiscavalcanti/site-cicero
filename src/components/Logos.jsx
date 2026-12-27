import { styles } from "../styles";
import playlist from "../assets/logos/playlist.webp";
import ford from "../assets/logos/ford.webp";
import maryville from "../assets/logos/maryville-university.webp";
import aps from "../assets/logos/advanced-problem-solving.webp";
import sodexo from "../assets/logos/sodexo.webp";
import ashoka from "../assets/logos/ashoka.webp";
import ceape from "../assets/logos/ceape-brasil.webp";
import systemic from "../assets/logos/systemic-bilingual.webp";
import ibl from "../assets/logos/instituto-brasileiro-de-linguas.webp";
import agendaPublica from "../assets/logos/agenda-publica.webp";
import minas from "../assets/logos/governo-de-minas.webp";

// [image, company, height in px]. Heights differ so all logos look the same size.
const logos = [
  [playlist, "Playlist", 26],
  [ford, "Ford", 58],
  [maryville, "Maryville University", 50],
  [aps, "Advanced Problem Solving (APS)", 42],
  [sodexo, "Sodexo", 52],
  [ashoka, "Ashoka", 74],
  [ceape, "Ceape Brasil", 58],
  [systemic, "Systemic Bilingual", 46],
  [ibl, "Instituto Brasileiro de Línguas", 60],
  [agendaPublica, "Agenda Pública", 56],
  [minas, "Governo de Minas", 42],
];

const Logos = () => (
  <section className="relative z-10 bg-night py-10" aria-labelledby="logos-title">
    <h2
      id="logos-title"
      className={`${styles.sectionSubTextLight} ${styles.paddingX} text-center`}
    >
      Companies I&apos;ve worked with
    </h2>
    <div className="logo-band overflow-hidden mt-8">
      <div className="logo-track flex w-max">
        {[0, 1, 2].map((copy) => (
          <ul
            key={copy}
            aria-hidden={copy > 0}
            className="flex shrink-0 items-center list-none gap-20 pr-20 max-sm:gap-14 max-sm:pr-14"
          >
            {logos.map(([src, company, height]) => (
              <li key={company} className="shrink-0">
                <img
                  src={src}
                  alt={company}
                  style={{ height }}
                  className="w-auto max-w-none opacity-80 hover:opacity-100 transition"
                />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  </section>
);

export default Logos;

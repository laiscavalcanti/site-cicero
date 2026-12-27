import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Navbar } from "../components";
import { styles } from "../styles";
import { cases } from "../constants/cases";

const NextProject = ({ path, name, description, card }) => (
  <Link
    to={path}
    className="group relative block mt-24 rounded-[24px] overflow-hidden card-shadow"
  >
    <img
      src={card}
      alt=""
      className="absolute w-full h-full object-cover transition duration-500 group-hover:scale-105"
    />
    <div className="absolute inset-0 bg-jetLight opacity-[0.8]" />
    <div className="relative p-10 max-sm:p-7">
      <p className={styles.sectionSubTextLight}>Next project</p>
      <h2 className="mt-2 text-4xl max-sm:text-3xl font-futuraHeavy uppercase text-timberWolf">
        {name}
      </h2>
      <p className="mt-2">{description}</p>
    </div>
  </Link>
);

const Section = ({ heading, text = [], list, images = [], note, video }) => (
  <section className="mt-10">
    {heading && (
      <h2 className="text-4xl max-sm:text-3xl font-futuraHeavy mb-4">
        {heading}
      </h2>
    )}
    {text.map((paragraph) => (
      <p key={paragraph} className="max-w-[46rem]">
        {paragraph}
      </p>
    ))}
    {list && (
      <ul className="mt-6 max-w-[46rem]">
        {list.map(([term, detail]) => (
          <li key={term} className="mt-4">
            <strong className="block">{term}</strong>
            {detail}
          </li>
        ))}
      </ul>
    )}
    {images.map(([src, alt]) => (
      <a key={src} href={src} target="_blank" rel="noopener noreferrer">
        <img src={src} alt={alt} loading="lazy" className="w-full rounded mt-8" />
      </a>
    ))}
    {note && <p className="mt-3 text-lg text-taupe">{note}</p>}
    {video && (
      <video
        className="w-full rounded mt-8"
        src={video}
        controls
        playsInline
        preload="metadata"
      />
    )}
  </section>
);

const CaseStudy = ({ study }) => {
  const { path, title, summary, results, cover, coverAlt, facts, sections, link } = study;
  const next = cases[(cases.findIndex((c) => c.path === path) + 1) % cases.length];

  useEffect(() => {
    const homeTitle = document.title;
    document.title = `${title} | Cícero Marra`;
    window.scrollTo({ top: 0, behavior: "instant" });
    return () => {
      document.title = homeTitle;
    };
  }, [title]);

  return (
    <>
      <Navbar />

      <main className="max-w-5xl mx-auto px-6 pt-36 pb-24 font-futura text-2xl max-sm:text-xl text-flashWhite">
        <h1 className="text-5xl max-sm:text-4xl font-futuraHeavy">{title}</h1>
        <p className="mt-6 max-w-[46rem]">{summary}</p>

        {results && (
          <ul className="mt-8 flex flex-wrap gap-3">
            {results.map((result) => (
              <li key={result} className="bg-red rounded-[10px] px-5 py-3 font-futuraHeavy">
                {result}
              </li>
            ))}
          </ul>
        )}

        {cover && <img src={cover} alt={coverAlt} className="w-full rounded mt-10" />}

        {facts && (
          <dl className="mt-10 grid sm:grid-cols-[auto_1fr] gap-x-8 sm:gap-y-3">
            {Object.entries(facts).map(([label, value]) => (
              <div key={label} className="contents">
                <dt className="font-futuraHeavy max-sm:mt-4">{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        )}

        {sections.map((section, index) => (
          <Section key={index} {...section} />
        ))}

        {link && (
          <a
            href={link[1]}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-12 bg-red hover:bg-battleGray rounded-[10px] px-6 py-4 font-futuraHeavy transition"
          >
            {link[0]}
          </a>
        )}

        <NextProject {...next} />
      </main>
    </>
  );
};

export default CaseStudy;

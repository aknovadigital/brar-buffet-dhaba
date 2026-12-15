import Image from "next/image";

const base = "/brar-buffet-dhaba/images/about";

const pages = [
  "About Brar Catering and Brar Buffet & Dhaba, with the full buffet spread",
  "Our story and the Brar restaurant interior",
  "Our journey since 1997",
  "Our philosophy and fresh food service",
  "Brar Catering",
  "Catering for every occasion",
  "A selection of cuisines",
  "The Brar catering experience and live buffet stations",
  "Our approach to planning and service",
  "Brar Buffet & Dhaba restaurant",
  "Two ways to enjoy dining",
  "Punjabi signature dishes",
  "Dining beyond the everyday",
  "Brar Buffet & Dhaba and Brar Catering locations",
  "Connect with Brar",
];

export default function AboutPage() {
  return (
    <main className="about-pdf-sequence" aria-label="About Brar">
      {pages.map((description, index) => {
        const number = String(index + 1).padStart(2, "0");
        return (
          <section className="about-pdf-page" key={number} aria-label={`About Brar page ${index + 1}`}>
            <Image
              src={`${base}/about-page-${number}.webp`}
              alt={description}
              fill
              priority={index === 0}
              loading={index === 0 ? "eager" : "lazy"}
              sizes="100vw"
              className="about-pdf-image"
            />
          </section>
        );
      })}
    </main>
  );
}

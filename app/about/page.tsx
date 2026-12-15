const pageNumbers = Array.from({ length: 15 }, (_, index) => String(index + 1).padStart(2, "0"));

export default function AboutPage() {
  return (
    <main className="about-pdf-scroll" aria-label="About Brar Catering and Brar Buffet & Dhaba">
      {pageNumbers.map((number) => (
        <section
          key={number}
          className={`about-pdf-page ${Number(number) % 2 === 0 ? "about-pdf-page-ivory" : "about-pdf-page-wine"}`}
          aria-label={`About Brar PDF page ${number}`}
        >
          <img
            src={`/brar-buffet-dhaba/images/about/about-page-${number}.webp`}
            alt={`Brar Catering and Brar Buffet & Dhaba — About Us, page ${number}`}
            loading={Number(number) <= 2 ? "eager" : "lazy"}
            decoding="async"
          />
        </section>
      ))}
    </main>
  );
}

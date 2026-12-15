const pages = Array.from({ length: 15 }, (_, index) => {
  const number = String(index + 1).padStart(2, "0");
  return {
    number,
    src: `/images/about/about-page-${number}.webp`,
    tone: [1, 5, 8, 13].includes(index + 1) ? "wine" : "ivory"
  };
});

export default function AboutPage() {
  return (
    <div className="about-pdf-scroll" aria-label="Brar Catering and Brar Buffet & Dhaba About Us presentation">
      {pages.map((page) => (
        <section
          key={page.number}
          className={`about-pdf-page ${page.tone === "wine" ? "about-pdf-page-wine" : "about-pdf-page-ivory"}`}
          aria-label={`About Us page ${Number(page.number)} of 15`}
        >
          <img
            src={page.src}
            alt={`Brar Catering and Brar Buffet & Dhaba About Us — original PDF page ${Number(page.number)} of 15`}
            loading={page.number === "01" ? "eager" : "lazy"}
            decoding="async"
            draggable={false}
          />
        </section>
      ))}
    </div>
  );
}
import Image from "next/image";

const base = "/brar-buffet-dhaba/images";

export default function AboutPage() {
  return (
    <main className="about-page">
      <section className="about-intro">
        <div className="about-intro-copy">
          <p className="eyebrow">ABOUT US · MOHALI, PUNJAB</p>
          <h1>Good food.<br /><em>Good company.</em></h1>
          <p className="about-lead">A story of hospitality, flavour and tradition.</p>
          <p>Brar Catering was founded in 1997. Today, Brar Buffet & Dhaba brings together pure-vegetarian buffet dining and a relaxed dhaba experience across two outlets in Mohali.</p>
          <p className="about-signoff">Serving Trust, Taste &amp; Tradition.</p>
        </div>
        <div className="about-intro-photo">
          <Image src={`${base}/interior-01.webp`} alt="Brar restaurant interior" fill priority sizes="(max-width: 800px) 100vw, 52vw" />
        </div>
      </section>

      <section className="about-detail about-detail-ivory">
        <div className="about-detail-copy">
          <p className="eyebrow">BRAR CATERING</p>
          <h2>Hospitality at the heart of every gathering.</h2>
          <p>From a welcoming meal with family to a larger celebration, our focus is on generous food, warm service and an experience that brings people together.</p>
          <p>Our catering roots and restaurant experience come together in one simple promise: thoughtful hospitality, every time.</p>
        </div>
        <div className="about-detail-photo about-photo-wide">
          <Image src={`${base}/brar-food-momos-landscape.webp`} alt="A freshly prepared Brar vegetarian dish" fill sizes="(max-width: 800px) 100vw, 50vw" />
        </div>
      </section>

      <section className="about-detail about-detail-wine">
        <div className="about-detail-photo about-photo-tall">
          <Image src={`${base}/food-starter-portrait.webp`} alt="A signature vegetarian starter" fill sizes="(max-width: 800px) 100vw, 50vw" />
        </div>
        <div className="about-detail-copy">
          <p className="eyebrow eyebrow-light">TWO WAYS TO ENJOY</p>
          <h2>Unlimited buffet and à la carte dining.</h2>
          <p>Enjoy a freshly served spread of pure-vegetarian dishes at the buffet, or settle in for a traditional à la carte meal and choose your favourites.</p>
          <p className="about-signoff">Mohali · Chandigarh · Panchkula</p>
        </div>
      </section>

      <section className="about-outro">
        <div>
          <p className="eyebrow eyebrow-light">TWO OUTLETS · MOHALI</p>
          <h2>We look forward to<br />welcoming you.</h2>
        </div>
        <a className="button button-gold" href="/contact">Find a Brar outlet <span aria-hidden="true">↗</span></a>
      </section>
    </main>
  );
}

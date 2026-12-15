import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Utensils, Users, PartyPopper } from "lucide-react";

const photo = (src: string, alt: string, className = "") => (
  <div className={`home-photo ${className}`}>
    <Image src={src} alt={alt} fill sizes="(max-width: 800px) 100vw, 50vw" />
  </div>
);

export default function HomePage() {
  return (
    <>
      <section className="home-hero home-split">
        <div className="home-copy hero-copy">
          <p className="eyebrow">MOHALI · PUNJAB</p>
          <p className="home-kicker">A place for good food and good company</p>
          <h1>Serving Trust,<br/><em>Taste &amp; Tradition.</em></h1>
          <p className="home-description">A welcoming place for generous vegetarian food, relaxed family meals and celebrations worth sharing.</p>
          <div className="hero-actions">
            <Link href="/pricing" className="button button-burgundy">Explore the buffet <ArrowUpRight size={17}/></Link>
            <Link href="/about" className="text-link">Discover our story</Link>
          </div>
          <p className="home-location">MOHALI <span/> CHANDIGARH <span/> PANCHKULA</p>
        </div>
        {photo("/brar-buffet-dhaba/images/food-starter.webp", "Brar's freshly served buffet spread", "home-hero-photo")}
      </section>

      <section className="home-split home-story-block">
        {photo("/brar-buffet-dhaba/images/interior-01.webp", "The warm dining interior at Brar", "home-story-photo")}
        <div className="home-copy">
          <p className="eyebrow">WELCOME TO BRAR</p>
          <h2>Hospitality with<br/><em>a legacy.</em></h2>
          <p className="home-lead">A hospitality legacy shaped by one founder.</p>
          <p>Founded by Gurdarshan Singh Brar, Brar is rooted in Mohali and built around good food, thoughtful service and memorable experiences.</p>
          <Link href="/about" className="text-link">Explore our story <ArrowUpRight size={17}/></Link>
        </div>
      </section>

      <section className="home-split home-dining-block">
        <div className="home-copy">
          <p className="eyebrow">THE BRAR EXPERIENCE</p>
          <h2>Freshly served.<br/><em>Made to enjoy.</em></h2>
          <div className="home-feature-list">
            <article><Utensils/><div><h3>Pure-vegetarian buffet</h3><p>A generous spread of freshly served favourites for lunch and dinner.</p></div></article>
            <article><Users/><div><h3>À la carte dining</h3><p>Relax, choose your favourites and enjoy a traditional sit-down meal.</p></div></article>
          </div>
          <Link href="/pricing" className="button button-burgundy">View buffet details <ArrowUpRight size={17}/></Link>
        </div>
        {photo("/brar-buffet-dhaba/images/food-starter-portrait.webp", "A freshly prepared dish from the Brar menu", "home-dining-photo")}
      </section>

      <section className="home-gather-section">
        <div className="home-section-heading">
          <p className="eyebrow">BEYOND THE EVERYDAY</p>
          <h2>Make room for<br/><em>togetherness.</em></h2>
          <p>Good food makes every gathering feel special.</p>
        </div>
        <div className="home-gallery">
          <article>{photo("/brar-buffet-dhaba/images/interior-01.webp", "Brar restaurant dining room")}<h3>Family get-togethers</h3><p>Warm tables for every generation.</p></article>
          <article>{photo("/brar-buffet-dhaba/images/food-starter.webp", "Brar buffet spread")}<h3>Birthday celebrations</h3><p>Celebrate with family and friends.</p></article>
          <article>{photo("/brar-buffet-dhaba/images/brar-food-momos-landscape.webp", "Food served at Brar")}<h3>Kitty parties</h3><p>Easy, sociable gatherings with friends.</p></article>
        </div>
        <Link href="/contact" className="text-link">Plan your visit <ArrowUpRight size={17}/></Link>
      </section>

      <section className="home-cta">
        <p className="eyebrow">TWO OUTLETS · MOHALI</p>
        <h2>We look forward<br/>to welcoming you.</h2>
        <Link href="/contact" className="button button-gold">Find a Brar outlet <ArrowUpRight size={17}/></Link>
      </section>
    </>
  );
}

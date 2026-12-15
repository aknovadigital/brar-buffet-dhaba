import Link from "next/link";
import { ArrowDown, ArrowUpRight, Utensils, Users, Sparkles } from "lucide-react";

export default function HomePage() {
  return <>
    <section className="home-hero">
      <div className="hero-copy">
        <p className="eyebrow">MOHALI · PUNJAB</p>
        <p className="hero-kicker">A place for good food and good company</p>
        <h1>Serving Trust,<br/><em>Taste & Tradition.</em></h1>
        <p className="hero-description">Pure-vegetarian buffet and à la carte dining, made for everyday meals, family gatherings and celebrations.</p>
        <div className="hero-actions"><Link href="/pricing" className="button button-gold">Explore dining <ArrowUpRight size={16}/></Link><Link href="/about" className="text-link text-link-light">Discover our story</Link></div>
        <div className="hero-location">MOHALI <span/> CHANDIGARH <span/> PANCHKULA</div>
      </div>
      <div className="hero-visual" role="img" aria-label="Food and dining experience at Brar Buffet & Dhaba">
        <div className="hero-visual-note"><span>BRAR BUFFET & DHABA</span><strong>Good food. Warm company.</strong></div>
      </div>
      <a href="#welcome" className="scroll-cue"><ArrowDown size={15}/> SCROLL TO EXPLORE</a>
    </section>

    <section className="welcome-section section-pad" id="welcome">
      <div className="welcome-intro"><p className="eyebrow">WELCOME TO BRAR</p><h2>Hospitality with<br/><em>a legacy.</em></h2></div>
      <div className="welcome-copy"><p className="lead">A hospitality legacy shaped by one founder.</p><p>Founded by Gurdarshan Singh Brar, Brar is rooted in Mohali and built around good food, thoughtful service and memorable experiences.</p><Link href="/about" className="text-link">Explore our story <ArrowUpRight size={16}/></Link></div>
    </section>

    <section className="experience-section">
      <div className="experience-image" role="img" aria-label="Restaurant buffet experience"><div className="image-caption">MADE FOR SHARING</div></div>
      <div className="experience-copy">
        <p className="eyebrow eyebrow-light">THE BRAR EXPERIENCE</p><h2>Two ways to<br/><em>enjoy.</em></h2>
        <div className="experience-options">
          <div><Utensils/><h3>Unlimited buffet</h3><p>Enjoy a freshly served spread of pure-vegetarian dishes.</p></div>
          <div><Sparkles/><h3>À la carte dining</h3><p>A traditional sit-down meal, with the freedom to choose your favourites.</p></div>
        </div>
        <Link href="/pricing" className="button button-outline-light">View pricing <ArrowUpRight size={16}/></Link>
      </div>
    </section>


    <section className="photo-gallery section-pad">
      <div className="gallery-heading"><div><p className="eyebrow">A TASTE OF BRAR</p><h2>Good food, <em>beautiful moments.</em></h2></div><p>From our dining spaces to the dishes we love serving, every visit is made to be enjoyed together.</p></div>
      <div className="gallery-grid">
        <figure className="gallery-tile gallery-tall"><div className="gallery-photo gallery-interior-two"/><figcaption>Warm spaces to gather</figcaption></figure>
        <figure className="gallery-tile"><div className="gallery-photo gallery-food-starter"/><figcaption>Freshly served favourites</figcaption></figure>
        <figure className="gallery-tile"><div className="gallery-photo gallery-interior-three"/><figcaption>Made for celebrations</figcaption></figure>
        <figure className="gallery-tile gallery-wide"><div className="gallery-photo gallery-interior-four"/><figcaption>The Brar dining experience</figcaption></figure>
      </div>
    </section>

    <section className="gather-section section-pad">
      <div className="gather-heading"><p className="eyebrow">BEYOND THE EVERYDAY</p><h2>Make room for<br/><em>togetherness.</em></h2></div>
      <div className="gather-grid">
        <article><Users/><h3>Birthday parties</h3><p>Celebrate with family and friends.</p></article>
        <article><Sparkles/><h3>Kitty parties</h3><p>Easy, sociable gatherings with friends.</p></article>
        <article><Utensils/><h3>Family get-togethers</h3><p>Warm tables for every generation.</p></article>
      </div>
      <Link href="/contact" className="text-link">Plan your visit <ArrowUpRight size={16}/></Link>
    </section>

    <section className="home-cta"><p className="eyebrow eyebrow-light">TWO OUTLETS · MOHALI</p><h2>We look forward<br/>to welcoming you.</h2><Link href="/contact" className="button button-gold">Find a Brar outlet <ArrowUpRight size={16}/></Link></section>
  </>;
}
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Utensils, Users, MessageCircle } from "lucide-react";

const buffetMessage = encodeURIComponent("Hello, I would like to know more about the ₹378 unlimited buffet at Brar Buffet & Dhaba.");
const alaCarteMessage = encodeURIComponent("Hello, I would like to know more about à la carte dining at Brar Buffet & Dhaba.");

const base = "/images";
function Photo({src,alt,className=""}:{src:string;alt:string;className?:string}) {
  return <div className={`home-photo ${className}`}><Image unoptimized src={src.startsWith("https://") ? src : `${base}/${src}`} alt={alt} fill sizes="(max-width: 800px) 100vw, 52vw" /></div>;
}

export default function HomePage() {
  return <>
    <section className="brar-hero">
      <div className="brar-hero-copy">
        <p className="eyebrow">MOHALI · PUNJAB</p>
        <p className="brar-hero-kicker">A place for good food and good company</p>
        <h1>Serving Trust,<br/><em>Taste &amp; Tradition.</em></h1>
        <p className="brar-hero-description">A welcoming place for generous vegetarian food, relaxed family meals and celebrations worth sharing.</p>
        <div className="hero-actions">
          <Link href="#buffet" className="button button-burgundy">Explore the buffet <ArrowUpRight size={17}/></Link>
          <Link href="/about" className="text-link">Discover our story</Link>
        </div>
        <p className="brar-hero-locations">MOHALI <span/> CHANDIGARH <span/> PANCHKULA</p>
      </div>
      <Photo src="brar-entrance.webp" alt="The Brar Buffet & Dhaba main entrance and sign" className="brar-hero-image"/>
    </section>

    <section className="brar-story-split">
      <Photo src="interior-01.webp" alt="Wide view of the Brar dining room" className="brar-story-image"/>
      <div className="brar-story-copy">
        <p className="eyebrow">WELCOME TO BRAR</p>
        <h2>Hospitality with<br/><em>a legacy.</em></h2>
        <p className="brar-lead">A hospitality legacy shaped by one founder.</p>
        <p>Founded by Gurdarshan Singh Brar, Brar is rooted in Mohali and built around good food, thoughtful service and memorable experiences.</p>
        <Link href="/about" className="text-link">Explore our story <ArrowUpRight size={17}/></Link>
      </div>
    </section>

    <section className="brar-experience-split">
      <div className="brar-experience-copy">
        <p className="eyebrow eyebrow-light">THE BRAR EXPERIENCE</p>
        <h2>Freshly served.<br/><em>Made to enjoy.</em></h2>
        <div className="home-feature-list">
          <article><Utensils/><div><h3>Pure-vegetarian buffet</h3><p>A generous spread of freshly served favourites for lunch and dinner.</p></div></article>
          <article><Users/><div><h3>À la carte dining</h3><p>Relax, choose your favourites and enjoy a traditional sit-down meal.</p></div></article>
        </div>
        <Link href="#buffet" className="button button-gold">View buffet details <ArrowUpRight size={17}/></Link>
      </div>
      <figure className="home-photo brar-experience-image">
        <Image unoptimized src="/images/restaurant-buffet.webp" alt="Illustration of a vegetarian buffet beside set dining tables in a warmly lit restaurant" fill sizes="(max-width: 800px) 100vw, 50vw" />
        <figcaption>AI illustration</figcaption>
      </figure>
    </section>

    <section id="buffet" className="home-buffet-pricing section-pad">
      <p className="eyebrow">DINING AT BRAR</p><h2>Two ways to enjoy.</h2><p>Choose the dining experience that feels right for you.</p>
      <div className="pricing-grid">
      <article className="price-card featured"><p className="eyebrow eyebrow-light">PURE VEGETARIAN · LUNCH & DINNER</p><h2>Unlimited<br/>buffet</h2><div className="price-amount"><span>₹</span>378</div><p className="price-note">Enjoy an unlimited pure-vegetarian buffet.</p><a className="button button-gold" href={`https://wa.me/919876512117?text=${buffetMessage}`} target="_blank" rel="noreferrer">Ask about buffet <MessageCircle size={16}/></a></article>
      <article className="price-card"><p className="eyebrow">DINE AT YOUR PACE</p><h2>À la carte<br/>dining</h2><p className="ala-carte-copy">A traditional sit-down meal. Choose what you like and enjoy it at your own pace.</p><p className="price-note">Contact our team for dining enquiries.</p><a className="button button-burgundy" href={`https://wa.me/919876512117?text=${alaCarteMessage}`} target="_blank" rel="noreferrer">Enquire on WhatsApp <ArrowUpRight size={16}/></a></article>
    </div>
    </section>

    <section className="brar-gather">
      <div className="brar-gather-heading">
        <div><p className="eyebrow">BEYOND THE EVERYDAY</p><h2>Make room for<br/><em>togetherness.</em></h2></div>
        <p>Good food makes every gathering feel special — from family get-togethers to birthdays and kitty parties.</p>
      </div>
      <div className="brar-gather-grid">
        <article><Photo src="https://images.pexels.com/photos/8818741/pexels-photo-8818741.jpeg?w=1000" alt="Illustrative stock photo of a family gathering"/><h3>Family get-togethers</h3><p>Warm tables for every generation.</p></article>
        <article><Photo src="https://images.pexels.com/photos/7180895/pexels-photo-7180895.jpeg?w=1000" alt="Illustrative stock photo of a birthday celebration"/><h3>Birthday celebrations</h3><p>Celebrate with family and friends.</p></article>
        <article><Photo src="https://images.pexels.com/photos/16583022/pexels-photo-16583022.jpeg?w=1000" alt="Illustrative stock photo of women celebrating together"/><h3>Kitty parties</h3><p>Easy, sociable gatherings with friends.</p></article>
      </div>
      <Link href="#outlets" className="text-link">Plan your visit <ArrowUpRight size={17}/></Link>
    </section>

    <section className="brar-visit-cta">
      <p className="eyebrow eyebrow-light">TWO OUTLETS · MOHALI</p>
      <h2>We look forward<br/>to welcoming you.</h2>
      <Link href="#outlets" className="button button-gold">Find a Brar outlet <ArrowUpRight size={17}/></Link>
    </section>
  </>;
}

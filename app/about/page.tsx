import Image from "next/image";

export const metadata = {
  title: "Our Story | Brar Buffet & Dhaba, Mohali",
  description: "Discover Brar’s pure-vegetarian restaurants in Mohali, with an unlimited lunch and dinner buffet, à la carte dining and Punjabi favourites.",
};

function Photo({ src, alt, position = "center" }: { src: string; alt: string; position?: string }) {
  return <div className="about-photo"><Image src={src} alt={alt} fill sizes="(max-width: 800px) 100vw, 50vw" style={{objectPosition:position}} /></div>;
}
function Eyebrow({children}:{children:React.ReactNode}) { return <p className="eyebrow">{children}</p>; }
function Split({id,eyebrow,title,children,src,alt,reverse=false,tone="ivory"}:{
  id?:string; eyebrow:string; title:React.ReactNode; children:React.ReactNode; src:string; alt:string; reverse?:boolean; tone?:"ivory"|"wine"
}) {
  return <section id={id} className={`about-split about-${tone} ${reverse?"about-reverse":""}`}>
    <div className="about-copy"><Eyebrow>{eyebrow}</Eyebrow><h2>{title}</h2>{children}</div>
    <Photo src={src} alt={alt}/>
  </section>;
}

export default function AboutPage() {
  return <div className="about-page">
    <section className="about-cover">
      <div className="about-cover-copy">
        <Eyebrow>OUR STORY · MOHALI, PUNJAB</Eyebrow>
        <h1>Brar Buffet<br/><em>&amp; Dhaba</em></h1>
        <div className="about-brand-pair">
          <article><span>LUNCH &amp; DINNER</span><h2>Unlimited buffet</h2><p>Pure vegetarian · ₹378</p></article>
          <article><span>TABLE SERVICE</span><h2>À la carte</h2><p>Punjabi favourites to share</p></article>
        </div>
        <p className="about-region">MOHALI · SECTOR 61 &amp; SECTOR 60</p>
      </div>
      <Photo src="/images/brar-starter.webp" alt="A vegetarian starter served with two chutneys"/>
    </section>

    <Split id="story" eyebrow="OUR ROOTS" title="At home in Mohali" src="/images/about-2.webp" alt="The dining room at Brar Buffet & Dhaba" reverse>
      <p>Gurdarshan Singh Brar founded Brar Buffet &amp; Dhaba in Mohali. Today, we welcome guests to two pure-vegetarian restaurants in Sector 61 and Sector 60.</p>
      <p>For us, the best part of a Punjabi meal is passing dishes around the table. Someone orders an extra parantha, everyone has a favourite paneer dish, and there’s always room for hot gulab jamun.</p>
    </Split>

    <Split id="restaurant" eyebrow="LUNCH &amp; DINNER" title="The unlimited buffet" src="/images/food-rice-bowl.webp" alt="A bowl of vegetable rice topped with herbs" tone="wine">
      <p className="about-lead">Our pure-vegetarian buffet is ₹378.</p>
      <p>Start with a little of whatever catches your eye. Try a new combination, return for another helping of your favourites and take your time over lunch or dinner.</p>
      <a className="text-link" href="/#buffet">View buffet details →</a>
    </Split>

    <Split eyebrow="À LA CARTE" title="A meal to share" src="/images/food-momos.webp" alt="Steamed momos with chilli dipping sauce" reverse>
      <p>Choose a few dishes for the table and we’ll serve them at your seat. Try dal makhani with a stuffed tandoori parantha, or share a kadhai paneer with friends.</p>
      <p>From a quiet lunch for two to a family birthday dinner, our dining rooms give you space to settle in and catch up.</p>
    </Split>

    <Split eyebrow="FROM OUR KITCHEN" title="Punjabi favourites" src="/images/food-rice-close.webp" alt="A close look at fragrant rice with fresh herbs" tone="wine">
      <ul className="about-dish-list">
        <li>Dal Makhani</li>
        <li>Paneer Tikka Butter Masala</li>
        <li>Kadhai Paneer</li>
        <li>Sarson Ka Saag</li>
        <li>Stuffed Tandoori Paranthas — Aloo, Gobhi or Paneer</li>
        <li>Hot Gulab Jamun</li>
      </ul>
    </Split>

    <section id="locations" className="about-wide about-locations">
      <Eyebrow>VISIT US</Eyebrow><h2>Our Mohali restaurants</h2>
      <div className="about-location-grid">
        <article><span>DINE-IN OUTLET · SECTOR 61</span><h3>Brar Buffet &amp; Dhaba</h3><p>SCF 108, Phase 7, Sector 61, Mohali, Punjab 160062. Near Axis Bank.</p><a href="tel:+919876512117">+91 98765 12117</a></article>
        <article><span>DINE-IN OUTLET · SECTOR 60</span><h3>Brar Buffet &amp; Dhaba</h3><p>SCO 50–51, Ground &amp; First Floor, Phase 3B2, Sector 60, Mohali, Punjab 160059. Near Axis Bank.</p><a href="tel:+919814602117">+91 98146 02117</a></article>
      </div>
    </section>


  </div>;
}

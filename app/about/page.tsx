import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const imageBase = "/brar-buffet-dhaba/images";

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
  return <main className="about-page">
    <section className="about-cover">
      <div className="about-cover-copy">
        <Eyebrow>ABOUT US · MOHALI, PUNJAB</Eyebrow>
        <h1>Serving Trust,<br/><em>Taste &amp; Tradition.</em></h1>
        <div className="about-brand-pair">
          <article><span>FULL-SERVICE CATERING</span><h2>Brar Catering</h2><p>Founded 1997</p></article>
          <article><span>PURE-VEGETARIAN DINING</span><h2>Brar Buffet &amp; Dhaba</h2><p>Two outlets in Mohali</p></article>
        </div>
        <p className="about-region">Mohali · Chandigarh · Panchkula</p>
      </div>
      <Photo src={`${imageBase}/pdf-buffet-spread.webp`} alt="Buffet spread photographed for the original Brar brochure"/>
    </section>

    <Split id="story" eyebrow="OUR STORY" title={<>A hospitality legacy shaped<br/>by one founder</>} src={`${imageBase}/interior-01.webp`} alt="Wide view of the Brar dining room">
      <p className="about-lead">Brar was founded by Gurdarshan Singh Brar, whose commitment to good food, thoughtful service and memorable experiences shapes both businesses today.</p>
      <p>Two distinct hospitality businesses, rooted in Mohali and serving the Tricity.</p>
    </Split>

    <section className="about-wide about-paper">
      <Eyebrow>OUR JOURNEY</Eyebrow><h2>Since 1997, one kitchen at a time</h2>
      <div className="about-timeline">
        <article><strong>1997</strong><h3>Where it began</h3><p>Catering started at SCF-22, Phase 5, Mohali, founded by Gurdarshan Singh Brar.</p></article>
        <article><strong>Tricity</strong><h3>Where we serve</h3><p>Serving Mohali, Chandigarh and Panchkula with catering for weddings, corporate gatherings and private parties.</p></article>
        <article><strong>Two</strong><h3>Two distinct brands</h3><p>Brar Catering and Brar Buffet &amp; Dhaba, each with its own identity and one shared founder.</p></article>
      </div>
    </section>

    <section className="about-split about-wine about-reverse">
      <div className="about-copy"><Eyebrow>OUR PHILOSOPHY</Eyebrow><h2>The principles behind every plate</h2>
        <div className="about-principles">
          <article><h3>Fresh ingredients</h3><p>Fresh ingredients sit at the heart of every dish we prepare and serve.</p></article>
          <article><h3>Strict hygiene standards</h3><p>Hygiene is treated as a standard in every kitchen, every event and every service.</p></article>
          <article><h3>Thoughtful planning and execution</h3><p>Each event and service is planned in detail before the first guest arrives.</p></article>
          <article><h3>Customisable menus, fair pricing</h3><p>Menus are shaped around your guests, with competitive, value-conscious pricing.</p></article>
        </div>
      </div>
      <Photo src={`${imageBase}/food-momos.webp`} alt="Freshly prepared momos from Brar"/>
    </section>

    <Split id="catering" eyebrow="SECTION · CATERING" title={<>Brar Catering</>} src={`${imageBase}/interior-01.webp`} alt="Brar hospitality and service">
      <p className="about-lead">Our full-service catering brand, founded by Gurdarshan Singh Brar in 1997 at SCF-22, Phase 5, Mohali.</p>
    </Split>

    <section className="about-wide about-paper">
      <Eyebrow>CATERING</Eyebrow><h2>Catering for every occasion</h2>
      <div className="about-cards-three">
        <article><h3>Weddings</h3><p>Full wedding menus, styled food stations and service planned around the celebration.</p></article>
        <article><h3>Corporate gatherings</h3><p>Dependable catering for meetings, launches and corporate dinners, executed to schedule.</p></article>
        <article><h3>Private parties</h3><p>Birthdays, family functions and private celebrations, catered to your own guest list.</p></article>
      </div>
      <div className="about-minimum"><strong>100</strong><p>Guests is the minimum for a catering order.<br/>Capacity scales from intimate gatherings to weddings with thousands of guests.</p></div>
    </section>

    <Split eyebrow="CUISINES" title={<>A world of cuisines,<br/>customised for you</>} src={`${imageBase}/brar-food-momos-landscape.webp`} alt="Food selection from the Brar brochure" reverse>
      <ul className="about-cuisine-list"><li>Punjabi</li><li>Mughlai</li><li>Chinese</li><li>Thai</li><li>Italian</li></ul>
      <p>Every menu is customisable, so the mix suits your guests and your occasion.</p>
    </Split>

    <section className="about-split about-wine about-reverse">
      <div className="about-copy"><Eyebrow>EXPERIENCE</Eyebrow><h2>More than a buffet</h2><p className="about-lead">Interactive stations bring the kitchen to your guests.</p>
        <ul className="about-list"><li>Live pasta station</li><li>Sizzling wok station</li><li>Chaat station</li><li>Hot jalebi station</li><li>Mocktail bars</li><li>Food layout design</li><li>Optional DJs and jugglers</li></ul>
      </div>
      <Photo src={`${imageBase}/pdf-buffet-spread.webp`} alt="The original Brar brochure buffet spread"/>
    </section>

    <section className="about-wide about-paper">
      <Eyebrow>OUR APPROACH</Eyebrow><h2>Planned with care, from first call to final plate</h2>
      <div className="about-cards-four">
        <article><h3>Plan ahead</h3><p>Pre-planned execution, with food layout and service mapped out before the event.</p></article>
        <article><h3>Prepare fresh</h3><p>Fresh preparation, with hygiene kept at the centre of every stage.</p></article>
        <article><h3>Coordinate</h3><p>Service coordination that keeps stations, staff and guests moving together.</p></article>
        <article><h3>Price with care</h3><p>Value-conscious planning that makes quality catering practical.</p></article>
      </div>
      <p className="about-banner">Every event is planned around your guests, your venue and your budget.</p>
    </section>

    <Split id="restaurant" eyebrow="SECTION · RESTAURANT" title={<>Brar Buffet &amp; Dhaba</>} src={`${imageBase}/interior-01.webp`} alt="Brar Buffet and Dhaba restaurant interior">
      <p className="about-lead">Our restaurant brand, with two dine-in outlets in Mohali, serving a pure-vegetarian buffet and à la carte dining.</p>
      <p>Two dine-in outlets in Mohali: Sector 61 and Sector 60.</p>
    </Split>

    <section className="about-split about-wine about-reverse">
      <div className="about-copy"><Eyebrow>DINING MODEL</Eyebrow><h2>Two ways to enjoy</h2>
        <div className="about-principles two">
          <article><h3>Unlimited buffet</h3><span>Pure-vegetarian lunch and dinner</span><p>Eat as much as you like from a wide, freshly served spread of pure-vegetarian dishes.</p></article>
          <article><h3>À la carte dining</h3><span>Order from the menu, your way</span><p>A traditional sit-down meal, choose what you like and enjoy it at your own pace.</p></article>
        </div>
      </div>
      <Photo src={`${imageBase}/food-dal.webp`} alt="Freshly served vegetarian dal from Brar"/>
    </section>

    <Split eyebrow="SIGNATURE DISHES" title={<>Punjabi favourites</>} src={`${imageBase}/food-rice.webp`} alt="A freshly prepared rice dish from Brar">
      <ul className="about-dish-list"><li>Dal Makhani</li><li>Paneer Tikka Butter Masala</li><li>Kadhai Paneer</li><li>Sarson Ka Saag</li><li>Stuffed Tandoori Paranthas: Aloo, Gobhi and Paneer</li><li>Hot Gulab Jamun</li></ul>
    </Split>

    <section className="about-wide about-paper">
      <Eyebrow>DINING BEYOND THE EVERYDAY</Eyebrow><h2>Beyond the everyday</h2>
      <div className="about-cards-three">
        <article><h3>Dine-in</h3><p>Relaxed meals at our Mohali outlets.</p></article>
        <article><h3>Takeaway</h3><p>Pack up your favourites to enjoy at home.</p></article>
        <article><h3>Online delivery</h3><p>Order your favourites for delivery.</p></article>
        <article><h3>Birthday parties</h3><p>Celebrate with family and friends.</p></article>
        <article><h3>Kitty parties</h3><p>Easy, sociable gatherings with friends.</p></article>
        <article><h3>Family get-togethers</h3><p>Warm tables for every generation.</p></article>
      </div>
    </section>

    <section id="locations" className="about-wide about-locations">
      <Eyebrow>VISIT US</Eyebrow><h2>Our locations</h2>
      <div className="about-location-grid">
        <article><span>DINE-IN OUTLET · SECTOR 61</span><h3>Brar Buffet &amp; Dhaba</h3><p>SCF 108, Phase 7, Sector 61, Mohali, Punjab 160062. Near Axis Bank.</p><a href="tel:+919876512117">+91 98765 12117</a></article>
        <article><span>DINE-IN OUTLET · SECTOR 60</span><h3>Brar Buffet &amp; Dhaba</h3><p>SCO 50–51, Ground &amp; First Floor, Phase 3B2, Sector 60, Mohali, Punjab 160059. Near Axis Bank.</p><a href="tel:+919814602117">+91 98146 02117</a></article>
        <article><span>CATERING · PHASE 5</span><h3>Brar Catering</h3><p>SCF-22, Phase 5, Sector 59, Mohali, Punjab 160059.</p><a href="tel:+919814602117">+91 98146 02117</a><a href="tel:+919815611117">+91 98156 11117</a></article>
      </div>
    </section>

    <section className="about-outro">
      <div><Eyebrow>CONNECT</Eyebrow><h2>Connect with Brar</h2></div>
      <div className="about-connect-grid">
        <article><span>BRAR CATERING</span><p>SCF-22, Phase 5, Sector 59, Mohali, Punjab 160059</p><a href="tel:+919814602117">+91 98146 02117</a> / <a href="tel:+919815611117">+91 98156 11117</a></article>
        <article><span>BRAR BUFFET &amp; DHABA</span><p>SCF 108, Phase 7, Sector 61, Mohali, Punjab 160062</p><a href="tel:+919876512117">+91 98765 12117</a><p>SCO 50–51, Ground &amp; First Floor, Phase 3B2, Sector 60, Mohali, Punjab 160059</p><a href="tel:+919814602117">+91 98146 02117</a></article>
      </div>
      <blockquote>Good food brings people together.</blockquote>
      <Link href="/contact" className="button button-gold">Contact Brar <ArrowUpRight size={17}/></Link>
    </section>
  </main>;
}

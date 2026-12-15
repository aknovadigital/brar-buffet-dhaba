import { ArrowDown } from "lucide-react";

type Page = {
  number: string;
  label: string;
  title: string;
  layout: string;
  tone?: string;
  visual?: string;
  imageLeft?: boolean;
  subtitle?: string;
  secondTitle?: string;
  secondSubtitle?: string;
  statement?: string;
  footer?: string;
  body?: string;
  bullets?: string[];
  columns?: string[][];
  cards?: string[][];
  stat?: string;
  statText?: string;
  note?: string;
  cuisines?: string[];
  extraTitle?: string;
  extra?: string;
  locations?: string[][];
  groups?: string[][];
};

const pages: Page[] = [
  {
    number: "01", label: "ABOUT US · MOHALI, PUNJAB", title: "Brar Catering", subtitle: "Full-service catering, founded 1997",
    secondTitle: "Brar Buffet & Dhaba", secondSubtitle: "Pure-vegetarian buffet and dhaba, two outlets in Mohali",
    statement: "Serving Trust, Taste & Tradition.", footer: "Mohali · Chandigarh · Panchkula", layout: "cover", tone: "wine", visual: "food"
  },
  {
    number: "02", label: "OUR STORY", title: "A hospitality legacy shaped by one founder",
    body: "Brar was founded by Gurdarshan Singh Brar, whose commitment to good food, thoughtful service and memorable experiences shapes both businesses today.",
    bullets: ["Two distinct hospitality businesses", "Rooted in Mohali and serving the Tricity"], layout: "split", visual: "interior"
  },
  {
    number: "03", label: "OUR JOURNEY", title: "Since 1997, one kitchen at a time", layout: "timeline",
    columns: [
      ["1997", "Where it began", "Catering started at SCF-22, Phase 5, Mohali, founded by Gurdarshan Singh Brar."],
      ["Tricity", "Where we serve", "Serving Mohali, Chandigarh and Panchkula with catering for weddings, corporate gatherings and private parties."],
      ["Two", "Two distinct brands", "Brar Catering and Brar Buffet & Dhaba, each with its own identity and one shared founder."]
    ]
  },
  {
    number: "04", imageLeft: true, label: "OUR PHILOSOPHY", title: "The principles behind every plate", layout: "principles", visual: "service",
    columns: [
      ["Fresh ingredients", "Fresh ingredients sit at the heart of every dish we prepare and serve."],
      ["Strict hygiene standards", "Hygiene is treated as a standard in every kitchen, every event and every service."],
      ["Thoughtful planning and execution", "Each event and service is planned in detail before the first guest arrives."],
      ["Customisable menus, fair pricing", "Menus are shaped around your guests, with competitive, value-conscious pricing."]
    ]
  },
  {
    number: "05", label: "SECTION · CATERING", title: "Brar Catering",
    body: "Our full-service catering brand, founded by Gurdarshan Singh Brar in 1997 at SCF-22, Phase 5, Mohali.", layout: "brand", tone: "wine", visual: "catering"
  },
  {
    number: "06", label: "CATERING", title: "Catering for every occasion", layout: "cards",
    cards: [
      ["Weddings", "Full wedding menus, styled food stations and service planned around the celebration."],
      ["Corporate gatherings", "Dependable catering for meetings, launches and corporate dinners, executed to schedule."],
      ["Private parties", "Birthdays, family functions and private celebrations, catered to your own guest list."]
    ],
    stat: "100", statText: "guests is the minimum for a catering order",
    note: "Capacity scales from intimate gatherings to weddings with thousands of guests."
  },
  {
    number: "07", imageLeft: true, label: "CUISINES", title: "A world of cuisines, customised for you",
    cuisines: ["Punjabi", "Mughlai", "Chinese", "Thai", "Italian"],
    note: "Every menu is customisable, so the mix suits your guests and your occasion.", layout: "list", visual: "food-detail"
  },
  {
    number: "08", label: "EXPERIENCE", title: "More than a buffet",
    body: "Interactive stations bring the kitchen to your guests.",
    bullets: ["Live pasta station", "Sizzling wok station", "Chaat station", "Hot jalebi station", "Mocktail bars", "Food layout design", "Optional DJs and jugglers"],
    layout: "brand", tone: "wine", visual: "buffet"
  },
  {
    number: "09", label: "OUR APPROACH", title: "Planned with care, from first call to final plate", layout: "approach",
    columns: [
      ["Plan ahead", "Pre-planned execution, with food layout and service mapped out before the event."],
      ["Prepare fresh", "Fresh preparation, with hygiene kept at the centre of every stage."],
      ["Coordinate", "Service coordination that keeps stations, staff and guests moving together."],
      ["Price with care", "Value-conscious planning that makes quality catering practical."]
    ],
    note: "Every event is planned around your guests, your venue and your budget."
  },
  {
    number: "10", imageLeft: true, label: "SECTION · RESTAURANT", title: "Brar Buffet & Dhaba",
    body: "Our restaurant brand, with two dine-in outlets in Mohali, serving a pure-vegetarian buffet and à la carte dining.",
    extraTitle: "Two dine-in outlets in Mohali", extra: "Sector 61 and Sector 60", layout: "brand-light", visual: "restaurant"
  },
  {
    number: "11", label: "DINING MODEL", title: "Two ways to enjoy", layout: "two-column",
    columns: [
      ["Unlimited buffet", "Pure-vegetarian lunch and dinner", "Eat as much as you like from a wide, freshly served spread of pure-vegetarian dishes."],
      ["À la carte dining", "Order from the menu, your way", "A traditional sit-down meal, choose what you like and enjoy it at your own pace."]
    ]
  },
  {
    number: "12", imageLeft: true, label: "SIGNATURE DISHES", title: "Punjabi favourites", layout: "split-list", visual: "dish",
    bullets: ["Dal Makhani", "Paneer Tikka Butter Masala", "Kadhai Paneer", "Sarson Ka Saag", "Stuffed Tandoori Paranthas: Aloo, Gobhi and Paneer", "Hot Gulab Jamun"]
  },
  {
    number: "13", label: "DINING BEYOND THE EVERYDAY", title: "Beyond the everyday", layout: "brand", tone: "wine", visual: "dining",
    columns: [
      ["Dine-in", "Relaxed meals at our Mohali outlets"],
      ["Takeaway", "Pack up your favourites to enjoy at home"],
      ["Online delivery", "Order your favourites for delivery"],
      ["Birthday parties", "Celebrate with family and friends"],
      ["Kitty parties", "Easy, sociable gatherings with friends"],
      ["Family get-togethers", "Warm tables for every generation"]
    ]
  },
  {
    number: "14", label: "VISIT US", title: "Our locations", layout: "locations",
    locations: [
      ["DINE-IN OUTLET · SECTOR 61", "Brar Buffet & Dhaba", "SCF 108, Phase 7, Sector 61, Mohali, Punjab 160062. Near Axis Bank.", "+91 98765 12117"],
      ["DINE-IN OUTLET · SECTOR 60", "Brar Buffet & Dhaba", "SCO 50–51, Ground & First Floor, Phase 3B2, Sector 60, Mohali, Punjab 160059. Near Axis Bank.", "+91 98146 02117"],
      ["CATERING · PHASE 5", "Brar Catering", "SCF-22, Phase 5, Sector 59, Mohali, Punjab 160059.", "+91 98146 02117 · +91 98156 11117"]
    ]
  },
  {
    number: "15", label: "CONNECT", title: "Connect with Brar", layout: "connect", tone: "wine",
    groups: [
      ["BRAR CATERING", "SCF-22, Phase 5, Sector 59, Mohali, Punjab 160059", "+91 98146 02117 / +91 98156 11117"],
      ["BRAR BUFFET & DHABA", "SCF 108, Phase 7, Sector 61, Mohali, Punjab 160062", "+91 98765 12117"],
      ["BRAR BUFFET & DHABA", "SCO 50–51, Ground & First Floor, Phase 3B2, Sector 60, Mohali, Punjab 160059", "+91 98146 02117"]
    ],
    statement: "Good food brings people together."
  }
];

// Temporary photo references are deliberately isolated here so the client's originals
// can replace them in one place once the archive images have been copied into /public.
function PhotoPanel({ kind }: { kind: string }) {
  const images: Record<string, string> = {
    food: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1500&q=85",
    interior: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=85",
    service: "https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=1200&q=85",
    catering: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1200&q=85",
    "food-detail": "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1200&q=85",
    buffet: "https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=1200&q=85",
    restaurant: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=85",
    dish: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=1200&q=85",
    dining: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1200&q=85"
  };
  return <div className="about-photo" role="img" aria-label="Restaurant and food photography" style={{ backgroundImage: `url("${images[kind] || images.food}")` }} />;
}

function PageContent({ page }: { page: Page }) {
  return <>
    <div className="about-page-topline"><span>{page.label}</span><span>BRAR · {page.number} / 15</span></div>

    {page.layout === "cover" && <div className="about-cover-copy">
      <div><h2>{page.title}</h2><p>{page.subtitle}</p></div>
      <div><h2>{page.secondTitle}</h2><p>{page.secondSubtitle}</p></div>
      <blockquote>{page.statement}</blockquote><span className="about-page-footer">{page.footer}</span>
    </div>}

    {page.layout === "split" && <div className="about-copy-panel">
      <div><p className="eyebrow">{page.label}</p><h2>{page.title}</h2></div>
      <p>{page.body}</p><ul>{page.bullets?.map(item => <li key={item}>{item}</li>)}</ul>
    </div>}

    {page.layout === "timeline" && <div className="about-wide-copy"><h2>{page.title}</h2><div className="about-column-grid three">{page.columns?.map(col => <article key={col[0]}><strong className="large-serif">{col[0]}</strong><h3>{col[1]}</h3><p>{col[2]}</p></article>)}</div></div>}

    {page.layout === "principles" && <div className="about-copy-panel"><h2>{page.title}</h2><div className="about-column-grid two">{page.columns?.map(col => <article key={col[0]}><h3>{col[0]}</h3><p>{col[1]}</p></article>)}</div></div>}

    {page.layout === "brand" && <div className="about-copy-panel brand-panel">
      <h2>{page.title}</h2>{page.body && <p>{page.body}</p>}
      {page.bullets && <ul>{page.bullets.map(item => <li key={item}>{item}</li>)}</ul>}
      {page.columns && <div className="about-column-grid two compact-grid">{page.columns.map(col => <article key={col[0]}><h3>{col[0]}</h3><p>{col[1]}</p></article>)}</div>}
      {page.extraTitle && <div className="about-rule"><strong>{page.extraTitle}</strong><span>{page.extra}</span></div>}
    </div>}

    {page.layout === "cards" && <div className="about-wide-copy"><h2>{page.title}</h2>
      <div className="about-column-grid three">{page.cards?.map(card => <article className="soft-card" key={card[0]}><h3>{card[0]}</h3><p>{card[1]}</p></article>)}</div>
      <div className="about-stat"><strong>{page.stat}</strong><span>{page.statText}</span><p>{page.note}</p></div>
    </div>}

    {page.layout === "list" && <div className="about-copy-panel"><h2>{page.title}</h2><div className="cuisine-list">{page.cuisines?.map(cuisine => <span key={cuisine}>{cuisine}</span>)}</div><p>{page.note}</p></div>}

    {page.layout === "approach" && <div className="about-wide-copy"><h2>{page.title}</h2>
      <div className="about-column-grid four">{page.columns?.map(col => <article key={col[0]}><h3>{col[0]}</h3><p>{col[1]}</p></article>)}</div>
      <div className="about-banner">{page.note}</div>
    </div>}

    {page.layout === "brand-light" && <div className="about-copy-panel"><h2>{page.title}</h2><p>{page.body}</p><div className="about-rule"><strong>{page.extraTitle}</strong><span>{page.extra}</span></div></div>}

    {page.layout === "two-column" && <div className="about-wide-copy"><h2>{page.title}</h2>
      <div className="about-column-grid two dining-model">{page.columns?.map(col => <article key={col[0]}><h3>{col[0]}</h3><strong>{col[1]}</strong><p>{col[2]}</p></article>)}</div>
    </div>}

    {page.layout === "split-list" && <div className="about-copy-panel"><h2>{page.title}</h2><ul className="dish-list">{page.bullets?.map(item => <li key={item}>{item}</li>)}</ul></div>}

    {page.layout === "locations" && <div className="about-wide-copy"><h2>{page.title}</h2>
      <div className="about-column-grid three">{page.locations?.map(loc => <article key={loc[0]}><span className="mini-label">{loc[0]}</span><h3>{loc[1]}</h3><p>{loc[2]}</p><strong>{loc[3]}</strong></article>)}</div>
    </div>}

    {page.layout === "connect" && <div className="about-copy-panel connect-panel"><h2>{page.title}</h2>
      <div className="about-column-grid three">{page.groups?.map(group => <article key={group.join("-")}><span className="mini-label">{group[0]}</span><p>{group[1]}</p><strong>{group[2]}</strong></article>)}</div>
      <blockquote>{page.statement}</blockquote>
    </div>}

    {page.visual && <PhotoPanel kind={page.visual}/>}
    <span className="about-page-number">{page.number}</span>
  </>;
}

export default function AboutPage() {
  return <div className="about-story">
    <div className="about-progress"><span>OUR STORY</span><span>15 PAGES</span></div>
    {pages.map(page => <section key={page.number} className={`about-slide ${page.layout} ${page.tone === "wine" ? "wine-slide" : "ivory-slide"} ${page.imageLeft ? "image-left" : ""}`}><PageContent page={page}/></section>)}
  </div>;
}
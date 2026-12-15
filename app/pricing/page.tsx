import Link from "next/link";
import { ArrowUpRight, MessageCircle } from "lucide-react";
const buffetMessage = encodeURIComponent("Hello, please share the latest buffet pricing and details for Brar Buffet & Dhaba.");
const alaCarteMessage = encodeURIComponent("Hello, please share the à la carte dining pricing for Brar Buffet & Dhaba.");
export default function PricingPage() {
  return <div className="inner-page">
    <section className="inner-hero"><p className="eyebrow">DINING AT BRAR</p><h1>Two ways to<br/><em>enjoy.</em></h1><p>Choose the dining experience that feels right for you.</p></section>
    <section className="pricing-grid section-pad">
      <article className="price-card featured"><p className="eyebrow eyebrow-light">PURE VEGETARIAN · LUNCH & DINNER</p><h2>Unlimited<br/>buffet</h2><div className="price-amount"><span>₹</span>378<small>*</small></div><p className="price-note">Advertised buffet price. Please confirm the latest price, timings and terms with the outlet before visiting.</p><a className="button button-gold" href={`https://wa.me/919876512117?text=${buffetMessage}`} target="_blank" rel="noreferrer">Ask about buffet <MessageCircle size={16}/></a></article>
      <article className="price-card"><p className="eyebrow">DINE AT YOUR PACE</p><h2>À la carte<br/>dining</h2><p className="ala-carte-copy">A traditional sit-down meal. Choose what you like and enjoy it at your own pace.</p><p className="price-note">For current dish and pricing details, please contact the restaurant directly.</p><a className="button button-burgundy" href={`https://wa.me/919876512117?text=${alaCarteMessage}`} target="_blank" rel="noreferrer">Enquire on WhatsApp <ArrowUpRight size={16}/></a></article>
    </section>
    <p className="pricing-disclaimer">*₹378 is the price shown in the restaurant's Instagram profile shared with us. Final price is subject to confirmation by Brar Buffet & Dhaba.</p>
    <section className="simple-cta"><h2>Have a question<br/>before you visit?</h2><Link href="/contact" className="button button-gold">Contact our outlets <ArrowUpRight size={16}/></Link></section>
  </div>;
}
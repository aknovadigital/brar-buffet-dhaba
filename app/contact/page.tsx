import { ArrowUpRight, MapPin, Phone } from "lucide-react";
const outlets = [
  { area: "DINE-IN OUTLET · SECTOR 61", name: "Brar Buffet & Dhaba", address: "SCF 108, Phase 7, Sector 61, Mohali, Punjab 160062. Near Axis Bank.", phone: "+91 98765 12117", tel: "+919876512117", map: "https://www.google.com/maps/search/?api=1&query=SCF+108+Phase+7+Sector+61+Mohali+Punjab+160062" },
  { area: "DINE-IN OUTLET · SECTOR 60", name: "Brar Buffet & Dhaba", address: "SCO 50–51, Ground & First Floor, Phase 3B2, Sector 60, Mohali, Punjab 160059. Near Axis Bank.", phone: "+91 98146 02117", tel: "+919814602117", map: "https://www.google.com/maps/search/?api=1&query=SCO+50+51+Phase+3B2+Sector+60+Mohali+Punjab+160059" }
];
export default function ContactPage() {
  return <div className="inner-page">
    <section className="inner-hero"><p className="eyebrow">VISIT US · MOHALI</p><h1>Come together<br/><em>at Brar.</em></h1><p>Find your nearest Brar Buffet & Dhaba outlet. We look forward to welcoming you.</p></section>
    <section className="contact-outlets section-pad">
      {outlets.map(outlet => <article className="outlet-card" key={outlet.area}>
        <span className="mini-label">{outlet.area}</span><h2>{outlet.name}</h2>
        <p className="outlet-address"><MapPin size={18}/>{outlet.address}</p>
        <a className="outlet-phone" href={`tel:${outlet.tel}`}><Phone size={17}/>{outlet.phone}</a>
        <a className="text-link" href={outlet.map} target="_blank" rel="noreferrer">Get directions <ArrowUpRight size={16}/></a>
        <a className="whatsapp-text-link" href={`https://wa.me/${outlet.tel.replace("+", "")}`} target="_blank" rel="noreferrer">WhatsApp this outlet <ArrowUpRight size={16}/></a>
      </article>)}
    </section>
    <section className="contact-bottom"><p className="eyebrow eyebrow-light">MOHALI · CHANDIGARH · PANCHKULA</p><h2>Good food brings<br/>people together.</h2></section>
  </div>;
}
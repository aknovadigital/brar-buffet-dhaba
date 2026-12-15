import Link from "next/link";
export default function SiteFooter() {
  return <footer id="outlets" className="site-footer">
    <div className="footer-top">
      <div><p className="eyebrow eyebrow-light">BRAR BUFFET & DHABA</p><h2>Good food brings<br/>people together.</h2></div>
      <div className="footer-links"><Link href="/">Home</Link><Link href="/about">Our Story</Link><Link href="/pricing">Buffet & Pricing</Link></div>
    </div>
    <div className="footer-outlets">
      <article><p className="eyebrow eyebrow-light">DINE-IN · SECTOR 61</p><h3>Brar Buffet &amp; Dhaba</h3><address>SCF 108, Phase 7, Sector 61, Mohali, Punjab 160062. Near Axis Bank.</address><a href="tel:+919876512117">+91 98765 12117</a><a href="https://www.google.com/maps/search/?api=1&amp;query=SCF+108+Phase+7+Sector+61+Mohali+Punjab+160062" target="_blank" rel="noreferrer">Get directions</a></article>
      <article><p className="eyebrow eyebrow-light">DINE-IN · SECTOR 60</p><h3>Brar Buffet &amp; Dhaba</h3><address>SCO 50–51, Ground &amp; First Floor, Phase 3B2, Sector 60, Mohali, Punjab 160059. Near Axis Bank.</address><a href="tel:+919814602117">+91 98146 02117</a><a href="https://www.google.com/maps/search/?api=1&amp;query=SCO+50+51+Phase+3B2+Sector+60+Mohali+Punjab+160059" target="_blank" rel="noreferrer">Get directions</a></article>
    </div>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} Brar Buffet & Dhaba</span><span>Mohali · Punjab</span></div>
  </footer>;
}
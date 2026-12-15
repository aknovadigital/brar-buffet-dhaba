import Link from "next/link";
export default function SiteFooter() {
  return <footer className="site-footer">
    <div className="footer-top">
      <div><p className="eyebrow eyebrow-light">BRAR BUFFET & DHABA</p><h2>Good food brings<br/>people together.</h2></div>
      <div className="footer-links"><Link href="/">Home</Link><Link href="/about">Our Story</Link><Link href="/pricing">Buffet & Pricing</Link><Link href="/contact">Contact</Link></div>
    </div>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} Brar Buffet & Dhaba</span><span>Mohali · Punjab</span></div>
  </footer>;
}
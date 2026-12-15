"use client";
import { useEffect } from "react";
export default function PricingPage() {
  useEffect(() => { window.location.replace("/brar-buffet-dhaba/#buffet"); }, []);
  return <p className="section-pad"><a href="/brar-buffet-dhaba/#buffet">View buffet and pricing on our homepage</a></p>;
}

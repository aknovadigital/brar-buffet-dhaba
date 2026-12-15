"use client";
import { useEffect } from "react";
export default function PricingPage() {
  useEffect(() => { window.location.replace("/#buffet"); }, []);
  return <p className="section-pad"><a href="/#buffet">View buffet and pricing on our homepage</a></p>;
}

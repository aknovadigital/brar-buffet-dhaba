"use client";
import { useEffect } from "react";
export default function ContactPage() {
  useEffect(() => { window.location.replace("/brar-buffet-dhaba/#outlets"); }, []);
  return <p className="section-pad"><a href="/brar-buffet-dhaba/#outlets">View our outlet addresses and phone numbers</a></p>;
}

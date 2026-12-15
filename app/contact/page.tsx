"use client";
import { useEffect } from "react";
export default function ContactPage() {
  useEffect(() => { window.location.replace("/#outlets"); }, []);
  return <p className="section-pad"><a href="/#outlets">View our outlet addresses and phone numbers</a></p>;
}

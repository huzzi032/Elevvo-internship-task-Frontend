import React, { useRef, useEffect, useState } from "react";
import TopSection from "./components/TopSection";
import Features from "./components/Features";
import Reviews from "./components/Reviews";
import Pricing from "./components/Pricing";
import Footer from "./components/Footer";

function useInView(ref) {
  const [isInView, setIsInView] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref]);
  return isInView;
}

export default function App() {
  const topRef = useRef();
  const featuresRef = useRef();
  const reviewsRef = useRef();
  const pricingRef = useRef();

  const topInView = useInView(topRef);
  const featuresInView = useInView(featuresRef);
  const reviewsInView = useInView(reviewsRef);
  const pricingInView = useInView(pricingRef);

  return (
    <div className="font-sans bg-gray-50 text-gray-800">
      <section
        ref={topRef}
        className={`transition-all duration-700 ease-out transform max-w-5xl mx-auto px-6 py-20 text-center ${
          topInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <TopSection />
      </section>

      <section
        ref={featuresRef}
        className={`transition-all duration-700 ease-out transform max-w-5xl mx-auto px-6 py-20 grid gap-12 md:grid-cols-3 text-center ${
          featuresInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <Features />
      </section>

      <section
        ref={reviewsRef}
        className={`transition-all duration-700 ease-out transform bg-indigo-600 text-white py-20 px-6 ${
          reviewsInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <Reviews />
      </section>

      <section
        ref={pricingRef}
        id="pricing"
        className={`transition-all duration-700 ease-out transform max-w-6xl mx-auto px-6 py-20 ${
          pricingInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <Pricing />
      </section>

      <Footer />
    </div>
  );
}
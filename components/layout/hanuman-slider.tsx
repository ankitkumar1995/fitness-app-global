"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

const quotes = [
  {
    sanskrit: "मनोजवं मारुततुल्यवेगं जितेन्द्रियं बुद्धिमतां वरिष्ठम्",
    hindi: "मन के समान वेग वाले, वायु के समान गति वाले, इंद्रियों को जीतने वाले, बुद्धिमानों में श्रेष्ठ।",
    english: "As swift as the mind, as fast as the wind, master of senses, foremost among the wise.",
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=2070&auto=format&fit=crop"
  },
  {
    sanskrit: "बुद्धिर्बलं यशो धैर्यं निर्भयत्वमरोगता",
    hindi: "बुद्धि, बल, यश, धैर्य, निर्भयता और निरोगता की प्राप्ति के लिए हनुमान जी का ध्यान करें।",
    english: "For wisdom, strength, fame, courage, fearlessness and good health, meditate upon Lord Hanuman.",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop"
  },
  {
    sanskrit: "रामदूतं अतुलित बलधामं",
    hindi: "श्री राम के दूत, अतुलनीय शक्ति के धाम।",
    english: "The messenger of Lord Rama, the abode of incomparable strength.",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop"
  }
];

export function HanumanSlider() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % quotes.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section 
      className="relative h-[500px] w-full overflow-hidden rounded-[2.5rem] bg-zinc-950 shadow-2xl md:h-[600px]"
      aria-roledescription="carousel"
      aria-label="Strength and Devotion Quotes"
    >
      {quotes.map((quote, index) => (
        <div
          key={index}
          role="group"
          aria-roledescription="slide"
          aria-hidden={index !== current}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === current ? "z-10 opacity-100" : "z-0 opacity-0"
          }`}
        >
          {/* Overlay for better text readability */}
          <div className="absolute inset-0 z-20 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent" />
          <div className="absolute inset-0 z-20 bg-zinc-950/30" />
          
          <Image
            src={quote.image}
            alt="Lord Hanuman - Symbol of Strength"
            fill
            priority={index === 0}
            sizes="100vw"
            className={`object-cover transform-gpu transition-transform duration-[6000ms] ease-linear ${
              index === current ? "scale-110" : "scale-100"
            }`}
          />
          
          <div className="absolute inset-0 z-30 flex flex-col items-center justify-center px-6 text-center">
            <div 
              aria-live="polite"
              className={`max-w-4xl space-y-8 transition-transform duration-700 ${
                index === current ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
              }`}
            >
              <div className="mx-auto h-1 w-20 rounded-full bg-primary/60" aria-hidden="true" />
              
              <p className="text-2xl font-bold italic tracking-wider text-orange-200 md:text-4xl lg:text-5xl drop-shadow-2xl">
                "{quote.sanskrit}"
              </p>
              
              <p className="mx-auto max-w-2xl text-lg font-medium text-white md:text-2xl drop-shadow-lg">
                {quote.hindi}
              </p>
              
              <p className="mx-auto max-w-xl text-sm italic text-zinc-300 md:text-base">
                {quote.english}
              </p>
              
              <div className="pt-6">
                 <div className="inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-4 py-2 text-xs font-bold uppercase tracking-widest text-orange-400 backdrop-blur-sm">
                   Strength • Devotion • Discipline
                 </div>
              </div>
            </div>
          </div>
        </div>
      ))}
      
      {/* Slider Indicators */}
      <div className="absolute bottom-10 left-1/2 z-40 flex -translate-x-1/2 gap-3" role="tablist">
        {quotes.map((_, index) => (
          <button
            key={index}
            role="tab"
            aria-selected={index === current}
            aria-controls={`slide-${index}`}
            onClick={() => setCurrent(index)}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              index === current ? "w-8 bg-primary shadow-[0_0_10px_rgba(255,255,255,0.5)]" : "w-2 bg-zinc-600 hover:bg-zinc-400"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}

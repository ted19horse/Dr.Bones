"use client"

import { useEffect } from "react"

export default function PitchSection() {
  useEffect(() => {
    let ticking = false

    function updateOnScroll() {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrollY = window.scrollY
          const windowHeight = window.innerHeight
          const pitchSection = document.querySelector(".pitch") as HTMLElement

          if (!pitchSection) return

          const pitchOffset = pitchSection.offsetTop
          const pitchProgress = Math.max(0, Math.min(1, (scrollY - pitchOffset + windowHeight) / windowHeight))

          const headline = document.querySelector(".pitch-headline") as HTMLElement
          const subtext = document.querySelector(".pitch-subtext") as HTMLElement

          if (pitchProgress > 0.3 && headline) {
            headline.style.opacity = String(Math.min(1, pitchProgress * 2))
            headline.style.transform = `translateY(${100 - pitchProgress * 100}px)`
          }

          if (pitchProgress > 0.4 && subtext) {
            subtext.style.opacity = String(Math.min(1, (pitchProgress - 0.2) * 2))
            subtext.style.transform = `translateY(${50 - pitchProgress * 50}px)`
          }

          ticking = false
        })
        ticking = true
      }
    }

    window.addEventListener("scroll", updateOnScroll)
    return () => window.removeEventListener("scroll", updateOnScroll)
  }, [])

  return (
    <section
      className="pitch relative"
      style={{
        height: "150vh",
        background: "linear-gradient(180deg, #ffffff 0%, #f8f9fa 100%)",
      }}
    >
      <div className="pitch-content sticky top-1/2 transform -translate-y-1/2 text-center z-10">
        <h2
          className="pitch-headline font-black text-black text-center transition-all duration-300 ease-out"
          style={{
            fontSize: "clamp(4rem, 12vw, 10rem)",
            fontWeight: 900,
            opacity: 0,
            transform: "translateY(100px)",
          }}
        >
          feels like future.
        </h2>
        <p
          className="pitch-subtext text-black/70 text-center mt-8 max-w-2xl mx-auto transition-all duration-300 ease-out"
          style={{
            fontSize: "1.5rem",
            opacity: 0,
            transform: "translateY(50px)",
          }}
        >
          인공지능이 의료의 미래를 밝힙니다
        </p>
      </div>
    </section>
  )
}

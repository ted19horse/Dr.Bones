"use client"
import { useEffect } from "react"
import HeroSection from "@/components/hero-section"
import PitchSection from "@/components/pitch-section"
import DaySection from "@/components/day-section"

export default function InteractiveLandingPage() {
  useEffect(() => {
    const sunPositions = {
      morning: {
        top: "10%",
        left: "20%",
        size: 600,
        color: "#FFE55C",
        glow: "rgba(255, 229, 92, 0.9)",
      },
      noon: {
        top: "5%",
        left: "50%",
        size: 500,
        color: "#FFD700",
        glow: "rgba(255, 215, 0, 1)",
      },
      afternoon: {
        top: "20%",
        left: "70%",
        size: 550,
        color: "#FFA500",
        glow: "rgba(255, 165, 0, 0.8)",
      },
      evening: {
        top: "40%",
        left: "80%",
        size: 600,
        color: "#FF6B35",
        glow: "rgba(255, 107, 53, 0.7)",
      },
      night: {
        top: "70%",
        left: "50%",
        size: 400,
        color: "#4A5899",
        glow: "rgba(74, 88, 153, 0.5)",
      },
    }

    let lastScrollY = 0
    let ticking = false

    function updateSunVisibility() {
      const scrollY = window.scrollY
      const heroSection = document.querySelector(".hero") as HTMLElement
      const pitchSection = document.querySelector(".pitch") as HTMLElement
      const sun = document.getElementById("globalSun")

      if (!sun || !heroSection || !pitchSection) return

      const pitchTop = pitchSection.offsetTop

      // Hero 섹션에서는 태양 완전히 숨김 - Pitch 섹션 시작점에 도달해야만 나타남
      if (scrollY < pitchTop) {
        sun.style.display = "none"
        sun.style.opacity = "0"
      } else {
        sun.style.display = "block"
        // Pitch 섹션 진입 시 페이드인
        const pitchProgress = Math.max(0, Math.min(1, (scrollY - pitchTop) / window.innerHeight))
        sun.style.opacity = pitchProgress.toString()
      }
    }

    function updateSunAnimation() {
      const scrollY = window.scrollY
      const windowHeight = window.innerHeight
      const sun = document.getElementById("globalSun")

      if (!sun) return

      updateSunVisibility()

      // Pitch section: Sun moves to center and shrinks (only when visible)
      const pitchSection = document.querySelector(".pitch") as HTMLElement
      if (pitchSection && sun.style.display !== "none") {
        const pitchTop = pitchSection.offsetTop
        const pitchBottom = pitchTop + pitchSection.offsetHeight

        if (scrollY >= pitchTop && scrollY < pitchBottom) {
          const pitchProgress = (scrollY - pitchTop) / pitchSection.offsetHeight
          sun.style.width = `${600 - pitchProgress * 100}px`
          sun.style.height = `${600 - pitchProgress * 100}px`
          sun.style.top = `${-100 + pitchProgress * 400}px`
          sun.style.left = "50%"
          sun.style.transform = "translateX(-50%)"
        }
      }

      // Day section: Time-based sun changes (only when visible)
      const daySection = document.querySelector(".day") as HTMLElement
      if (daySection && sun.style.display !== "none") {
        const dayTop = daySection.offsetTop
        const dayHeight = daySection.offsetHeight

        if (scrollY >= dayTop) {
          const dayProgress = (scrollY - dayTop) / (dayHeight - windowHeight)
          const slideIndex = Math.min(4, Math.floor(dayProgress * 5))

          const positions = ["morning", "noon", "afternoon", "evening", "night"]
          const currentPosition = positions[slideIndex] as keyof typeof sunPositions
          const sunConfig = sunPositions[currentPosition]

          sun.style.width = `${sunConfig.size}px`
          sun.style.height = `${sunConfig.size}px`
          sun.style.top = sunConfig.top
          sun.style.left = sunConfig.left
          sun.style.transform = "translate(-50%, -50%)"
          sun.style.background = `radial-gradient(circle at center, 
            ${sunConfig.color} 0%, 
            ${sunConfig.color}88 40%, 
            transparent 100%)`
          sun.style.boxShadow = `0 0 200px ${sunConfig.glow}`
        }
      }

      // Parallax effect for hero images
      const heroImages = document.querySelectorAll(".hero-img")
      heroImages.forEach((img, index) => {
        const speed = Number.parseFloat((img as HTMLElement).dataset.speed || "0.5")
        const yPos = -(scrollY * speed)
        ;(img as HTMLElement).style.transform = `translateY(${yPos}px) scale(${1 + index * 0.1})`
      })

      lastScrollY = scrollY
      ticking = false
    }

    function requestTick() {
      if (!ticking) {
        requestAnimationFrame(updateSunAnimation)
        ticking = true
      }
    }

    window.addEventListener("load", () => {
      const sun = document.getElementById("globalSun")

      if (sun) {
        sun.style.display = "none"
        sun.style.opacity = "0"
      }

      updateSunAnimation()
    })

    window.addEventListener("scroll", requestTick)

    return () => {
      window.removeEventListener("scroll", requestTick)
      window.removeEventListener("load", updateSunAnimation)
    }
  }, [])

  return (
    <div className="main-content">
      <div className="sun-container">
        <div className="sun" id="globalSun"></div>
      </div>

      <HeroSection />
      <PitchSection />
      <DaySection />
    </div>
  )
}

"use client"

import { useEffect, useState } from "react"
import Image from "next/image"

const daySlides = [
  {
    time: "06:00",
    title: "빠른 아침 스캔",
    description: "AI가 즉시 골밀도를 분석합니다",
    image: "/placeholder.svg?height=600&width=800",
    position: "morning",
  },
  {
    time: "12:00",
    title: "정확한 진단",
    description: "99.9% 정확도의 AI 분석",
    image: "/placeholder.svg?height=600&width=800",
    position: "noon",
  },
  {
    time: "15:00",
    title: "맞춤형 치료 계획",
    description: "AI가 최적의 치료법을 제안합니다",
    image: "/placeholder.svg?height=600&width=800",
    position: "afternoon",
  },
  {
    time: "18:00",
    title: "지속적인 모니터링",
    description: "24시간 환자 상태를 추적합니다",
    image: "/placeholder.svg?height=600&width=800",
    position: "evening",
  },
  {
    time: "22:00",
    title: "데이터 분석 완료",
    description: "다음날 진료를 위한 준비",
    image: "/placeholder.svg?height=600&width=800",
    position: "night",
  },
]

const sunColors = {
  morning: "#FFE55C",
  noon: "#FFD700",
  afternoon: "#FFA500",
  evening: "#FF6B35",
  night: "#4A5899",
}

export default function DaySection() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [currentTime, setCurrentTime] = useState("06:00")
  const [showTimeIndicator, setShowTimeIndicator] = useState(false)

  const currentSunColor = sunColors[daySlides[currentSlide].position as keyof typeof sunColors]

  useEffect(() => {
    let ticking = false

    function updateOnScroll() {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrollY = window.scrollY
          const windowHeight = window.innerHeight
          const daySection = document.querySelector(".day") as HTMLElement

          if (!daySection) return

          const dayOffset = daySection.offsetTop
          const dayHeight = daySection.offsetHeight

          const dayInView = scrollY >= dayOffset - windowHeight / 2 && scrollY < dayOffset + dayHeight
          setShowTimeIndicator(dayInView)

          if (dayInView) {
            const dayProgress = Math.max(0, Math.min(1, (scrollY - dayOffset) / (dayHeight - windowHeight)))
            const slideIndex = Math.min(4, Math.floor(dayProgress * 5))
            setCurrentSlide(slideIndex)
            setCurrentTime(daySlides[slideIndex].time)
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
      className="day relative"
      style={{
        height: "500vh",
        background: "linear-gradient(180deg, #ffffff 0%, #f8f9fa 100%)",
      }}
    >
      <div className="day-slides sticky top-0 h-screen overflow-hidden">
        {daySlides.map((slide, index) => (
          <div
            key={index}
            className={`day-slide absolute w-full h-screen transition-all duration-1000 ease-out ${
              currentSlide === index ? "active" : ""
            }`}
            data-time={slide.time}
            data-sun-position={slide.position}
            style={{
              opacity: currentSlide === index ? 1 : 0,
              visibility: currentSlide === index ? "visible" : "hidden",
            }}
          >
            <div className="slide-content grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-20 px-8 md:px-20 py-20 md:py-40 h-full items-center">
              <div className="slide-image">
                <Image
                  src={slide.image || "/placeholder.svg"}
                  alt={slide.title}
                  width={800}
                  height={600}
                  className="w-full h-auto rounded-2xl transition-all duration-1000 ease-out"
                  style={{
                    transform: currentSlide === index ? "translateX(0)" : "translateX(-100px)",
                    opacity: currentSlide === index ? 1 : 0,
                  }}
                />
              </div>
              <div
                className="slide-text text-black transition-all duration-1000 ease-out"
                style={{
                  transform: currentSlide === index ? "translateX(0)" : "translateX(100px)",
                  opacity: currentSlide === index ? 1 : 0,
                }}
              >
                {showTimeIndicator && (
                  <div className="mb-6">
                    <span
                      className="current-time font-bold transition-all duration-500"
                      style={{
                        fontSize: "3rem",
                        color: currentSunColor,
                        textShadow: `0 0 20px ${currentSunColor}80`,
                      }}
                    >
                      {currentTime}
                    </span>
                  </div>
                )}
                <h3 className="text-3xl md:text-5xl font-bold mb-6 text-black">{slide.title}</h3>
                <p className="text-lg md:text-xl text-black/80 leading-relaxed">{slide.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

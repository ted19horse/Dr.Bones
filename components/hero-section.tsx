"use client"

import { useState } from "react"
import Image from "next/image"

export default function HeroSection() {
  const [imageError1, setImageError1] = useState(false)
  const [imageError2, setImageError2] = useState(false)
  const [imageError3, setImageError3] = useState(false)
  return (
    <section className="hero relative z-[100]" style={{ height: "100vh" }}>
      <div className="hero-content absolute inset-0 z-20 flex flex-col items-center justify-center">
        <div className="text-center mb-8">
          <h1
            className="hero-title text-white font-black mb-5"
            style={{
              fontSize: "clamp(3rem, 8vw, 6rem)",
              fontWeight: 900,
              letterSpacing: "-2px",
            }}
          >
            Doctor Bone AI
          </h1>
          <p className="hero-subtitle text-white/80 text-xl md:text-2xl max-w-2xl mx-auto">
            AI가 만드는 정확한 골밀도 진단
          </p>
        </div>

        <div className="hero-image-container w-[60vw] h-[60vh] relative min-h-[400px] overflow-hidden">
          <div className="hero-images relative w-full h-full">
            {/* Layer 1 - Background (Largest, Darkest) */}
            <div 
              className="hero-img absolute inset-0 rounded-2xl bg-gradient-to-br from-gray-400 to-gray-500 border-4 border-gray-600 opacity-50"
              data-speed="0.7"
              style={{ zIndex: 1, transform: "scale(1.2)" }}
            >
              {!imageError1 && (
                <Image
                  src="/placeholder.svg?height=600&width=800"
                  alt=""
                  fill
                  className="rounded-2xl object-cover"
                  onError={() => setImageError1(true)}
                  style={{ display: imageError1 ? 'none' : 'block' }}
                />
              )}
              <div className="absolute inset-0 flex items-center justify-center rounded-2xl bg-gray-500/20">
                <div className="w-20 h-20 bg-gray-400/80 rounded-lg flex items-center justify-center backdrop-blur-sm border border-gray-500">
                  <div className="w-10 h-10 bg-gray-500 rounded"></div>
                </div>
              </div>
            </div>
            
            {/* Layer 2 - Middle (Medium Size, Medium Color) */}
            <div 
              className="hero-img absolute inset-0 rounded-2xl bg-gradient-to-br from-gray-300 to-gray-400 border-4 border-gray-400 opacity-70"
              data-speed="0.5"
              style={{ zIndex: 2, transform: "scale(1.1)" }}
            >
              {!imageError2 && (
                <Image
                  src="/placeholder.svg?height=600&width=800"
                  alt=""
                  fill
                  className="rounded-2xl object-cover"
                  onError={() => setImageError2(true)}
                  style={{ display: imageError2 ? 'none' : 'block' }}
                />
              )}
              <div className="absolute inset-0 flex items-center justify-center rounded-2xl bg-gray-400/20">
                <div className="w-16 h-16 bg-gray-300/80 rounded-lg flex items-center justify-center backdrop-blur-sm border border-gray-400">
                  <div className="w-8 h-8 bg-gray-400 rounded"></div>
                </div>
              </div>
            </div>
            
            {/* Layer 3 - Foreground (Smallest, Lightest) */}
            <div 
              className="hero-img absolute inset-0 rounded-2xl bg-gradient-to-br from-gray-200 to-gray-300 border-4 border-gray-300 opacity-90"
              data-speed="0.3"
              style={{ zIndex: 3 }}
            >
              {!imageError3 && (
                <Image
                  src="/placeholder.svg?height=600&width=800"
                  alt=""
                  fill
                  className="rounded-2xl object-cover"
                  onError={() => setImageError3(true)}
                  style={{ display: imageError3 ? 'none' : 'block' }}
                />
              )}
              <div className="absolute inset-0 flex items-center justify-center rounded-2xl bg-gray-300/15">
                <div className="w-12 h-12 bg-gray-200/90 rounded-lg flex items-center justify-center backdrop-blur-sm border border-gray-300">
                  <div className="w-6 h-6 bg-gray-300 rounded shadow-inner"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

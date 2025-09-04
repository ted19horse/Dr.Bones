"use client"

interface NavDotsProps {
  sections: { id: string }[]
  activeSection: number
}

export default function NavDots({ sections, activeSection }: NavDotsProps) {
  const scrollToSection = (index: number) => {
    const sectionEl = document.getElementById(sections[index].id)
    sectionEl?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <div className="fixed right-4 top-1/2 -translate-y-1/2 flex flex-col gap-3 z-50">
      {sections.map((_, index) => (
        <button
          key={index}
          onClick={() => scrollToSection(index)}
          className={`w-3 h-3 rounded-full transition-all duration-300 ${
            activeSection === index ? "bg-cyan-400 scale-125" : "bg-gray-500"
          }`}
          aria-label={`Go to section ${index + 1}`}
        />
      ))}
    </div>
  )
}

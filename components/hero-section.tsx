export default function HeroSection() {
  return (
    <section className="relative w-full h-96 sm:h-[450px] md:h-[500px] overflow-hidden bg-gray-900 animate-in fade-in duration-1000">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url(/placeholder.svg?height=600&width=1200&query=luxury hotel room bed)",
          backgroundPosition: "center",
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/30"></div>
      </div>

      {/* Content */}
      <div className="relative h-full flex flex-col items-center justify-center px-4">
        <h1 className="text-center font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light text-white drop-shadow-lg text-pretty animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-300">
          The Suite Life in Every Stay
        </h1>
      </div>
    </section>
  )
}

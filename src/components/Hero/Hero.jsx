import { ArrowRight, Sparkles } from "lucide-react";
import { heroData } from "./HeroData";

function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-br from-pink-50 via-fuchsia-50 to-purple-100"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 md:grid-cols-2 md:py-24">

        {/* Text */}
        <div className="relative z-10">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-bold text-fuchsia-600 shadow-sm">
            <Sparkles size={17} />
            {heroData.subtitle}
          </div>

          <h1 className="max-w-xl text-4xl font-extrabold leading-tight text-gray-900 sm:text-5xl lg:text-6xl">
            {heroData.title}
          </h1>

          <p className="mt-6 max-w-lg text-lg leading-8 text-gray-600">
            {heroData.description}
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#products"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-fuchsia-600 to-purple-600 px-7 py-4 font-bold text-white shadow-lg transition hover:-translate-y-1 hover:shadow-xl"
            >
              {heroData.primaryButton}
              <ArrowRight size={19} />
            </a>

            <a
              href="#categories"
              className="rounded-full border-2 border-fuchsia-300 bg-white px-7 py-4 font-bold text-fuchsia-700 transition hover:bg-fuchsia-100"
            >
              {heroData.secondaryButton}
            </a>
          </div>

          <div className="mt-8">
            <span className="inline-block rounded-xl bg-yellow-300 px-5 py-3 text-sm font-extrabold text-gray-900 shadow-sm">
              {heroData.discount}
            </span>
            <p className="mt-2 text-sm font-medium text-gray-500">
              {heroData.smallText}
            </p>
          </div>
        </div>

        {/* Product Image */}
        <div className="relative">
          <div className="absolute -right-5 -top-5 h-40 w-40 rounded-full bg-fuchsia-300/40 blur-3xl" />

          <div className="relative overflow-hidden rounded-[2rem] border-8 border-white shadow-2xl">
            <img
              src={heroData.image}
              alt="Beauty and makeup products"
              className="h-[380px] w-full object-cover sm:h-[480px]"
            />
          </div>

          <div className="absolute -bottom-5 -left-3 rounded-2xl bg-white p-5 shadow-xl sm:-left-8">
            <p className="text-sm font-medium text-gray-500">
              Your Style
            </p>
            <p className="text-xl font-extrabold text-fuchsia-600">
              Your Choice!
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
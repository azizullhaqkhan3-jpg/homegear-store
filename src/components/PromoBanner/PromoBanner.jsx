import { ArrowRight, Sparkles } from "lucide-react";
import { promoBannerData } from "./PromoBannerData";

function PromoBanner() {
  return (
    <section className="overflow-hidden px-4 py-16">
      <div className="mx-auto grid max-w-7xl overflow-hidden rounded-[2rem] bg-gradient-to-r from-fuchsia-700 via-purple-700 to-pink-600 shadow-2xl md:grid-cols-2">

        {/* Text */}
        <div className="flex flex-col justify-center p-8 text-white sm:p-12 lg:p-16">

          <span className="mb-5 flex w-fit items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-bold">
            <Sparkles size={17} />
            {promoBannerData.subtitle}
          </span>

          <h2 className="text-3xl font-extrabold leading-tight sm:text-4xl">
            {promoBannerData.title}
          </h2>

          <p className="mt-5 max-w-lg leading-7 text-white/80">
            {promoBannerData.description}
          </p>

          <div className="mt-6">
            <span className="inline-block rounded-xl bg-yellow-300 px-5 py-3 font-extrabold text-gray-900">
              {promoBannerData.discount}
            </span>
          </div>

          <a
            href="#products"
            className="mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-white px-7 py-4 font-bold text-fuchsia-700 transition hover:-translate-y-1 hover:bg-pink-100"
          >
            {promoBannerData.buttonText}
            <ArrowRight size={19} />
          </a>
        </div>

        {/* Image */}
        <div className="relative min-h-72">
          <img
            src={promoBannerData.image}
            alt="Beauty products special offer"
            loading="lazy"
            className="h-full min-h-72 w-full object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-purple-700/20 to-transparent" />
        </div>
      </div>
    </section>
  );
}

export default PromoBanner;
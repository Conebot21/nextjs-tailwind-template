import { siteConfig } from "@/config/site";

export default function Hero() {
  return (
    <section className="bg-gradient-to-r from-blue-600 to-blue-500 text-white py-32">
      <div className="container mx-auto px-6 text-center">
        <h1 className="text-5xl md:text-6xl font-extrabold mb-6 tracking-wide">
          Welcome to {siteConfig.name}
        </h1>
        <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto">
          {siteConfig.description}
        </p>
        <a
          href="/contact"
          className="bg-yellow-500 text-blue-900 font-semibold px-8 py-4 rounded-full shadow-lg hover:bg-yellow-400 transition"
        >
          Contact Us
        </a>
      </div>
    </section>
  );
}

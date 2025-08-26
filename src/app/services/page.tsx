import { siteConfig } from "@/config/site";
import ServiceCard from "@/components/service-card";

export default function ServicesPage() {
  return (
    <section className="py-32 bg-gray-50">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-extrabold text-center mb-16">Our Services</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {siteConfig.services.map((service, i) => (
            <ServiceCard key={i} title={service.title} description={service.description} />
          ))}
        </div>
      </div>
    </section>
  );
}

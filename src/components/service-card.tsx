import { siteConfig } from "@/config/site";

export default function ServiceCard({ title, description }: { title: string; description: string }) {
  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-xl p-8 transition transform hover:-translate-y-2">
      <h3 className="text-2xl font-bold mb-4 text-blue-600">{title}</h3>
      <p className="text-gray-700">{description}</p>
    </div>
  );
}

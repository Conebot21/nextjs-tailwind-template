import Link from "next/link";
import { siteConfig } from "@/config/site";

export default function Header() {
  return (
    <header className="bg-white shadow">
      <div className="container mx-auto flex justify-between items-center py-4 px-6">
        <h1 className="text-xl font-bold">{siteConfig.name}</h1>
        <nav>
          <ul className="flex space-x-6">
            {siteConfig.links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-blue-600">
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
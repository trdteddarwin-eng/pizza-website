import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { MenuHero } from "@/components/menu/MenuHero";
import { CategoryNav } from "@/components/menu/CategoryNav";
import { CategorySection } from "@/components/menu/CategorySection";
import { OrderBar } from "@/components/menu/OrderBar";
import { FULL_MENU } from "@/lib/menu-data";

export const metadata: Metadata = {
  title: "Menú | Viva la Pizza — La mejor pizza artesanal de Panamá",
  description:
    "Descubre nuestro menú completo: pizzas artesanales, pastas, entradas, postres, cócteles y más. Ordena por WhatsApp.",
};

export default function MenuPage() {
  return (
    <main className="min-h-screen bg-cream text-olive grain">
      <Navbar />
      <MenuHero />
      <CategoryNav />

      <div className="bg-cream">
        {FULL_MENU.map((category, i) => (
          <CategorySection
            key={category.id}
            category={category}
            categoryIndex={i}
          />
        ))}
      </div>

      <Footer />
      <WhatsAppButton />
      <OrderBar />
    </main>
  );
}

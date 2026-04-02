import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const Home = () => {
  return (
    <div className="min-h-screen">
      <section
        className="relative h-screen flex items-center justify-center bg-cover bg-center"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/60"></div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 drop-shadow-lg">
            Pondicherry
          </h1>
          <p className="text-2xl md:text-4xl cursive text-rose mb-8 drop-shadow-md">
            Where French Charm Meets Indian Soul
          </p>
          <p className="text-lg md:text-xl text-white/90 mb-10 max-w-2xl mx-auto">
            Explore cobblestone streets, pastel colonial houses, and seaside serenity in India's French Riviera.
          </p>
          <Link to="/things-to-do">
            <Button size="lg" className="rounded-full text-lg px-8 shadow-soft">
              Explore Now <ArrowRight className="ml-2" size={20} />
            </Button>
          </Link>
        </div>
      </section>

      <section className="py-20 px-4 bg-gradient-card">
        <div className="container mx-auto text-center max-w-3xl">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
            A Slice of France in India
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed mb-8">
            Wander through bougainvillea-draped lanes, sip coffee at charming cafés, and feel the ocean breeze along the promenade. Pondicherry is where history, culture, and coastal beauty blend seamlessly.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            <div className="p-6 bg-card rounded-xl shadow-card hover:shadow-soft transition-shadow">
              <h3 className="text-xl font-semibold mb-2 text-primary">French Quarter</h3>
              <p className="text-sm text-muted-foreground">
                Pastel houses and colonial architecture
              </p>
            </div>
            <div className="p-6 bg-card rounded-xl shadow-card hover:shadow-soft transition-shadow">
              <h3 className="text-xl font-semibold mb-2 text-primary">Beach Bliss</h3>
              <p className="text-sm text-muted-foreground">
                Serene shores and golden sunsets
              </p>
            </div>
            <div className="p-6 bg-card rounded-xl shadow-card hover:shadow-soft transition-shadow">
              <h3 className="text-xl font-semibold mb-2 text-primary">Culinary Fusion</h3>
              <p className="text-sm text-muted-foreground">
                French pastries meet Indian spices
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;

import { Card, CardContent } from "@/components/ui/card";
import promenadeImg from "@/assets/promenade.jpg";
import aurovilleImg from "@/assets/auroville.jpg";
import frenchQuarterImg from "@/assets/french-quarter.jpg";
import ashramImg from "@/assets/ashram.jpg";

const ThingsToDo = () => {
  const attractions = [
    {
      id: 1,
      title: "Promenade Beach",
      description: "Stroll along the iconic seaside promenade, lined with charming cafés and colonial buildings. Watch the sunrise and feel the ocean breeze.",
      image: promenadeImg,
    },
    {
      id: 2,
      title: "Auroville",
      description: "Visit the experimental township dedicated to human unity. Explore the Matrimandir, a golden meditation dome surrounded by serene gardens.",
      image: aurovilleImg,
    },
    {
      id: 3,
      title: "French Quarter",
      description: "Wander through cobblestone streets flanked by mustard-yellow and pastel-pink colonial houses. A photographer's paradise.",
      image: frenchQuarterImg,
    },
    {
      id: 4,
      title: "Paradise Beach",
      description: "Accessible by boat, this pristine beach offers crystal-clear waters and a peaceful escape from the city buzz.",
      image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&h=600&fit=crop",
    },
    {
      id: 5,
      title: "Cafés and Boutiques",
      description: "Explore charming French bakeries, artisan boutiques, and cozy coffee shops scattered throughout the town.",
      image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800&h=600&fit=crop",
    },
    {
      id: 6,
      title: "Sri Aurobindo Ashram",
      description: "A spiritual retreat founded in 1926, offering peace, meditation, and insight into yogic philosophy.",
      image: ashramImg,
    },
  ];

  return (
    <div className="min-h-screen pt-24 pb-12 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">Things to Do</h1>
          <p className="text-lg cursive text-primary">Experiences that capture the essence of Pondi</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {attractions.map((attraction) => (
            <Card key={attraction.id} className="overflow-hidden shadow-card hover:shadow-soft transition-all duration-300 hover:-translate-y-1">
              <div className="aspect-video overflow-hidden">
                <img
                  src={attraction.image}
                  alt={attraction.title}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                />
              </div>
              <CardContent className="p-6 bg-gradient-card">
                <h3 className="text-2xl font-semibold mb-3 text-foreground">{attraction.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{attraction.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ThingsToDo;

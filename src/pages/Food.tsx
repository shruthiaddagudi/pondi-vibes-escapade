import { Card, CardContent } from "@/components/ui/card";
import seafoodImg from "@/assets/seafood.jpg";
import croissantsImg from "@/assets/croissants.jpg";
import filterCoffeeImg from "@/assets/filter-coffee.jpg";
import wineCheeseImg from "@/assets/wine-cheese.jpg";

const Food = () => {
  const dishes = [
    {
      id: 1,
      name: "Fresh Seafood",
      description: "Succulent prawns, fish curry, and coastal delicacies that celebrate Pondicherry's seaside bounty.",
      image: seafoodImg,
    },
    {
      id: 2,
      name: "French Croissants & Pastries",
      description: "Buttery, flaky croissants and elegant patisserie straight from authentic French bakeries.",
      image: croissantsImg,
    },
    {
      id: 3,
      name: "Creole Cuisine",
      description: "A unique fusion of French and South Indian flavors in dishes like ratatouille with Indian spices.",
      image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&h=600&fit=crop",
    },
    {
      id: 4,
      name: "Filter Coffee",
      description: "Aromatic South Indian filter coffee served in traditional steel tumblers, perfect for leisurely mornings.",
      image: filterCoffeeImg,
    },
    {
      id: 5,
      name: "Dosa and Idli",
      description: "Classic Tamil Nadu breakfast staples served with coconut chutney and sambar.",
      image: "https://images.unsplash.com/photo-1630383249896-424e482df921?w=800&h=600&fit=crop",
    },
    {
      id: 6,
      name: "French Wine & Cheese",
      description: "Curated wine selections paired with artisanal cheeses at charming bistros.",
      image: wineCheeseImg,
    },
  ];

  return (
    <div className="min-h-screen pt-24 pb-12 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">Culinary Delights</h1>
          <p className="text-lg cursive text-primary">Where French finesse meets Indian flavors</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {dishes.map((dish) => (
            <Card key={dish.id} className="overflow-hidden shadow-card hover:shadow-soft transition-all duration-300 hover:-translate-y-1">
              <div className="aspect-square overflow-hidden">
                <img
                  src={dish.image}
                  alt={dish.name}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                />
              </div>
              <CardContent className="p-6 bg-gradient-card">
                <h3 className="text-xl font-semibold mb-2 text-foreground">{dish.name}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{dish.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Food;

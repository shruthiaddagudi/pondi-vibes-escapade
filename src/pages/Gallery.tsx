import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import promenadeImg from "@/assets/promenade.jpg";
import aurovilleImg from "@/assets/auroville.jpg";
import frenchQuarterImg from "@/assets/french-quarter.jpg";
import paradiseBeach from "@/assets/paradise-beach.jpg";
import cafeImg from "@/assets/cafe.jpg";
import streetArt from "@/assets/street-art.jpg";
import churchImg from "@/assets/church.jpg";
import marketImg from "@/assets/market.jpg";
import bicycleImg from "@/assets/bicycle.jpg";
import lighthouseImg from "@/assets/lighthouse.jpg";
import yogaImg from "@/assets/yoga.jpg";

const Gallery = () => {
  const images = [
    { id: 1, url: gallery1, alt: "French Colonial House with Balcony" },
    { id: 2, url: gallery2, alt: "La Maison Rose Bakery" },
    { id: 3, url: frenchQuarterImg, alt: "French Quarter Street" },
    { id: 4, url: promenadeImg, alt: "Promenade Beach Sunset" },
    { id: 5, url: aurovilleImg, alt: "Auroville Matrimandir" },
    { id: 6, url: paradiseBeach, alt: "Paradise Beach" },
    { id: 7, url: cafeImg, alt: "French Café" },
    { id: 8, url: streetArt, alt: "Street Art in Pondi" },
    { id: 9, url: churchImg, alt: "Colonial Church" },
    { id: 10, url: marketImg, alt: "Local Market" },
    { id: 11, url: bicycleImg, alt: "Vintage Bicycle" },
    { id: 12, url: lighthouseImg, alt: "Lighthouse by the Sea" },
    { id: 13, url: yogaImg, alt: "Beach Yoga Session" },
  ];

  return (
    <div className="min-h-screen pt-24 pb-12 px-4">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">Gallery</h1>
          <p className="text-lg cursive text-primary">Visual stories from Pondicherry</p>
        </div>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-4 space-y-4">
          {images.map((image) => (
            <div
              key={image.id}
              className="break-inside-avoid mb-4 overflow-hidden rounded-xl shadow-card hover:shadow-soft transition-shadow"
            >
              <img
                src={image.url}
                alt={image.alt}
                className="w-full h-auto object-cover hover:scale-105 transition-transform duration-300"
              />
            </div>
          ))}
        </div>

        <div className="text-center mt-12 text-muted-foreground">
          <p className="text-sm">
            Note: Placeholder images shown. You can replace these with your own photos.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Gallery;

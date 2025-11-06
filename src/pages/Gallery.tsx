import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

const galleryImages = [
  { url: "https://images.unsplash.com/photo-1564507592333-c60657eea523", title: "Taj Mahal", category: "monument" },
  { url: "https://images.unsplash.com/photo-1587474260584-136574528ed5", title: "Qutub Minar", category: "monument" },
  { url: "https://images.unsplash.com/photo-1548013146-72479768bada", title: "Hawa Mahal", category: "monument" },
  { url: "https://images.unsplash.com/photo-1599661046289-e31897846e41", title: "Red Fort", category: "monument" },
  { url: "https://images.unsplash.com/photo-1605979399824-1d8b3a6ad9a0", title: "Diwali Celebration", category: "festival" },
  { url: "https://images.unsplash.com/photo-1583225214464-9296029427aa", title: "Holi Festival", category: "festival" },
  { url: "https://images.unsplash.com/photo-1596422846543-75c6fc197f07", title: "Navratri Dance", category: "festival" },
  { url: "https://images.unsplash.com/photo-1610632616087-ccaa6203fdf6", title: "Bharatanatyam", category: "culture" },
  { url: "https://images.unsplash.com/photo-1567982810073-0753b20efeb9", title: "Kathak Performance", category: "culture" },
  { url: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b", title: "Yoga Practice", category: "culture" },
  { url: "https://images.unsplash.com/photo-1582407947304-fd86f028f716", title: "Konark Sun Temple", category: "monument" },
  { url: "https://images.unsplash.com/photo-1566552881560-0be862a7c445", title: "Gateway of India", category: "monument" },
  { url: "https://images.unsplash.com/photo-1604130776029-bcd063fa0ff6", title: "Hampi Ruins", category: "monument" },
  { url: "https://images.unsplash.com/photo-1511192336575-5a79af67a629", title: "Classical Music", category: "culture" },
  { url: "https://images.unsplash.com/photo-1591228127791-8e2eaef098d3", title: "Odissi Dance", category: "culture" },
];

const Gallery = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredImages = galleryImages.filter((image) =>
    image.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    image.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <main className="py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4 font-['Playfair_Display']">
            Gallery
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            A visual journey through India's magnificent monuments, vibrant festivals, and rich cultural heritage.
          </p>

          {/* Search Bar */}
          <div className="max-w-md mx-auto relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
            <Input
              type="text"
              placeholder="Search images..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredImages.map((image, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-lg aspect-[4/3] hover-lift cursor-pointer"
            >
              <img
                src={image.url}
                alt={image.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-white text-xl font-semibold mb-1">{image.title}</h3>
                  <span className="inline-block bg-primary text-primary-foreground text-xs px-3 py-1 rounded-full capitalize">
                    {image.category}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* No Results */}
        {filteredImages.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">No images found matching your search.</p>
          </div>
        )}
      </div>
    </main>
  );
};

export default Gallery;

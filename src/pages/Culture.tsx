import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const cultureData = [
  {
    category: "Classical Dances",
    items: [
      {
        name: "Bharatanatyam",
        description: "Ancient Tamil Nadu dance form expressing Hindu religious themes through intricate footwork and hand gestures.",
        image: "https://images.unsplash.com/photo-1610632616087-ccaa6203fdf6",
      },
      {
        name: "Kathak",
        description: "North Indian classical dance known for storytelling through rhythmic footwork and graceful spins.",
        image: "https://images.unsplash.com/photo-1567982810073-0753b20efeb9",
      },
      {
        name: "Odissi",
        description: "Originating from Odisha, known for fluid movements and sculptural poses inspired by temple carvings.",
        image: "https://images.unsplash.com/photo-1591228127791-8e2eaef098d3",
      },
    ],
  },
  {
    category: "Festivals",
    items: [
      {
        name: "Diwali",
        description: "Festival of lights celebrating the victory of light over darkness, marked by lamps, fireworks, and sweets.",
        image: "https://images.unsplash.com/photo-1605979399824-1d8b3a6ad9a0",
      },
      {
        name: "Holi",
        description: "Colorful spring festival celebrating love and the arrival of spring with colored powders and water.",
        image: "https://images.unsplash.com/photo-1583225214464-9296029427aa",
      },
      {
        name: "Navratri",
        description: "Nine-night festival honoring Goddess Durga with traditional dances like Garba and Dandiya.",
        image: "https://images.unsplash.com/photo-1596422846543-75c6fc197f07",
      },
    ],
  },
  {
    category: "Traditional Arts",
    items: [
      {
        name: "Yoga",
        description: "Ancient practice of physical, mental, and spiritual disciplines originating in India, now practiced worldwide.",
        image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b",
      },
      {
        name: "Classical Music",
        description: "Rich tradition of Hindustani and Carnatic music with instruments like sitar, tabla, and veena.",
        image: "https://images.unsplash.com/photo-1511192336575-5a79af67a629",
      },
      {
        name: "Traditional Crafts",
        description: "Intricate handicrafts including textile weaving, pottery, metalwork, and jewelry making passed through generations.",
        image: "https://images.unsplash.com/photo-1610701596007-11502861dcfa",
      },
    ],
  },
];

const Culture = () => {
  return (
    <main className="py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4 font-['Playfair_Display']">
            Indian Culture & Traditions
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Explore the rich tapestry of India's cultural heritage - from classical dances to vibrant festivals, 
            from ancient yoga to mesmerizing music traditions.
          </p>
        </div>

        {/* Culture Sections */}
        {cultureData.map((section, sectionIndex) => (
          <section key={sectionIndex} className="mb-16">
            <h2 className="text-3xl font-bold mb-8 text-center font-['Playfair_Display']">
              {section.category}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {section.items.map((item, itemIndex) => (
                <Card key={itemIndex} className="hover-lift overflow-hidden group">
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  </div>
                  <CardHeader>
                    <CardTitle className="text-2xl font-['Playfair_Display']">
                      {item.name}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base">
                      {item.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        ))}

        {/* Languages Section */}
        <section className="mt-16 bg-muted/50 rounded-lg p-8">
          <h2 className="text-3xl font-bold mb-6 text-center font-['Playfair_Display']">
            Linguistic Diversity
          </h2>
          <div className="max-w-4xl mx-auto">
            <p className="text-lg text-muted-foreground text-center mb-6">
              India is home to 22 official languages and hundreds of dialects, making it one of the most 
              linguistically diverse countries in the world.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
              {["Hindi", "Bengali", "Telugu", "Marathi", "Tamil", "Urdu", "Gujarati", "Kannada"].map((lang) => (
                <div key={lang} className="bg-card p-4 rounded-lg border border-border">
                  <span className="font-semibold">{lang}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
};

export default Culture;

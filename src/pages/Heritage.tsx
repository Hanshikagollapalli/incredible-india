import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { MapPin, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

const monuments = [
  {
    name: "Taj Mahal",
    location: "Agra, Uttar Pradesh",
    description: "An ivory-white marble mausoleum built by Mughal emperor Shah Jahan in memory of his wife Mumtaz Mahal. UNESCO World Heritage Site and one of the Seven Wonders of the World.",
    image: "https://images.unsplash.com/photo-1564507592333-c60657eea523",
    mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3557.0616456388216!2d78.0399378!3d27.1751496!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39747121d702ff6d%3A0xdd2ae4803f767dde!2sTaj%20Mahal!5e0!3m2!1sen!2sin!4v1234567890",
  },
  {
    name: "Qutub Minar",
    location: "Delhi",
    description: "A 73-meter tall minaret of red sandstone and marble, built in 1193 by Qutb ud-Din Aibak. It's the tallest brick minaret in the world and a UNESCO World Heritage Site.",
    image: "https://images.unsplash.com/photo-1587474260584-136574528ed5",
    mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3505.165906837989!2d77.1825298!3d28.5244133!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce3d85d57692f%3A0x2878c1385af0cb29!2sQutub%20Minar!5e0!3m2!1sen!2sin!4v1234567890",
  },
  {
    name: "Charminar",
    location: "Hyderabad, Telangana",
    description: "A monument and mosque with four grand arches built in 1591. The structure has become a global icon of Hyderabad and is listed among the most recognized structures in India.",
    image: "https://images.unsplash.com/photo-1585160728677-80b0cbcd9372",
    mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3807.7376391775807!2d78.4743076!3d17.3615636!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb9905f62f1f3f%3A0x21c7e3e13e6e2ee4!2sCharminar!5e0!3m2!1sen!2sin!4v1234567890",
  },
  {
    name: "Hampi",
    location: "Karnataka",
    description: "Ancient village featuring ruins of Vijayanagara Empire. UNESCO World Heritage Site known for its temples, palaces, and market streets. A magnificent example of Dravidian architecture.",
    image: "https://images.unsplash.com/photo-1604130776029-bcd063fa0ff6",
    mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d61748.51234567890!2d76.4588888!3d15.3350102!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bb777e846d94c79%3A0xc7b5a17a67c24c93!2sHampi!5e0!3m2!1sen!2sin!4v1234567890",
  },
  {
    name: "Red Fort",
    location: "Delhi",
    description: "Historic fort built by Mughal Emperor Shah Jahan in 1648. Made of red sandstone, it served as the main residence of Mughal emperors for nearly 200 years. UNESCO World Heritage Site.",
    image: "https://images.unsplash.com/photo-1599661046289-e31897846e41",
    mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3501.6789012345678!2d77.2362345!3d28.6562015!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd0683919c3b%3A0xd53c0c491526e4b2!2sRed%20Fort!5e0!3m2!1sen!2sin!4v1234567890",
  },
  {
    name: "Konark Sun Temple",
    location: "Odisha",
    description: "13th-century Sun Temple designed as a massive chariot with elaborately carved stone wheels. UNESCO World Heritage Site and an architectural marvel of ancient India.",
    image: "https://images.unsplash.com/photo-1582407947304-fd86f028f716",
    mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3738.9876543210987!2d86.0924567!3d19.8874862!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a1cc0c6a3e1234f%3A0x7e4c4b3a6c1234ab!2sKonark%20Sun%20Temple!5e0!3m2!1sen!2sin!4v1234567890",
  },
  {
    name: "Gateway of India",
    location: "Mumbai, Maharashtra",
    description: "Built in 1924 to commemorate the visit of King George V and Queen Mary. This arch-monument in basalt overlooks the Arabian Sea and is Mumbai's most famous landmark.",
    image: "https://images.unsplash.com/photo-1566552881560-0be862a7c445",
    mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3774.0123456789012!2d72.8328456!3d18.9219841!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7d1c0c0c3c5cd%3A0x6b6b6b6b6b6b6b6b!2sGateway%20Of%20India!5e0!3m2!1sen!2sin!4v1234567890",
  },
  {
    name: "Ajanta & Ellora Caves",
    location: "Maharashtra",
    description: "Rock-cut Buddhist, Hindu, and Jain cave temples dating from 2nd century BCE to 6th century CE. Both are UNESCO World Heritage Sites featuring stunning sculptures and paintings.",
    image: "https://images.unsplash.com/photo-1609920658906-8223bd289001",
    mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3723.4567890123456!2d75.7033456!3d20.0234567!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bd035e234567890%3A0x1234567890abcdef!2sEllora%20Caves!5e0!3m2!1sen!2sin!4v1234567890",
  },
];

const Heritage = () => {
  return (
    <main className="py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4 font-['Playfair_Display']">
            Heritage & Monuments
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Journey through India's architectural marvels and UNESCO World Heritage Sites that stand as 
            testaments to the country's glorious past and incredible craftsmanship.
          </p>
        </div>

        {/* Monuments Grid */}
        <div className="space-y-12">
          {monuments.map((monument, index) => (
            <Card key={index} className="overflow-hidden hover-lift">
              <div className="grid md:grid-cols-2 gap-6">
                {/* Image */}
                <div className="relative h-80 md:h-auto overflow-hidden">
                  <img
                    src={monument.image}
                    alt={monument.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col justify-between">
                  <div>
                    <CardHeader className="p-0 mb-4">
                      <CardTitle className="text-3xl font-['Playfair_Display'] mb-2">
                        {monument.name}
                      </CardTitle>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <MapPin size={18} />
                        <span>{monument.location}</span>
                      </div>
                    </CardHeader>
                    <CardContent className="p-0">
                      <CardDescription className="text-base leading-relaxed">
                        {monument.description}
                      </CardDescription>
                    </CardContent>
                  </div>

                  {/* Map Button */}
                  <div className="mt-6">
                    <a
                      href={`https://www.google.com/maps/search/${encodeURIComponent(monument.name + " " + monument.location)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Button variant="outline" className="w-full">
                        <MapPin className="mr-2" size={18} />
                        View on Google Maps
                        <ExternalLink className="ml-2" size={16} />
                      </Button>
                    </a>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Conservation Message */}
        <section className="mt-16 bg-muted/50 rounded-lg p-8">
          <h2 className="text-3xl font-bold mb-4 text-center font-['Playfair_Display']">
            Heritage Conservation
          </h2>
          <p className="text-lg text-muted-foreground text-center max-w-3xl mx-auto">
            India's Archaeological Survey of India (ASI) and various heritage organizations work tirelessly 
            to preserve these magnificent monuments for future generations. It is our collective responsibility 
            to protect and respect these treasures that tell the story of our incredible nation.
          </p>
        </section>
      </div>
    </main>
  );
};

export default Heritage;

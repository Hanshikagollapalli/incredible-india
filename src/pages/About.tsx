import { Card, CardContent } from "@/components/ui/card";
import { Award, Globe, Heart, Users } from "lucide-react";

const About = () => {
  return (
    <main className="py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4 font-['Playfair_Display']">
            About India
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Discover the essence of a nation where ancient wisdom meets modern aspirations, 
            where diversity is celebrated, and unity is cherished.
          </p>
        </div>

        {/* Key Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          <Card className="text-center">
            <CardContent className="pt-6">
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Globe className="text-primary" size={32} />
              </div>
              <h3 className="text-3xl font-bold mb-2">5000+</h3>
              <p className="text-muted-foreground">Years of Civilization</p>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardContent className="pt-6">
              <div className="bg-secondary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="text-secondary" size={32} />
              </div>
              <h3 className="text-3xl font-bold mb-2">1.4B+</h3>
              <p className="text-muted-foreground">Population</p>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardContent className="pt-6">
              <div className="bg-accent/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="text-accent" size={32} />
              </div>
              <h3 className="text-3xl font-bold mb-2">40</h3>
              <p className="text-muted-foreground">UNESCO Heritage Sites</p>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardContent className="pt-6">
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="text-primary" size={32} />
              </div>
              <h3 className="text-3xl font-bold mb-2">22</h3>
              <p className="text-muted-foreground">Official Languages</p>
            </CardContent>
          </Card>
        </div>

        {/* Historical Timeline */}
        <section className="mb-16">
          <h2 className="text-4xl font-bold mb-8 text-center font-['Playfair_Display']">
            Historical Timeline
          </h2>
          <div className="space-y-6 max-w-4xl mx-auto">
            <Card className="hover-lift">
              <CardContent className="p-6">
                <h3 className="text-2xl font-bold mb-2">3300-1300 BCE: Indus Valley Civilization</h3>
                <p className="text-muted-foreground">
                  One of the world's oldest urban civilizations, known for advanced city planning, 
                  drainage systems, and trade networks.
                </p>
              </CardContent>
            </Card>

            <Card className="hover-lift">
              <CardContent className="p-6">
                <h3 className="text-2xl font-bold mb-2">1500-500 BCE: Vedic Period</h3>
                <p className="text-muted-foreground">
                  Period of Hindu scriptures (Vedas), philosophical texts, and the foundation of 
                  Indian classical culture and traditions.
                </p>
              </CardContent>
            </Card>

            <Card className="hover-lift">
              <CardContent className="p-6">
                <h3 className="text-2xl font-bold mb-2">322-185 BCE: Maurya Empire</h3>
                <p className="text-muted-foreground">
                  First major empire to unite most of the Indian subcontinent, with Emperor Ashoka 
                  promoting Buddhism and non-violence.
                </p>
              </CardContent>
            </Card>

            <Card className="hover-lift">
              <CardContent className="p-6">
                <h3 className="text-2xl font-bold mb-2">1526-1857: Mughal Empire</h3>
                <p className="text-muted-foreground">
                  Islamic dynasty that created magnificent architecture like the Taj Mahal and 
                  fostered cultural synthesis between Persian and Indian traditions.
                </p>
              </CardContent>
            </Card>

            <Card className="hover-lift">
              <CardContent className="p-6">
                <h3 className="text-2xl font-bold mb-2">1947: Independence</h3>
                <p className="text-muted-foreground">
                  India gained independence from British rule on August 15, 1947, led by Mahatma 
                  Gandhi's non-violent resistance movement.
                </p>
              </CardContent>
            </Card>

            <Card className="hover-lift">
              <CardContent className="p-6">
                <h3 className="text-2xl font-bold mb-2">Present: Modern India</h3>
                <p className="text-muted-foreground">
                  World's largest democracy and a rapidly growing economy, while preserving its 
                  rich cultural heritage and traditions.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Unity in Diversity */}
        <section className="bg-muted/50 rounded-lg p-8 md:p-12">
          <h2 className="text-4xl font-bold mb-6 text-center font-['Playfair_Display']">
            Unity in Diversity
          </h2>
          <div className="max-w-4xl mx-auto space-y-4 text-lg text-muted-foreground">
            <p>
              India is a tapestry of diverse cultures, religions, languages, and traditions living in 
              harmony. This diversity is India's greatest strength, making it truly incredible.
            </p>
            <p>
              From the snow-capped Himalayas in the north to the tropical beaches of the south, from 
              the deserts of Rajasthan to the tea gardens of Assam, India's geographical diversity 
              matches its cultural richness.
            </p>
            <p>
              Hinduism, Islam, Christianity, Sikhism, Buddhism, and Jainism coexist peacefully, with 
              festivals and celebrations bringing communities together throughout the year.
            </p>
          </div>
        </section>

        {/* Heritage Conservation */}
        <section className="mt-16">
          <h2 className="text-4xl font-bold mb-6 text-center font-['Playfair_Display']">
            Heritage Conservation
          </h2>
          <Card>
            <CardContent className="p-8">
              <p className="text-lg text-muted-foreground mb-4">
                India's Archaeological Survey of India (ASI), established in 1861, is responsible for 
                archaeological research and protection of the nation's cultural heritage.
              </p>
              <p className="text-lg text-muted-foreground mb-4">
                With 40 UNESCO World Heritage Sites, India ranks sixth in the world. These sites include 
                monuments, historical buildings, archaeological sites, and natural landscapes.
              </p>
              <p className="text-lg text-muted-foreground">
                Efforts include restoration projects, digital documentation, community awareness programs, 
                and strict regulations to ensure these treasures are preserved for future generations.
              </p>
            </CardContent>
          </Card>
        </section>
      </div>
    </main>
  );
};

export default About;

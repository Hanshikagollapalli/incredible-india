import HeroSlider from "@/components/HeroSlider";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Landmark, Users, Calendar, MapPin } from "lucide-react";

const Home = () => {
  return (
    <main>
      {/* Hero Section with Slider */}
      <section className="relative">
        <HeroSlider />
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="text-center text-white px-4">
            <h1 className="text-5xl md:text-7xl font-bold mb-4 font-['Playfair_Display'] drop-shadow-lg">
              Incredible India
            </h1>
            <p className="text-xl md:text-3xl mb-8 drop-shadow-md">
              Unity in Diversity – Truly Incredible India
            </p>
            <div className="pointer-events-auto">
              <Link to="/heritage">
                <Button size="lg" className="text-lg px-8">
                  Explore Heritage
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="py-16 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-6 font-['Playfair_Display']">
              Discover India's Rich Heritage
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              India, a land of ancient civilization and diverse cultures, offers an incredible journey through time. 
              From majestic monuments that tell tales of emperors and kingdoms, to vibrant festivals that celebrate 
              life's colors, India's heritage is a treasure trove waiting to be explored. Experience the harmony of 
              multiple religions, languages, traditions, and cuisines that coexist in perfect unity.
            </p>
          </div>
        </div>
      </section>

      {/* Quick Links Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Link to="/heritage" className="group">
              <div className="bg-card border border-border rounded-lg p-6 hover-lift text-center">
                <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Landmark className="text-primary" size={32} />
                </div>
                <h3 className="text-xl font-semibold mb-2">Monuments</h3>
                <p className="text-muted-foreground">
                  Explore UNESCO World Heritage Sites
                </p>
              </div>
            </Link>

            <Link to="/culture" className="group">
              <div className="bg-card border border-border rounded-lg p-6 hover-lift text-center">
                <div className="bg-secondary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="text-secondary" size={32} />
                </div>
                <h3 className="text-xl font-semibold mb-2">Culture</h3>
                <p className="text-muted-foreground">
                  Discover traditions and art forms
                </p>
              </div>
            </Link>

            <Link to="/culture" className="group">
              <div className="bg-card border border-border rounded-lg p-6 hover-lift text-center">
                <div className="bg-accent/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Calendar className="text-accent" size={32} />
                </div>
                <h3 className="text-xl font-semibold mb-2">Festivals</h3>
                <p className="text-muted-foreground">
                  Celebrate India's vibrant festivals
                </p>
              </div>
            </Link>

            <Link to="/gallery" className="group">
              <div className="bg-card border border-border rounded-lg p-6 hover-lift text-center">
                <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MapPin className="text-primary" size={32} />
                </div>
                <h3 className="text-xl font-semibold mb-2">Gallery</h3>
                <p className="text-muted-foreground">
                  Visual journey through India
                </p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Quote */}
      <section className="py-16 gradient-india">
        <div className="container mx-auto px-4">
          <blockquote className="text-center text-white">
            <p className="text-2xl md:text-3xl font-bold mb-4 font-['Playfair_Display']">
              "India is the cradle of the human race, the birthplace of human speech, 
              the mother of history, the grandmother of legend, and the great grandmother of tradition."
            </p>
            <footer className="text-lg">— Mark Twain</footer>
          </blockquote>
        </div>
      </section>
    </main>
  );
};

export default Home;

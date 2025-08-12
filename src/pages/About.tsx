import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Star, Award, Users, Truck } from "lucide-react";
import { Link } from "react-router-dom";

const About = () => {
  const stats = [
    { icon: Star, label: "Premium Quality", value: "220+ GSM" },
    { icon: Award, label: "Product Excellence", value: "100%" },
    { icon: Users, label: "Happy Customers", value: "1000+" },
    { icon: Truck, label: "Fast Shipping", value: "2-5 Days" },
  ];

  const values = [
    {
      title: "Premium Quality",
      description: "Every t-shirt is crafted from premium cotton with 220-240 GSM weight, ensuring durability and comfort that lasts.",
    },
    {
      title: "Perfect Fit",
      description: "Choose between our Regular and Oversized fits, each designed with precision to complement different body types and style preferences.",
    },
    {
      title: "Exceptional Design",
      description: "From Formula 1 inspired graphics to timeless essentials, each piece tells a story and reflects premium craftsmanship.",
    },
    {
      title: "Sustainable Future",
      description: "We're committed to sustainable practices and ethical manufacturing as we grow our collection from 6 to 60+ products.",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main>
        {/* Hero Section */}
        <section className="py-20 bg-hero-gradient text-white">
          <div className="container-premium">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-5xl md:text-6xl font-bold mb-6">
                About BearBro's Co.
              </h1>
              <p className="text-xl md:text-2xl text-white/80 mb-8">
                We're not just another clothing brand. We're craftsmen of comfort, 
                designers of dreams, and believers in the power of premium quality.
              </p>
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-6 py-3">
                <Star className="h-5 w-5 fill-current" />
                <span className="font-medium">This is just the beginning of our journey</span>
              </div>
            </div>
          </div>
        </section>

        {/* Our Story */}
        <section className="py-20">
          <div className="container-premium">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-16">
                <h2 className="text-4xl font-bold text-foreground mb-6">Our Story</h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  BearBro's Co. was born from a simple belief: everyone deserves to wear something 
                  extraordinary. Starting with just 6 premium t-shirts, we've set out to redefine 
                  what quality clothing means in today's world.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-12 items-center">
                <div>
                  <h3 className="text-2xl font-semibold mb-4">From 6 to 60+</h3>
                  <p className="text-muted-foreground mb-6">
                    Our journey begins with 6 carefully curated t-shirts, each representing our 
                    commitment to premium materials, perfect fits, and exceptional design. But this 
                    is just the start – we have plans for 60+ products that will maintain the same 
                    uncompromising standards.
                  </p>
                  <p className="text-muted-foreground">
                    Every piece in our collection is tested, refined, and perfected before it 
                    reaches you. We believe in quality over quantity, substance over trends, 
                    and craftsmanship over mass production.
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  {stats.map((stat) => (
                    <div key={stat.label} className="text-center p-6 card-premium">
                      <stat.icon className="h-8 w-8 mx-auto mb-4 text-primary" />
                      <div className="text-2xl font-bold text-foreground mb-2">
                        {stat.value}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Our Values */}
        <section className="py-20 bg-muted">
          <div className="container-premium">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-16">
                <h2 className="text-4xl font-bold text-foreground mb-6">What We Stand For</h2>
                <p className="text-lg text-muted-foreground">
                  Our values guide every decision we make, from design to delivery
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                {values.map((value, index) => (
                  <div key={index} className="card-premium p-8">
                    <h3 className="text-xl font-semibold mb-4 text-foreground">
                      {value.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* The Future */}
        <section className="py-20">
          <div className="container-premium">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-4xl font-bold text-foreground mb-6">The Future is Premium</h2>
              <p className="text-lg text-muted-foreground mb-8">
                We're just getting started. Our roadmap includes expanding our collection while 
                maintaining the same premium standards that define BearBro's Co. From hoodies to 
                jeans, from accessories to lifestyle products – every future release will embody 
                our commitment to excellence.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/products">
                  <Button size="lg" className="btn-primary">
                    Shop Our Collection
                  </Button>
                </Link>
                <Link to="/contact">
                  <Button variant="outline" size="lg">
                    Get in Touch
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default About;
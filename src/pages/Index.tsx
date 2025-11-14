import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Card, CardContent } from "@/components/ui/card";
import { Sparkles, Utensils, Waves, Dumbbell, Wifi, Car, MapPin, Star, Phone, Mail, Calendar as CalendarIcon, Users, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import { format } from "date-fns";
import heroImage from "@/assets/hero-hotel.jpg";
import suiteDeluxe from "@/assets/suite-deluxe.jpg";
import suitePresidential from "@/assets/suite-presidential.jpg";
import roomStandard from "@/assets/room-standard.jpg";

const Index = () => {
  const [checkIn, setCheckIn] = useState<Date>();
  const [checkOut, setCheckOut] = useState<Date>();
  const [reviewIndex, setReviewIndex] = useState(0);

  const rooms = [
    {
      title: "Standard Room",
      image: roomStandard,
      price: "$299",
      description: "Elegant comfort with city views, modern amenities, and tasteful decor.",
      features: ["Queen Bed", "City View", "25 sqm", "Free WiFi"]
    },
    {
      title: "Deluxe Suite",
      image: suiteDeluxe,
      price: "$599",
      description: "Spacious luxury with panoramic views, premium furnishings, and marble bathroom.",
      features: ["King Bed", "Panoramic View", "45 sqm", "Premium Amenities"]
    },
    {
      title: "Presidential Suite",
      image: suitePresidential,
      price: "$1,299",
      description: "Ultimate luxury with private terrace, living area, and world-class service.",
      features: ["Master Suite", "Private Terrace", "120 sqm", "Butler Service"]
    }
  ];

  const amenities = [
    { icon: Utensils, title: "Fine Dining", description: "Michelin-starred restaurant with international cuisine" },
    { icon: Waves, title: "Luxury Spa", description: "Award-winning spa and wellness center" },
    { icon: Dumbbell, title: "Fitness Center", description: "State-of-the-art gym with personal trainers" },
    { icon: Wifi, title: "High-Speed WiFi", description: "Complimentary fiber-optic internet throughout" },
    { icon: Car, title: "Valet Parking", description: "24/7 secure valet and limousine service" },
    { icon: MapPin, title: "Prime Location", description: "Heart of the city, steps from attractions" }
  ];

  const reviews = [
    {
      name: "Sarah Johnson",
      location: "New York, USA",
      rating: 5,
      text: "Absolutely exceptional! The service, rooms, and amenities exceeded all expectations. A truly world-class experience."
    },
    {
      name: "Michael Chen",
      location: "Singapore",
      rating: 5,
      text: "The epitome of luxury. From the stunning architecture to the impeccable service, every detail was perfect."
    },
    {
      name: "Emma Williams",
      location: "London, UK",
      rating: 5,
      text: "An unforgettable stay. The presidential suite was breathtaking, and the staff made us feel like royalty."
    }
  ];

  return (
    <div className="min-h-screen bg-background overflow-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass-card border-b">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl md:text-3xl font-serif font-bold text-gradient-gold">LUXORA</h1>
            <div className="hidden md:flex items-center gap-8">
              <a href="#rooms" className="text-sm font-medium text-foreground hover:text-primary transition-colors">Rooms</a>
              <a href="#amenities" className="text-sm font-medium text-foreground hover:text-primary transition-colors">Amenities</a>
              <a href="#gallery" className="text-sm font-medium text-foreground hover:text-primary transition-colors">Gallery</a>
              <a href="#contact" className="text-sm font-medium text-foreground hover:text-primary transition-colors">Contact</a>
              <Button variant="default" className="bg-primary text-primary-foreground hover:bg-accent gold-glow">
                Book Now
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/50 to-background" />
        </div>
        
        {/* Floating particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-accent rounded-full animate-float opacity-60" />
          <div className="absolute top-1/3 right-1/3 w-3 h-3 bg-primary rounded-full animate-float opacity-40" style={{ animationDelay: '1s' }} />
          <div className="absolute bottom-1/3 left-1/2 w-2 h-2 bg-accent rounded-full animate-float opacity-50" style={{ animationDelay: '2s' }} />
        </div>

        <div className="relative z-10 container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center mb-12 animate-fade-in">
            <Sparkles className="w-12 h-12 text-primary mx-auto mb-6 animate-glow" />
            <h1 className="text-5xl md:text-7xl font-serif font-bold text-foreground mb-6">
              Experience Luxury
              <span className="block text-gradient-gold mt-2">Redefined</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              Indulge in world-class hospitality, where every moment is crafted to perfection
            </p>
          </div>

          {/* Glassmorphic Booking Form */}
          <div className="max-w-4xl mx-auto glass-card p-6 md:p-8 animate-scale-in gold-glow">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <label className="text-sm text-muted-foreground mb-2 block">Check In</label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="outline" className="w-full justify-start text-left font-normal">
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {checkIn ? format(checkIn, "PPP") : "Select date"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0 glass-card">
                    <Calendar mode="single" selected={checkIn} onSelect={setCheckIn} initialFocus />
                  </PopoverContent>
                </Popover>
              </div>
              
              <div>
                <label className="text-sm text-muted-foreground mb-2 block">Check Out</label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="outline" className="w-full justify-start text-left font-normal">
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {checkOut ? format(checkOut, "PPP") : "Select date"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0 glass-card">
                    <Calendar mode="single" selected={checkOut} onSelect={setCheckOut} initialFocus />
                  </PopoverContent>
                </Popover>
              </div>

              <div>
                <label className="text-sm text-muted-foreground mb-2 block">Guests</label>
                <Button variant="outline" className="w-full justify-start text-left font-normal">
                  <Users className="mr-2 h-4 w-4" />
                  2 Guests
                </Button>
              </div>

              <div className="flex items-end">
                <Button className="w-full bg-primary text-primary-foreground hover:bg-accent gold-glow h-10">
                  Search
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-24 relative">
        <div className="absolute inset-0 bg-[var(--gradient-gold)] opacity-10" />
        <div className="container mx-auto px-6 relative">
          <div className="max-w-4xl mx-auto text-center mb-16 animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-gradient-gold mb-6">
              Welcome to Luxora Grand
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Nestled in the heart of the city, Luxora Grand Hotel represents the pinnacle of luxury hospitality. 
              Our commitment to excellence, combined with world-class amenities and personalized service, 
              creates an unforgettable experience for discerning travelers.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              { number: "120+", label: "Luxury Rooms & Suites" },
              { number: "25", label: "Years of Excellence" },
              { number: "50+", label: "Awards & Recognition" }
            ].map((stat, index) => (
              <Card key={index} className="glass-card border-[var(--glass-border)] hover:gold-glow transition-all duration-300 animate-scale-in" style={{ animationDelay: `${index * 0.1}s` }}>
                <CardContent className="p-8 text-center">
                  <h3 className="text-4xl md:text-5xl font-serif font-bold text-gradient-gold mb-2">{stat.number}</h3>
                  <p className="text-muted-foreground">{stat.label}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Rooms & Suites Section */}
      <section id="rooms" className="py-24 bg-secondary/30">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-gradient-gold mb-4">
              Rooms & Suites
            </h2>
            <p className="text-muted-foreground text-lg">Discover your perfect sanctuary</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {rooms.map((room, index) => (
              <Card 
                key={index} 
                className="group glass-card border-[var(--glass-border)] overflow-hidden hover:gold-glow transition-all duration-500 animate-fade-in-up"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={room.image} 
                    alt={room.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-60" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-2xl font-serif font-bold text-foreground mb-1">{room.title}</h3>
                    <p className="text-primary text-xl font-semibold">{room.price}<span className="text-sm text-muted-foreground">/night</span></p>
                  </div>
                </div>
                <CardContent className="p-6">
                  <p className="text-muted-foreground mb-4">{room.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {room.features.map((feature, i) => (
                      <span key={i} className="text-xs bg-secondary px-3 py-1 rounded-full text-foreground border border-primary/20">
                        {feature}
                      </span>
                    ))}
                  </div>
                  <Button className="w-full bg-primary text-primary-foreground hover:bg-accent">
                    View Details
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Amenities Section */}
      <section id="amenities" className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-[var(--gradient-gold)] opacity-5" />
        <div className="container mx-auto px-6 relative">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-gradient-gold mb-4">
              World-Class Amenities
            </h2>
            <p className="text-muted-foreground text-lg">Everything you need for an extraordinary stay</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {amenities.map((amenity, index) => (
              <Card 
                key={index} 
                className="glass-card border-[var(--glass-border)] hover:gold-glow transition-all duration-300 animate-scale-in group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="p-8 text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4 group-hover:bg-primary/20 transition-colors">
                    <amenity.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-serif font-semibold text-foreground mb-2">{amenity.title}</h3>
                  <p className="text-muted-foreground text-sm">{amenity.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-24 bg-secondary/30">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-gradient-gold mb-4">
              Gallery
            </h2>
            <p className="text-muted-foreground text-lg">A glimpse into luxury</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-6xl mx-auto">
            {[heroImage, suiteDeluxe, suitePresidential, roomStandard, heroImage, suiteDeluxe].map((img, index) => (
              <div 
                key={index} 
                className="relative h-64 overflow-hidden rounded-lg group animate-scale-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <img 
                  src={img} 
                  alt={`Gallery ${index + 1}`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-[var(--gradient-gold)] opacity-10" />
        <div className="container mx-auto px-6 relative">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-gradient-gold mb-4">
              Guest Testimonials
            </h2>
            <p className="text-muted-foreground text-lg">What our guests say about us</p>
          </div>

          <div className="max-w-4xl mx-auto">
            <Card className="glass-card border-[var(--glass-border)] p-8 md:p-12 gold-glow">
              <CardContent className="p-0">
                <div className="flex justify-center mb-4">
                  {[...Array(reviews[reviewIndex].rating)].map((_, i) => (
                    <Star key={i} className="w-6 h-6 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-lg md:text-xl text-foreground italic mb-6 text-center">
                  "{reviews[reviewIndex].text}"
                </p>
                <div className="text-center">
                  <p className="font-semibold text-primary">{reviews[reviewIndex].name}</p>
                  <p className="text-sm text-muted-foreground">{reviews[reviewIndex].location}</p>
                </div>
              </CardContent>
            </Card>

            <div className="flex justify-center gap-4 mt-8">
              <Button
                variant="outline"
                size="icon"
                onClick={() => setReviewIndex((prev) => (prev === 0 ? reviews.length - 1 : prev - 1))}
                className="gold-glow"
              >
                <ChevronLeft className="w-5 h-5" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                onClick={() => setReviewIndex((prev) => (prev === reviews.length - 1 ? 0 : prev + 1))}
                className="gold-glow"
              >
                <ChevronRight className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Booking CTA Section */}
      <section className="py-24 bg-secondary/30">
        <div className="container mx-auto px-6">
          <Card className="glass-card border-[var(--glass-border)] max-w-4xl mx-auto p-8 md:p-12 gold-glow">
            <CardContent className="p-0 text-center">
              <Sparkles className="w-12 h-12 text-primary mx-auto mb-6 animate-glow" />
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-gradient-gold mb-4">
                Ready to Experience Luxury?
              </h2>
              <p className="text-muted-foreground text-lg mb-8">
                Book your unforgettable stay with us today and discover the art of exceptional hospitality
              </p>
              <div className="grid md:grid-cols-2 gap-4 max-w-md mx-auto mb-8">
                <Input placeholder="Your Name" className="glass-card border-[var(--glass-border)]" />
                <Input placeholder="Email Address" className="glass-card border-[var(--glass-border)]" />
                <Input placeholder="Phone Number" className="glass-card border-[var(--glass-border)]" />
                <Input placeholder="Preferred Date" className="glass-card border-[var(--glass-border)]" />
              </div>
              <Button className="bg-primary text-primary-foreground hover:bg-accent gold-glow px-12 py-6 text-lg">
                Reserve Your Suite
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Location Section */}
      <section id="contact" className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-[var(--gradient-gold)] opacity-5" />
        <div className="container mx-auto px-6 relative">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-gradient-gold mb-4">
              Visit Us
            </h2>
            <p className="text-muted-foreground text-lg">Prime location in the heart of the city</p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
            <div className="space-y-6">
              <Card className="glass-card border-[var(--glass-border)] p-6">
                <div className="flex items-start gap-4">
                  <MapPin className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-foreground mb-2">Address</h3>
                    <p className="text-muted-foreground">123 Luxury Boulevard, Downtown District, Metropolitan City, 10001</p>
                  </div>
                </div>
              </Card>

              <Card className="glass-card border-[var(--glass-border)] p-6">
                <div className="flex items-start gap-4">
                  <Phone className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-foreground mb-2">Phone</h3>
                    <p className="text-muted-foreground">+1 (555) 123-4567</p>
                  </div>
                </div>
              </Card>

              <Card className="glass-card border-[var(--glass-border)] p-6">
                <div className="flex items-start gap-4">
                  <Mail className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-foreground mb-2">Email</h3>
                    <p className="text-muted-foreground">reservations@luxoragrand.com</p>
                  </div>
                </div>
              </Card>
            </div>

            <div className="glass-card border-[var(--glass-border)] p-4 h-96 flex items-center justify-center">
              <div className="text-center">
                <MapPin className="w-12 h-12 text-primary mx-auto mb-4" />
                <p className="text-muted-foreground">Interactive Map</p>
                <p className="text-sm text-muted-foreground mt-2">Premium Downtown Location</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card/50 py-12">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-2xl font-serif font-bold text-gradient-gold mb-4">LUXORA</h3>
              <p className="text-sm text-muted-foreground">
                Redefining luxury hospitality since 1999. Experience the extraordinary.
              </p>
            </div>

            <div>
              <h4 className="font-semibold text-foreground mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#rooms" className="hover:text-primary transition-colors">Rooms & Suites</a></li>
                <li><a href="#amenities" className="hover:text-primary transition-colors">Amenities</a></li>
                <li><a href="#gallery" className="hover:text-primary transition-colors">Gallery</a></li>
                <li><a href="#contact" className="hover:text-primary transition-colors">Contact</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-foreground mb-4">Services</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition-colors">Spa & Wellness</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Fine Dining</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Event Spaces</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Concierge</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-foreground mb-4">Connect</h4>
              <p className="text-sm text-muted-foreground mb-4">
                Follow us for exclusive offers and updates
              </p>
              <div className="flex gap-4">
                {['Facebook', 'Instagram', 'Twitter'].map((social) => (
                  <Button key={social} variant="outline" size="icon" className="gold-glow">
                    <span className="sr-only">{social}</span>
                    <div className="w-4 h-4 bg-primary rounded-full" />
                  </Button>
                ))}
              </div>
            </div>
          </div>

          <div className="border-t border-border pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2024 Luxora Grand Hotel. All rights reserved. | Privacy Policy | Terms of Service</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;

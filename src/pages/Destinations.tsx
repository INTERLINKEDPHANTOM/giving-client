import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { MapPin, ArrowRight, Loader2, Search, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

interface Destination {
  name: string;
  tagline: string;
  image: string | null;
  link: string;
}

const PLACEHOLDER_DESTINATIONS: Destination[] = [
  {
    name: "Goa",
    tagline: "Beaches, sunsets, seafood lanes, and a relaxed coastal rhythm.",
    image: "https://source.unsplash.com/1200x800/?goa,beach",
    link: "/itinerary/goa",
  },
  {
    name: "Dwarka",
    tagline: "Where faith meets the sea, temple bells, and timeless calm.",
    image: "https://source.unsplash.com/1200x800/?dwarka,temple,sea",
    link: "/itinerary/dwarka",
  },
  {
    name: "Manali",
    tagline: "Mountain air, pine trails, riverside cafes, and snow-kissed views.",
    image: "https://source.unsplash.com/1200x800/?manali,mountains",
    link: "/itinerary/manali",
  },
  {
    name: "Jaipur",
    tagline: "Royal forts, pink facades, handicrafts, and old-city food lanes.",
    image: "https://source.unsplash.com/1200x800/?jaipur,city,palace",
    link: "/itinerary/jaipur",
  },
  {
    name: "Udaipur",
    tagline: "Lakeside sunsets, heritage havelis, and romantic evening lights.",
    image: "https://source.unsplash.com/1200x800/?udaipur,lake,india",
    link: "/itinerary/udaipur",
  },
  {
    name: "Varanasi",
    tagline: "Sacred ghats, morning chants, and timeless riverfront rituals.",
    image: "https://source.unsplash.com/1200x800/?varanasi,ghat,ganga",
    link: "/itinerary/varanasi",
  },
  {
    name: "Rishikesh",
    tagline: "River calm, yoga mornings, and suspension bridge walks.",
    image: "https://source.unsplash.com/1200x800/?rishikesh,ganga,bridge",
    link: "/itinerary/rishikesh",
  },
  {
    name: "Leh",
    tagline: "High-altitude roads, monasteries, and stark Himalayan beauty.",
    image: "https://source.unsplash.com/1200x800/?leh,ladakh,mountains",
    link: "/itinerary/leh",
  },
  {
    name: "Munnar",
    tagline: "Tea gardens, misty hills, and green valley drives.",
    image: "https://source.unsplash.com/1200x800/?munnar,tea,hills",
    link: "/itinerary/munnar",
  },
  {
    name: "Pondicherry",
    tagline: "French streets, beach promenade, and cozy cafe culture.",
    image: "https://source.unsplash.com/1200x800/?pondicherry,beach,street",
    link: "/itinerary/pondicherry",
  },
  {
    name: "Hampi",
    tagline: "Ancient ruins, boulder landscapes, and golden-hour temple trails.",
    image: "https://source.unsplash.com/1200x800/?hampi,ruins,temple",
    link: "/itinerary/hampi",
  },
  {
    name: "Coorg",
    tagline: "Coffee estates, forest roads, and laid-back hill-town weather.",
    image: "https://source.unsplash.com/1200x800/?coorg,coffee,hills",
    link: "/itinerary/coorg",
  },
  {
    name: "Alleppey",
    tagline: "Backwater houseboats, coconut trails, and quiet waterside life.",
    image: "https://source.unsplash.com/1200x800/?alleppey,backwaters,kerala",
    link: "/itinerary/alleppey",
  },
  {
    name: "Darjeeling",
    tagline: "Toy train charm, tea estates, and Himalayan sunrise points.",
    image: "https://source.unsplash.com/1200x800/?darjeeling,tea,mountains",
    link: "/itinerary/darjeeling",
  },
];

const getDestinationFallbackImage = (name: string) =>
  `https://source.unsplash.com/1200x800/?${encodeURIComponent(`${name} india travel`)}`;

const Destinations = () => {
  const [destinations, setDestinations] = useState<Destination[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const fetchDestinations = async () => {
      const { data } = await supabase
        .from("itineraries")
        .select("destination, title, cover_image_url")
        .eq("is_published", true)
        .order("created_at", { ascending: false });

      const seen = new Set<string>();
      const dbDestinations = (data || [])
        .map((item) => ({
          name: item.destination.trim(),
          tagline: item.title,
          image: item.cover_image_url,
          link: `/itinerary/${item.destination.trim().toLowerCase()}`,
        }))
        .filter((item) => {
          const key = item.name.toLowerCase();
          if (seen.has(key)) return false;
          seen.add(key);
          return true;
        });

      const merged = [...PLACEHOLDER_DESTINATIONS];
      dbDestinations.forEach((item) => {
        const idx = merged.findIndex((d) => d.name.toLowerCase() === item.name.toLowerCase());
        if (idx >= 0) {
          merged[idx] = {
            ...merged[idx],
            ...item,
            tagline: item.tagline || merged[idx].tagline,
            image: item.image || merged[idx].image,
          };
        } else {
          merged.push(item);
        }
      });

      setDestinations(merged);
      setLoading(false);
    };
    fetchDestinations();
  }, []);

  const filteredDestinations = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return destinations;
    return destinations.filter((d) =>
      d.name.toLowerCase().includes(query) || d.tagline.toLowerCase().includes(query),
    );
  }, [destinations, searchQuery]);

  const featured = filteredDestinations[0];
  const rest = filteredDestinations.slice(1);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-10"
          >
            <div className="text-center mb-6">
              <p className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-widest text-primary font-semibold mb-3">
                <Sparkles className="w-3 h-3" /> Free Guide Zone
              </p>
              <h1 className="text-3xl sm:text-5xl font-heading mb-2">Explore Destinations</h1>
              <p className="text-muted-foreground text-sm sm:text-base max-w-2xl mx-auto">
                Simple, local, free. Pick a place and open a ready guide in seconds.
              </p>
            </div>

            <div className="glass-panel rounded-2xl px-3 py-2.5 sm:px-4 sm:py-3 flex items-center gap-2.5 max-w-xl mx-auto">
              <Search className="w-4 h-4 text-muted-foreground flex-shrink-0" />
              <input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search city or vibe (beach, food, mountains...)"
                className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground/70"
              />
              <span className="text-[11px] px-2 py-0.5 rounded-full bg-primary/10 text-primary font-medium">
                {filteredDestinations.length}
              </span>
            </div>
          </motion.div>

          {loading ? (
            <div className="flex justify-center py-20">
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
          ) : filteredDestinations.length === 0 ? (
            <div className="text-center py-20">
              <MapPin className="w-12 h-12 text-muted-foreground/30 mx-auto mb-4" />
              <p className="text-muted-foreground">
                {searchQuery ? "No matching destination found. Try another keyword." : "No destinations available yet. Check back soon!"}
              </p>
            </div>
          ) : (
            <>
              {featured && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-8"
                >
                  <Link to={featured.link} className="block group">
                    <div className="prism-card rounded-3xl overflow-hidden">
                      <div className="h-56 sm:h-72 bg-muted overflow-hidden relative">
                        <img
                          src={featured.image || getDestinationFallbackImage(featured.name)}
                          alt={featured.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                          loading="lazy"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = `https://picsum.photos/seed/${featured.name.toLowerCase()}/1200/800`;
                          }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                        <div className="absolute bottom-4 left-4 right-4">
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wide bg-white/90 text-primary mb-2">
                            Featured Free Guide
                          </span>
                          <h2 className="text-white text-2xl sm:text-3xl font-heading capitalize">{featured.name}</h2>
                        </div>
                      </div>
                      <div className="p-5 sm:p-6">
                        <p className="text-sm text-muted-foreground italic mb-3">{featured.tagline}</p>
                        <span className="inline-flex items-center gap-1.5 text-sm text-primary font-semibold group-hover:gap-2.5 transition-all">
                          Open Free Local Guide <ArrowRight className="w-4 h-4" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              )}

              {rest.length > 0 && (
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-heading" style={{ color: "hsl(158, 45%, 12%)" }}>More Free Guides</h2>
                    <span className="text-xs text-muted-foreground">{rest.length} destinations</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
                    {rest.map((dest, i) => (
                      <motion.div
                        key={dest.name}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.06 }}
                      >
                        <Link to={dest.link} className="block group">
                          <div className="warm-card-hover rounded-2xl overflow-hidden">
                            <div className="h-44 bg-muted overflow-hidden">
                              <img
                                src={dest.image || getDestinationFallbackImage(dest.name)}
                                alt={dest.name}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                loading="lazy"
                                onError={(e) => {
                                  (e.target as HTMLImageElement).src = `https://picsum.photos/seed/${dest.name.toLowerCase()}/900/600`;
                                }}
                              />
                            </div>
                            <div className="p-5">
                              <h3 className="text-lg font-heading mb-1 capitalize">{dest.name}</h3>
                              <p className="text-sm text-muted-foreground italic mb-3 line-clamp-2">{dest.tagline}</p>
                              <span className="inline-flex items-center gap-1 text-sm text-primary font-medium group-hover:gap-2 transition-all">
                                Read Guide <ArrowRight className="w-4 h-4" />
                              </span>
                            </div>
                          </div>
                        </Link>
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="prism-card rounded-2xl p-5 sm:p-6 mt-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
              >
                <div>
                  <p className="font-heading text-base" style={{ color: "hsl(158, 45%, 12%)" }}>Can’t find your exact route?</p>
                  <p className="text-sm text-muted-foreground">Use Plan Trip and get a personalized itinerary in minutes.</p>
                </div>
                <Link to="/plan" className="sm:flex-shrink-0">
                  <button className="btn-primary px-5 py-2.5 text-sm">Plan My Trip</button>
                </Link>
              </motion.div>
            </>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Destinations;

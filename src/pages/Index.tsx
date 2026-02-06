import { useState, useMemo, useCallback } from "react";
import { properties } from "@/data/properties";
import type { Property } from "@/data/properties";
import PropertyCard from "@/components/PropertyCard";
import PropertyDetail from "@/components/PropertyDetail";
import PropertyFilters from "@/components/PropertyFilters";
import EmptyState from "@/components/EmptyState";
import LoadingState from "@/components/LoadingState";
import { Home, Search, Heart } from "lucide-react";
import { Toggle } from "@/components/ui/toggle";
import { Input } from "@/components/ui/input";

const locations = [...new Set(properties.map((p) => p.location))];

const Index = () => {
  const [selectedLocation, setSelectedLocation] = useState("all");
  const [sortOrder, setSortOrder] = useState("default");
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [isLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [favorites, setFavorites] = useState<Set<number>>(() => {
    try {
      const stored = localStorage.getItem("rentscape-favorites");
      return stored ? new Set(JSON.parse(stored)) : new Set();
    } catch { return new Set(); }
  });
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);

  const toggleFavorite = useCallback((id: number) => {
    setFavorites((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      localStorage.setItem("rentscape-favorites", JSON.stringify([...next]));
      return next;
    });
  }, []);

  const filtered = useMemo(() => {
    let result = properties;
    if (showFavoritesOnly) {
      result = result.filter((p) => favorites.has(p.id));
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.location.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      );
    }
    if (selectedLocation !== "all") {
      result = result.filter((p) => p.location === selectedLocation);
    }
    if (sortOrder === "asc") result = [...result].sort((a, b) => a.price - b.price);
    if (sortOrder === "desc") result = [...result].sort((a, b) => b.price - a.price);
    return result;
  }, [selectedLocation, sortOrder, searchQuery, showFavoritesOnly, favorites]);

  return (
    <main className="min-h-screen bg-background">
      <header className="border-b border-border bg-card/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center">
              <Home className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-xl font-bold leading-tight">RentScape</h1>
              <p className="text-xs text-muted-foreground">Find your next home</p>
            </div>
          </div>
          <div className="relative w-full max-w-xs">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search properties..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9"
            />
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <PropertyFilters
            locations={locations}
            selectedLocation={selectedLocation}
            onLocationChange={setSelectedLocation}
            sortOrder={sortOrder}
            onSortChange={setSortOrder}
            resultCount={filtered.length}
          />
          <Toggle
            pressed={showFavoritesOnly}
            onPressedChange={setShowFavoritesOnly}
            aria-label="Show favorites only"
            className="gap-1.5 data-[state=on]:bg-destructive/10 data-[state=on]:text-destructive"
          >
            <Heart className={`w-4 h-4 ${showFavoritesOnly ? "fill-destructive" : ""}`} />
            <span className="text-sm">Favorites</span>
          </Toggle>
        </div>

        {isLoading ? (
          <LoadingState />
        ) : filtered.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((property, i) => (
              <PropertyCard
                key={property.id}
                property={property}
                onClick={setSelectedProperty}
                index={i}
                isFavorite={favorites.has(property.id)}
                onToggleFavorite={toggleFavorite}
              />
            ))}
          </div>
        )}
      </div>

      <PropertyDetail
        property={selectedProperty}
        open={!!selectedProperty}
        onClose={() => setSelectedProperty(null)}
      />
    </main>
  );
};

export default Index;

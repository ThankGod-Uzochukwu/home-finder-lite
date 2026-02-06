import { MapPin, Bed, Bath, Maximize, Heart } from "lucide-react";
import type { Property } from "@/data/properties";

interface PropertyCardProps {
  property: Property;
  onClick: (property: Property) => void;
  index: number;
  isFavorite: boolean;
  onToggleFavorite: (id: number) => void;
}

const PropertyCard = ({ property, onClick, index, isFavorite, onToggleFavorite }: PropertyCardProps) => {
  return (
    <div
      className="group w-full text-left rounded-lg overflow-hidden bg-card border border-border shadow-sm hover:shadow-lg transition-all duration-300 animate-fade-in relative"
      style={{ animationDelay: `${index * 80}ms` }}
    >
      <button
        onClick={(e) => {
          e.stopPropagation();
          onToggleFavorite(property.id);
        }}
        aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
        className="absolute top-3 right-3 z-[2] w-8 h-8 rounded-full bg-card/80 backdrop-blur-sm flex items-center justify-center hover:scale-110 transition-transform"
      >
        <Heart
          className={`w-4 h-4 transition-colors ${isFavorite ? "fill-destructive text-destructive" : "text-muted-foreground"}`}
        />
      </button>
      <button
        onClick={() => onClick(property)}
        className="w-full text-left focus:outline-none focus:ring-2 focus:ring-ring"
      >
      <div className="relative overflow-hidden aspect-[3/2]">
        <img
          src={property.image}
          alt={property.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        {!property.available && (
          <span className="absolute top-3 right-3 bg-destructive text-destructive-foreground text-xs font-semibold px-2.5 py-1 rounded-full">
            Unavailable
          </span>
        )}
        <span className="absolute bottom-3 left-3 bg-primary text-primary-foreground text-sm font-semibold px-3 py-1 rounded-full">
          ${property.price.toLocaleString()}/mo
        </span>
      </div>

      <div className="p-4 space-y-2">
        <h3 className="font-heading text-lg font-semibold text-card-foreground leading-tight group-hover:text-primary transition-colors">
          {property.title}
        </h3>
        <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
          <MapPin className="w-3.5 h-3.5" />
          {property.location}
        </p>
        <div className="flex items-center gap-4 text-xs text-muted-foreground pt-1 border-t border-border">
          <span className="flex items-center gap-1"><Bed className="w-3.5 h-3.5" />{property.bedrooms} bed</span>
          <span className="flex items-center gap-1"><Bath className="w-3.5 h-3.5" />{property.bathrooms} bath</span>
          <span className="flex items-center gap-1"><Maximize className="w-3.5 h-3.5" />{property.area} sqft</span>
        </div>
      </div>
      </button>
    </div>
  );
};

export default PropertyCard;

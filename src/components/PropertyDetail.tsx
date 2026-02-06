import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { MapPin, Bed, Bath, Maximize, X } from "lucide-react";
import type { Property } from "@/data/properties";

interface PropertyDetailProps {
  property: Property | null;
  open: boolean;
  onClose: () => void;
}

const PropertyDetail = ({ property, open, onClose }: PropertyDetailProps) => {
  if (!property) return null;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto p-0 gap-0">
        <div className="relative">
          <img
            src={property.image}
            alt={property.title}
            className="w-full aspect-video object-cover"
          />
          {!property.available && (
            <span className="absolute top-4 right-4 bg-destructive text-destructive-foreground text-sm font-semibold px-3 py-1 rounded-full">
              Unavailable
            </span>
          )}
        </div>

        <div className="p-6 space-y-5">
          <DialogHeader className="space-y-1 text-left">
            <DialogTitle className="font-heading text-2xl font-bold">
              {property.title}
            </DialogTitle>
            <p className="flex items-center gap-1.5 text-muted-foreground">
              <MapPin className="w-4 h-4" />
              {property.location}
            </p>
          </DialogHeader>

          <div className="flex items-center gap-6 text-sm text-muted-foreground">
            <span className="flex items-center gap-1.5"><Bed className="w-4 h-4" />{property.bedrooms} Bedrooms</span>
            <span className="flex items-center gap-1.5"><Bath className="w-4 h-4" />{property.bathrooms} Bathrooms</span>
            <span className="flex items-center gap-1.5"><Maximize className="w-4 h-4" />{property.area} sqft</span>
          </div>

          <div className="bg-primary/10 rounded-lg px-4 py-3">
            <span className="text-2xl font-bold text-primary">
              ${property.price.toLocaleString()}
            </span>
            <span className="text-muted-foreground text-sm"> / month</span>
          </div>

          <div>
            <h4 className="font-heading text-lg font-semibold mb-2">About</h4>
            <p className="text-muted-foreground leading-relaxed">{property.description}</p>
          </div>

          <div>
            <h4 className="font-heading text-lg font-semibold mb-2">Amenities</h4>
            <div className="flex flex-wrap gap-2">
              {property.amenities.map((amenity) => (
                <span
                  key={amenity}
                  className="bg-secondary text-secondary-foreground text-xs font-medium px-3 py-1.5 rounded-full"
                >
                  {amenity}
                </span>
              ))}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default PropertyDetail;

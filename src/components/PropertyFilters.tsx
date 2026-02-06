import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowUpDown, MapPin } from "lucide-react";

interface PropertyFiltersProps {
  locations: string[];
  selectedLocation: string;
  onLocationChange: (location: string) => void;
  sortOrder: string;
  onSortChange: (sort: string) => void;
  resultCount: number;
}

const PropertyFilters = ({
  locations,
  selectedLocation,
  onLocationChange,
  sortOrder,
  onSortChange,
  resultCount,
}: PropertyFiltersProps) => {
  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
      <p className="text-sm text-muted-foreground">
        Showing <span className="font-semibold text-foreground">{resultCount}</span> properties
      </p>

      <div className="flex items-center gap-3 w-full sm:w-auto">
        <Select value={selectedLocation} onValueChange={onLocationChange}>
          <SelectTrigger className="w-full sm:w-[180px]">
            <MapPin className="w-4 h-4 mr-2 text-muted-foreground" />
            <SelectValue placeholder="All Locations" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Locations</SelectItem>
            {locations.map((loc) => (
              <SelectItem key={loc} value={loc}>{loc}</SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={sortOrder} onValueChange={onSortChange}>
          <SelectTrigger className="w-full sm:w-[180px]">
            <ArrowUpDown className="w-4 h-4 mr-2 text-muted-foreground" />
            <SelectValue placeholder="Sort by Price" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="default">Default</SelectItem>
            <SelectItem value="asc">Price: Low to High</SelectItem>
            <SelectItem value="desc">Price: High to Low</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
};

export default PropertyFilters;

import { Home } from "lucide-react";

const EmptyState = () => (
  <div className="flex flex-col items-center justify-center py-20 text-center">
    <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
      <Home className="w-7 h-7 text-muted-foreground" />
    </div>
    <h3 className="font-heading text-xl font-semibold mb-1">No properties found</h3>
    <p className="text-muted-foreground text-sm max-w-xs">
      Try adjusting your filters to see more results.
    </p>
  </div>
);

export default EmptyState;

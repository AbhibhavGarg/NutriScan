import { useState, useEffect } from "react";
import { Search, X, Cpu } from "lucide-react";
import { products } from "@/data/products";
import { useNavigate } from "react-router-dom";

interface SearchBarProps {
  onSearch?: (query: string) => void;
}

const SearchBar = ({ onSearch }: SearchBarProps) => {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState<typeof products>([]);
  const [isScanning, setIsScanning] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (query.length > 1) {
      const matches = products.filter(
        (p) =>
          p.name.toLowerCase().includes(query.toLowerCase()) ||
          p.brand.toLowerCase().includes(query.toLowerCase()) ||
          p.category.toLowerCase().includes(query.toLowerCase())
      );
      setSuggestions(matches);
    } else {
      setSuggestions([]);
    }
  }, [query]);

  const handleScan = () => {
    setIsScanning(true);
    setTimeout(() => {
      setIsScanning(false);
      onSearch?.(query);
    }, 1500);
  };

  const handleSelect = (productId: string) => {
    setQuery("");
    setSuggestions([]);
    navigate(`/product/${productId}`);
  };

  return (
    <div className="relative w-full max-w-2xl mx-auto">
      <div className={`glass-card flex items-center gap-3 px-4 py-3 rounded-2xl transition-all duration-300 ${
        query ? "border-primary/40 shadow-neon-green" : ""
      }`}>
        {isScanning ? (
          <Cpu size={20} className="text-primary animate-spin flex-shrink-0" />
        ) : (
          <Search size={20} className="text-muted-foreground flex-shrink-0" />
        )}

        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search product, brand, or scan barcode..."
          className="flex-1 bg-transparent outline-none text-foreground placeholder:text-muted-foreground text-sm font-inter"
          onKeyDown={(e) => e.key === "Enter" && handleScan()}
        />

        {query && (
          <button
            onClick={() => { setQuery(""); setSuggestions([]); }}
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            <X size={16} />
          </button>
        )}

        <button
          onClick={handleScan}
          className="px-4 py-1.5 rounded-xl text-xs font-bold tracking-wider bg-primary text-primary-foreground hover:opacity-90 transition-all"
          style={{ boxShadow: "0 0 12px hsl(142 76% 48% / 0.4)" }}
        >
          {isScanning ? "SCANNING..." : "SCAN AI"}
        </button>
      </div>

      {/* Suggestions dropdown */}
      {suggestions.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-2 glass-card rounded-xl overflow-hidden z-50 border border-primary/20">
          {suggestions.map((product) => (
            <button
              key={product.id}
              className="w-full flex items-center gap-3 px-4 py-3 hover:bg-primary/10 transition-colors text-left border-b border-border/50 last:border-0"
              onClick={() => handleSelect(product.id)}
            >
              <span className="text-xl">{product.emoji}</span>
              <div className="flex-1">
                <p className="text-sm font-semibold">{product.name}</p>
                <p className="text-xs text-muted-foreground">{product.brand} · {product.category}</p>
              </div>
              <div className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                product.safetyLevel === "safe" ? "badge-safe" :
                product.safetyLevel === "caution" ? "badge-caution" : "badge-danger"
              }`}>
                {product.safetyScore}
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default SearchBar;

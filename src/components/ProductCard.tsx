import { useNavigate } from "react-router-dom";
import { Product, getSafetyColor, getSafetyLabel } from "@/data/products";
import { Shield, AlertTriangle, XCircle, ChevronRight } from "lucide-react";

interface ProductCardProps {
  product: Product;
  delay?: number;
}

const ProductCard = ({ product, delay = 0 }: ProductCardProps) => {
  const navigate = useNavigate();
  const colors = getSafetyColor(product.safetyLevel);

  const SafetyIcon = product.safetyLevel === "safe" ? Shield : product.safetyLevel === "caution" ? AlertTriangle : XCircle;

  return (
    <div
      className="glass-card p-5 cursor-pointer group animate-fade-in-up relative overflow-hidden"
      style={{ animationDelay: `${delay}ms` }}
      onClick={() => navigate(`/product/${product.id}`)}
    >
      {/* Background accent */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: `radial-gradient(circle at top right, ${colors.hex}08 0%, transparent 60%)` }}
      />

      {/* Recall alert badge */}
      {product.recallAlert && (
        <div className="absolute top-3 right-3 badge-danger px-2 py-0.5 rounded-full text-xs font-bold animate-pulse">
          ⚠ RECALL
        </div>
      )}

      <div className="flex items-start gap-4 relative">
        {/* Product emoji/image */}
        <div
          className="w-16 h-16 rounded-xl flex items-center justify-center text-3xl flex-shrink-0"
          style={{ background: `${colors.hex}18`, border: `1px solid ${colors.hex}30` }}
        >
          {product.emoji}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="font-orbitron font-bold text-sm text-foreground leading-tight">{product.name}</h3>
              <p className="text-xs text-muted-foreground mt-0.5">{product.brand} · {product.category}</p>
            </div>
          </div>

          {/* Safety Score */}
          <div className="flex items-center gap-3 mt-3">
            <div className="flex items-center gap-1.5">
              <SafetyIcon size={14} style={{ color: colors.hex }} />
              <span className="font-mono font-bold text-lg" style={{ color: colors.hex }}>
                {product.safetyScore}
              </span>
              <span className="text-xs text-muted-foreground">/100</span>
            </div>
            <div className={`px-2.5 py-0.5 rounded-full text-xs font-bold tracking-wider ${colors.bg}`}>
              {getSafetyLabel(product.safetyLevel)}
            </div>
          </div>

          {/* Compliance bar */}
          <div className="mt-3">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs text-muted-foreground">Compliance</span>
              <span className="text-xs font-mono" style={{ color: colors.hex }}>
                {product.complianceCount}/{product.totalChecks}
              </span>
            </div>
            <div className="h-1.5 rounded-full bg-muted overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-1000"
                style={{
                  width: `${(product.complianceCount / product.totalChecks) * 100}%`,
                  backgroundColor: colors.hex,
                  boxShadow: `0 0 8px ${colors.hex}80`,
                }}
              />
            </div>
          </div>

          {/* Concern tags */}
          <div className="flex flex-wrap gap-1.5 mt-3">
            {product.concerns.slice(0, 2).map((concern) => (
              <span key={concern} className="px-2 py-0.5 rounded text-xs bg-muted text-muted-foreground">
                {concern}
              </span>
            ))}
            {product.concerns.length > 2 && (
              <span className="px-2 py-0.5 rounded text-xs bg-muted text-muted-foreground">
                +{product.concerns.length - 2}
              </span>
            )}
          </div>
        </div>

        <ChevronRight
          size={18}
          className="text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all duration-300 flex-shrink-0 mt-1"
        />
      </div>
    </div>
  );
};

export default ProductCard;

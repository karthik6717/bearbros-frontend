import { useState } from "react";
import { Heart, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  images: {
    front: string;
    back: string;
    side: string;
  };
  fit: "Regular" | "Oversized";
  colors: string[];
  isNew?: boolean;
  isSale?: boolean;
  onQuickView?: (id: string) => void;
  onAddToWishlist?: (id: string) => void;
  onAddToCart?: (id: string) => void;
}

const getImageUrl = (url: string) =>
  url?.startsWith('/uploads/') ? `http://localhost:8082${url}` : url;

const ProductCard = ({
  id,
  name,
  price,
  originalPrice,
  images,
  fit,
  colors,
  isNew,
  isSale,
  onQuickView,
  onAddToWishlist,
  onAddToCart,
}: ProductCardProps) => {
  const [currentImage, setCurrentImage] = useState(getImageUrl(images.front));
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="product-card group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image Container */}
      <div className="relative aspect-[3/4] overflow-hidden bg-muted">
        <img
          src={getImageUrl(currentImage)}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {isNew && <Badge className="bg-primary text-primary-foreground">New</Badge>}
          {isSale && <Badge variant="destructive">Sale</Badge>}
          <Badge variant="secondary">{fit} Fit</Badge>
        </div>

        {/* Action Buttons */}
        <div className={`absolute top-3 right-3 flex flex-col gap-2 transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-0'}`}>
          <Button
            variant="secondary"
            size="icon"
            className="rounded-full"
            onClick={() => onAddToWishlist?.(id)}
          >
            <Heart className="h-4 w-4" />
          </Button>
          <Button
            variant="secondary"
            size="icon"
            className="rounded-full"
            onClick={() => onQuickView?.(id)}
          >
            <Eye className="h-4 w-4" />
          </Button>
        </div>

        {/* Image Navigation Dots */}
        <div className={`absolute bottom-3 left-1/2 transform -translate-x-1/2 flex gap-2 transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-0'}`}>
          {Object.entries(images).map(([view, src]) => (
            <button
              key={view}
              onClick={() => setCurrentImage(getImageUrl(src))}
              className={`w-2 h-2 rounded-full transition-colors ${
                currentImage === getImageUrl(src) ? 'bg-primary' : 'bg-white/50'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Product Info */}
      <div className="p-4">
        <h3 className="font-medium text-foreground mb-2 line-clamp-2">{name}</h3>
        
        {/* Colors */}
        <div className="flex gap-1 mb-3">
          {colors.slice(0, 4).map((color, index) => (
            <div
              key={index}
              className="w-4 h-4 rounded-full border border-border"
              style={{ backgroundColor: color }}
            />
          ))}
          {colors.length > 4 && (
            <span className="text-xs text-muted-foreground ml-1">
              +{colors.length - 4}
            </span>
          )}
        </div>

        {/* Price */}
        <div className="flex items-center gap-2">
          <span className="font-semibold text-foreground">₹{price}</span>
          {originalPrice && (
            <span className="text-sm text-muted-foreground line-through">
              ₹{originalPrice}
            </span>
          )}
        </div>
      </div>

      {/* Add to Cart Button */}
      <div className={`px-4 pb-4 transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-0'}`}>
        <Button className="w-full btn-primary" onClick={() => onAddToCart?.(id)}>
          Add to Cart
        </Button>
      </div>
    </div>
  );
};

export default ProductCard;
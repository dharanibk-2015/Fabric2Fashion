import { Link } from "wouter";

interface ProductCardProps {
  product: {
    id: number;
    name: string;
    category: string;
    price: number;
    image: string;
    description: string;
  };
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Link href={`/product/${product.id}`}>
      <div className="group overflow-hidden border-none shadow-sm hover:shadow-md transition-all duration-300 rounded-lg bg-card cursor-pointer h-full flex flex-col">
        <div className="relative aspect-[3/4] overflow-hidden bg-muted">
          <img 
            src={product.image} 
            alt={product.name}
            className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
          />
        </div>
        <div className="p-4 flex-1 flex flex-col">
          <p className="text-xs text-muted-foreground mb-1 uppercase tracking-wider">{product.category}</p>
          <h3 className="font-serif text-lg font-medium leading-tight mb-2 group-hover:text-primary transition-colors line-clamp-1">
            {product.name}
          </h3>
          <p className="font-bold text-primary mt-auto">₹{product.price.toLocaleString('en-IN')}</p>
        </div>
      </div>
    </Link>
  );
}

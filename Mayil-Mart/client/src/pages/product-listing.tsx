import { Link, useLocation } from "wouter";
import { ProductCard } from "@/components/product-card";
import { products, menSubcategories, kidsSubcategories } from "@/lib/mockData";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Checkbox } from "@/components/ui/checkbox";
import { ArrowLeft, ChevronDown } from "lucide-react";
import React, { useState, useMemo, useEffect } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

interface FilterState {
  categories: string[];
  subcategories: string[];
  colors: string[];
  sizes: string[];
  priceRange: [number, number];
  rating: number;
}

export default function ProductListing() {
  const [location, setLocation] = useLocation();
  
  // Get search params from URL
  const searchParams = new URLSearchParams(window.location.search);
  const categoryFilter = searchParams.get("category");
  const searchQuery = searchParams.get("search")?.toLowerCase() || '';
  
  const [filters, setFilters] = useState<FilterState>({
    categories: categoryFilter ? [categoryFilter] : [],
    subcategories: [],
    colors: [],
    sizes: [],
    priceRange: [0, 20000],
    rating: 0
  });

  const [expandedFilters, setExpandedFilters] = useState({
    category: true,
    subcategory: true,
    price: true,
    color: true,
    size: true,
    rating: false
  });

  // Extract unique colors and sizes from products
  const uniqueColors = ["Navy", "Black", "White", "Blue", "Red", "Green", "Beige", "Gray", "Multicolor"];
  const uniqueSizes = Array.from(new Set(products.flatMap(p => p.sizes || [])));

  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      // Category filter
      if (filters.categories.length > 0 && !filters.categories.includes(product.category)) {
        return false;
      }
      
      // Subcategory filter
      if (filters.subcategories.length > 0 && !filters.subcategories.includes(product.subcategory || '')) {
        return false;
      }
      
      // Search filter
      if (searchQuery) {
        const matchesSearch = 
          product.name.toLowerCase().includes(searchQuery) || 
          product.description.toLowerCase().includes(searchQuery) ||
          (product.subcategory && product.subcategory.toLowerCase().includes(searchQuery));
        if (!matchesSearch) return false;
      }
      
      // Price filter
      if (product.price < filters.priceRange[0] || product.price > filters.priceRange[1]) {
        return false;
      }

      // Size filter
      if (filters.sizes.length > 0) {
        const hasMatchingSize = product.sizes?.some(size => filters.sizes.includes(size));
        if (!hasMatchingSize) return false;
      }

      // Color filter
      if (filters.colors.length > 0) {
        const hasExplicitColor = (product.color || '').trim() !== '';
        let matchesColor = false;
        if (hasExplicitColor) {
          const productColor = (product.color || '').toLowerCase();
          matchesColor = filters.colors.some(c => productColor === c.toLowerCase());
        } else {
          // Try to infer color from product name/description when explicit color missing
          const haystack = ((product.name || '') + ' ' + (product.description || '')).toLowerCase();
          matchesColor = filters.colors.some(c => {
            const lc = c.toLowerCase();
            if (lc === 'gray') {
              return haystack.includes('gray') || haystack.includes('grey');
            }
            if (lc === 'multicolor') {
              return haystack.includes('multicolor') || haystack.includes('colorful') || haystack.includes('printed');
            }
            return haystack.includes(lc);
          });
        }
        if (!matchesColor) return false;
      }

      return true;
    });
  }, [filters, searchQuery]);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      
      <main className="flex-1 container py-8 px-4 md:px-6">
        <div className="flex items-center gap-2 mb-8 text-sm text-muted-foreground">
          <Link href="/" className="hover:text-primary">Home</Link>
          <span>/</span>
          <span className="text-foreground font-medium">Products</span>
        </div>

        <div className="flex flex-col md:flex-row gap-8">
          {/* Filters Sidebar */}
          <aside className="w-full md:w-72 space-y-4">
            
            {/* Category Filter */}
            <Card className="overflow-hidden">
              <button
                onClick={() => setExpandedFilters({...expandedFilters, category: !expandedFilters.category})}
                className="w-full p-4 flex items-center justify-between hover:bg-muted/50 transition-colors"
              >
                <h3 className="font-serif font-bold text-lg">Categories</h3>
                <ChevronDown className={`w-5 h-5 transition-transform ${expandedFilters.category ? '' : '-rotate-90'}`} />
              </button>
              {expandedFilters.category && (
                <CardContent className="pt-0 space-y-3 pb-4">
                  {["Men", "Kids"].map(cat => (
                    <div key={cat} className="flex items-center space-x-2">
                      <Checkbox
                        id={`cat-${cat}`}
                        checked={filters.categories.includes(cat)}
                        onCheckedChange={(checked) => {
                          setFilters({
                            ...filters,
                            categories: checked 
                              ? [...filters.categories, cat]
                              : filters.categories.filter(c => c !== cat)
                          });
                        }}
                      />
                      <label htmlFor={`cat-${cat}`} className="text-sm cursor-pointer hover:text-primary transition-colors">
                        {cat}
                      </label>
                    </div>
                  ))}
                </CardContent>
              )}
            </Card>

            {/* Subcategory Filter */}
            {filters.categories.length > 0 && (
              <Card className="overflow-hidden">
                <button
                  onClick={() => setExpandedFilters({...expandedFilters, subcategory: !expandedFilters.subcategory})}
                  className="w-full p-4 flex items-center justify-between hover:bg-muted/50 transition-colors"
                >
                  <h3 className="font-serif font-bold text-lg">Subcategory</h3>
                  <ChevronDown className={`w-5 h-5 transition-transform ${expandedFilters.subcategory ? '' : '-rotate-90'}`} />
                </button>
                {expandedFilters.subcategory && (
                  <CardContent className="pt-0 space-y-3 pb-4">
                    {filters.categories.includes("Men") && (
                      <>
                        <div className="font-semibold text-sm text-primary mb-2">Men's Categories</div>
                        {menSubcategories.map(subcat => (
                          <div key={subcat.id} className="flex items-center space-x-2">
                            <Checkbox
                              id={`subcat-${subcat.id}`}
                              checked={filters.subcategories.includes(subcat.name)}
                              onCheckedChange={(checked) => {
                                setFilters({
                                  ...filters,
                                  subcategories: checked 
                                    ? [...filters.subcategories, subcat.name]
                                    : filters.subcategories.filter(s => s !== subcat.name)
                                });
                              }}
                            />
                            <label htmlFor={`subcat-${subcat.id}`} className="text-sm cursor-pointer hover:text-primary transition-colors">
                              {subcat.name}
                            </label>
                          </div>
                        ))}
                      </>
                    )}
                    {filters.categories.includes("Kids") && (
                      <>
                        <div className="font-semibold text-sm text-primary mb-2">Kids' Categories</div>
                        {kidsSubcategories.map(subcat => (
                          <div key={subcat.id} className="flex items-center space-x-2">
                            <Checkbox
                              id={`subcat-${subcat.id}`}
                              checked={filters.subcategories.includes(subcat.name)}
                              onCheckedChange={(checked) => {
                                setFilters({
                                  ...filters,
                                  subcategories: checked 
                                    ? [...filters.subcategories, subcat.name]
                                    : filters.subcategories.filter(s => s !== subcat.name)
                                });
                              }}
                            />
                            <label htmlFor={`subcat-${subcat.id}`} className="text-sm cursor-pointer hover:text-primary transition-colors">
                              {subcat.name}
                            </label>
                          </div>
                        ))}
                      </>
                    )}
                    {filters.categories.length > 1 && (
                      <>
                        <Separator className="my-2" />
                        <div className="font-semibold text-sm text-primary mb-2">Kids' Categories</div>
                        {kidsSubcategories.map(subcat => (
                          <div key={`kids-${subcat.id}`} className="flex items-center space-x-2">
                            <Checkbox
                              id={`subcat-kids-${subcat.id}`}
                              checked={filters.subcategories.includes(subcat.name)}
                              onCheckedChange={(checked) => {
                                setFilters({
                                  ...filters,
                                  subcategories: checked 
                                    ? [...filters.subcategories, subcat.name]
                                    : filters.subcategories.filter(s => s !== subcat.name)
                                });
                              }}
                            />
                            <label htmlFor={`subcat-kids-${subcat.id}`} className="text-sm cursor-pointer hover:text-primary transition-colors">
                              {subcat.name}
                            </label>
                          </div>
                        ))}
                      </>
                    )}
                  </CardContent>
                )}
              </Card>
            )}

            {/* Price Range Filter */}
            <Card className="overflow-hidden">
              <button
                onClick={() => setExpandedFilters({...expandedFilters, price: !expandedFilters.price})}
                className="w-full p-4 flex items-center justify-between hover:bg-muted/50 transition-colors"
              >
                <h3 className="font-serif font-bold text-lg">Price Range</h3>
                <ChevronDown className={`w-5 h-5 transition-transform ${expandedFilters.price ? '' : '-rotate-90'}`} />
              </button>
              {expandedFilters.price && (
                <CardContent className="pt-0 space-y-3 pb-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span>₹{filters.priceRange[0]}</span>
                      <span>₹{filters.priceRange[1]}</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="20000"
                      value={filters.priceRange[0]}
                      onChange={(e) => {
                        const newMin = Math.min(Number(e.target.value), filters.priceRange[1]);
                        setFilters({...filters, priceRange: [newMin, filters.priceRange[1]]});
                      }}
                      className="w-full"
                    />
                    <input
                      type="range"
                      min="0"
                      max="20000"
                      value={filters.priceRange[1]}
                      onChange={(e) => {
                        const newMax = Math.max(Number(e.target.value), filters.priceRange[0]);
                        setFilters({...filters, priceRange: [filters.priceRange[0], newMax]});
                      }}
                      className="w-full"
                    />
                  </div>
                  <div className="flex gap-2">
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => setFilters({...filters, priceRange: [0, 1000]})}
                      className={filters.priceRange[1] === 1000 ? "border-primary bg-primary/10" : ""}
                    >
                      Under ₹1K
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => setFilters({...filters, priceRange: [1000, 5000]})}
                      className={filters.priceRange[0] === 1000 && filters.priceRange[1] === 5000 ? "border-primary bg-primary/10" : ""}
                    >
                      ₹1K-₹5K
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => setFilters({...filters, priceRange: [5000, 20000]})}
                      className={filters.priceRange[0] === 5000 ? "border-primary bg-primary/10" : ""}
                    >
                      ₹5K+
                    </Button>
                  </div>
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={() => setFilters({...filters, priceRange: [0, 20000]})}
                    className="w-full text-muted-foreground"
                  >
                    Reset Price
                  </Button>
                </CardContent>
              )}
            </Card>

            {/* Size Filter */}
            <Card className="overflow-hidden">
              <button
                onClick={() => setExpandedFilters({...expandedFilters, size: !expandedFilters.size})}
                className="w-full p-4 flex items-center justify-between hover:bg-muted/50 transition-colors"
              >
                <h3 className="font-serif font-bold text-lg">Sizes</h3>
                <ChevronDown className={`w-5 h-5 transition-transform ${expandedFilters.size ? '' : '-rotate-90'}`} />
              </button>
              {expandedFilters.size && (
                <CardContent className="pt-0 space-y-3 pb-4">
                  <div className="grid grid-cols-3 gap-2">
                    {uniqueSizes.map(size => (
                      <Button
                        key={size}
                        variant={filters.sizes.includes(size) ? "default" : "outline"}
                        size="sm"
                        onClick={() => {
                          setFilters({
                            ...filters,
                            sizes: filters.sizes.includes(size)
                              ? filters.sizes.filter(s => s !== size)
                              : [...filters.sizes, size]
                          });
                        }}
                        className="text-xs"
                      >
                        {size}
                      </Button>
                    ))}
                  </div>
                  {filters.sizes.length > 0 && (
                    <Button 
                      variant="ghost" 
                      size="sm"
                      onClick={() => setFilters({...filters, sizes: []})}
                      className="w-full text-muted-foreground"
                    >
                      Clear Sizes
                    </Button>
                  )}
                </CardContent>
              )}
            </Card>

            {/* Color Filter */}
            <Card className="overflow-hidden">
              <button
                onClick={() => setExpandedFilters({...expandedFilters, color: !expandedFilters.color})}
                className="w-full p-4 flex items-center justify-between hover:bg-muted/50 transition-colors"
              >
                <h3 className="font-serif font-bold text-lg">Colors</h3>
                <ChevronDown className={`w-5 h-5 transition-transform ${expandedFilters.color ? '' : '-rotate-90'}`} />
              </button>
              {expandedFilters.color && (
                <CardContent className="pt-0 space-y-3 pb-4">
                  <div className="grid grid-cols-2 gap-2">
                    {uniqueColors.map(color => (
                      <div key={color} className="flex items-center space-x-2">
                        <Checkbox
                          id={`color-${color}`}
                          checked={filters.colors.includes(color)}
                          onCheckedChange={(checked) => {
                            setFilters({
                              ...filters,
                              colors: checked 
                                ? [...filters.colors, color]
                                : filters.colors.filter(c => c !== color)
                            });
                          }}
                        />
                        <label htmlFor={`color-${color}`} className="text-sm cursor-pointer hover:text-primary transition-colors flex items-center gap-2">
                          <div 
                            className="w-3 h-3 rounded-full border border-gray-300"
                            style={{backgroundColor: getColorHex(color)}}
                          />
                          {color}
                        </label>
                      </div>
                    ))}
                  </div>
                  {filters.colors.length > 0 && (
                    <Button 
                      variant="ghost" 
                      size="sm"
                      onClick={() => setFilters({...filters, colors: []})}
                      className="w-full text-muted-foreground"
                    >
                      Clear Colors
                    </Button>
                  )}
                </CardContent>
              )}
            </Card>

            {/* Clear All Filters */}
            <Button
              variant="outline"
              className="w-full"
              onClick={() => {
                setFilters({
                  categories: [],
                  colors: [],
                  sizes: [],
                  priceRange: [0, 20000],
                  rating: 0
                });
              }}
            >
              Clear All Filters
            </Button>
          </aside>

          {/* Product Grid */}
          <div className="flex-1">
            <div className="mb-6">
              <div className="flex items-center justify-between mb-2">
                <h1 className="text-3xl font-serif font-bold text-primary">
                  {searchQuery ? `Search Results for "${searchQuery}"` : 'Our Collection'}
                </h1>
                <span className="text-sm text-muted-foreground">
                  {filteredProducts.length} items
                </span>
              </div>
              {(filters.categories.length > 0 || filters.sizes.length > 0 || filters.colors.length > 0 || searchQuery) && (
                <div className="flex flex-wrap gap-2 mt-4">
                  {filters.categories.map(cat => (
                    <div key={cat} className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm flex items-center gap-2">
                      {cat}
                      <button onClick={() => setFilters({...filters, categories: filters.categories.filter(c => c !== cat)})}>×</button>
                    </div>
                  ))}
                  {filters.sizes.map(size => (
                    <div key={size} className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm flex items-center gap-2">
                      Size: {size}
                      <button onClick={() => setFilters({...filters, sizes: filters.sizes.filter(s => s !== size)})}>×</button>
                    </div>
                  ))}
                  {filters.colors.map(color => (
                    <div key={color} className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm flex items-center gap-2">
                      {color}
                      <button onClick={() => setFilters({...filters, colors: filters.colors.filter(c => c !== color)})}>×</button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {filteredProducts.map((product) => (
                  <Link href={`/product/${product.id}`} key={product.id}>
                    <div className="cursor-pointer">
                      <ProductCard product={product} />
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="text-center py-20 bg-muted/20 rounded-lg">
                <p className="text-lg text-muted-foreground mb-4">No products found matching your criteria.</p>
                <Button onClick={() => {
                  setFilters({
                    categories: [],
                    colors: [],
                    sizes: [],
                    priceRange: [0, 20000],
                    rating: 0
                  });
                  setLocation("/products");
                }}>Clear Filters</Button>
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

// Helper function to get color hex values
function getColorHex(color: string): string {
  const colorMap: Record<string, string> = {
    "Navy": "#000080",
    "Black": "#000000",
    "White": "#FFFFFF",
    "Blue": "#0066CC",
    "Red": "#FF0000",
    "Green": "#00AA00",
    "Beige": "#F5E6D3",
    "Gray": "#808080",
    "Multicolor": "#FF00FF"
  };
  return colorMap[color] || "#CCCCCC";
}

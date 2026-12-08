import Link from "next/link"
import { memo } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Star, Heart, ShoppingCart } from "lucide-react"
import Image from "next/image"
import { products as trendingProducts } from "@/lib/catalog"

// Using React.memo to prevent unnecessary re-renders of trending products
// This component renders static product data and doesn't need frequent updates
export const TrendingProducts = memo(function TrendingProducts({
  showViewAll = true,
}: {
  showViewAll?: boolean
}) {
  return (
    <section className="section-spacing">
      <div className="container mx-auto container-spacing">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8 sm:mb-12 gap-4">
          <div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4">Trending Now</h2>
            <p className="text-base sm:text-lg text-muted-foreground">
              Most popular cakes and treats loved by our community
            </p>
          </div>

          {showViewAll && (
            <Button variant="outline" className="touch-target focus-ring hidden sm:inline-flex" asChild>
              <Link href="/trending">View All Trending</Link>
            </Button>
          )}
        </div>

        {/* Products Grid - Mobile-first responsive */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
          {trendingProducts.map((product) => (
            <Card
              key={product.id}
              className="group hover:shadow-lg transition-all duration-300 overflow-hidden border-0 bg-background h-full"
            >
              <div className="relative h-48 sm:h-56 overflow-hidden">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="group-hover:scale-105 transition-transform duration-300 object-cover"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
                />
                <div className="absolute top-2 right-2 flex flex-col gap-2">
                  <Button variant="secondary" size="icon" className="h-8 w-8 rounded-full bg-background/80 backdrop-blur-sm hover:bg-background/100 touch-target focus-ring">
                    <Heart className="h-4 w-4" />
                    <span className="sr-only">Add to favorites</span>
                  </Button>
                  {product.isCustomizable && (
                    <Badge variant="secondary" className="text-xs">
                      Customizable
                    </Badge>
                  )}
                </div>
              </div>

              <CardContent className="p-4 flex flex-col h-full">
                <div className="flex-grow mb-3">
                  <Link href={`/products/${product.id}`}>
                    <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-2 text-balance mb-2">
                      {product.name}
                    </h3>
                  </Link>

                  <Link
                    href={`/bakers/${product.bakerId}`}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors mb-2 block"
                  >
                    by {product.baker}
                  </Link>

                  <div className="flex items-center gap-1 mb-3">
                    <Star className="h-4 w-4 fill-secondary text-secondary" />
                    <span className="text-sm font-medium">{product.rating}</span>
                    <span className="text-sm text-muted-foreground">({product.reviewCount})</span>
                  </div>
                </div>

                <div className="flex items-center justify-between mb-4">
                  <div className="text-lg font-bold text-foreground">
                    ${product.price.USD}
                  </div>
                  <div className="text-xs text-muted-foreground">{product.preparationTime}</div>
                </div>

                <Button className="w-full touch-target focus-ring" size="sm">
                  <ShoppingCart className="h-4 w-4 mr-2" />
                  Add to Cart
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {showViewAll && (
          <div className="text-center mt-6 sm:hidden">
            <Button variant="outline" className="touch-target focus-ring" asChild>
              <Link href="/trending">View All Trending</Link>
            </Button>
          </div>
        )}
      </div>
    </section>
  )
})

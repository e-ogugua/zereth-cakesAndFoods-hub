import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { formatCatalogPrice, getBaker, getProduct, products } from "@/lib/catalog"
import { Star } from "lucide-react"

type ProductPageProps = {
  params: { id: string }
}

export function generateStaticParams() {
  return products.map((product) => ({ id: product.id }))
}

export function generateMetadata({ params }: ProductPageProps): Metadata {
  const product = getProduct(params.id)
  if (!product) {
    return { title: "Cake not found" }
  }

  return {
    title: product.name,
    description: product.description,
  }
}

export default function ProductPage({ params }: ProductPageProps) {
  const product = getProduct(params.id)
  if (!product) {
    notFound()
  }

  const baker = getBaker(product.bakerId)

  return (
    <article className="container mx-auto container-spacing section-spacing max-w-5xl">
      <p className="mb-6 text-sm text-muted-foreground">
        <Link href="/" className="hover:text-primary">Home</Link>
        <span aria-hidden="true"> / </span>
        <Link href="/trending" className="hover:text-primary">Trending</Link>
        <span aria-hidden="true"> / </span>
        <span>{product.name}</span>
      </p>

      <div className="grid gap-8 lg:grid-cols-2 lg:items-start">
        <div className="relative aspect-square overflow-hidden rounded-xl bg-muted">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
            priority
          />
        </div>

        <div className="min-w-0">
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <Badge variant="secondary">{product.category}</Badge>
            {product.isCustomizable && <Badge variant="outline">Customizable</Badge>}
          </div>

          <h1 className="mb-3 text-3xl font-bold text-foreground sm:text-4xl">{product.name}</h1>
          <p className="mb-4 text-lg text-muted-foreground">{product.description}</p>

          {baker && (
            <p className="mb-4">
              <Link href={`/bakers/${baker.id}`} className="font-medium text-primary hover:underline">
                by {baker.businessName}
              </Link>
              <span className="text-muted-foreground"> · {baker.name}</span>
            </p>
          )}

          <div className="mb-6 flex items-center gap-1 text-sm">
            <Star className="h-4 w-4 fill-secondary text-secondary" />
            <span className="font-medium">{product.rating}</span>
            <span className="text-muted-foreground">({product.reviewCount} reviews in the catalog)</span>
          </div>

          <dl className="mb-6 grid grid-cols-1 gap-3 text-sm sm:grid-cols-3">
            <div className="rounded-lg border bg-background p-3">
              <dt className="text-muted-foreground">USD</dt>
              <dd className="text-lg font-bold">{formatCatalogPrice(product.price.USD, "USD")}</dd>
            </div>
            <div className="rounded-lg border bg-background p-3">
              <dt className="text-muted-foreground">GBP</dt>
              <dd className="text-lg font-bold">{formatCatalogPrice(product.price.GBP, "GBP")}</dd>
            </div>
            <div className="rounded-lg border bg-background p-3">
              <dt className="text-muted-foreground">NGN</dt>
              <dd className="text-lg font-bold">{formatCatalogPrice(product.price.NGN, "NGN")}</dd>
            </div>
          </dl>

          <p className="mb-6 text-sm text-muted-foreground">
            Preparation time listed in the catalog: {product.preparationTime}. Prices are the catalog figures and are confirmed before an order is accepted.
          </p>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Button asChild className="touch-target focus-ring">
              <Link href="/order">Start an order</Link>
            </Button>
            {product.isCustomizable && (
              <Button asChild variant="outline" className="touch-target focus-ring">
                <Link href="/custom-cake">Design a custom cake</Link>
              </Button>
            )}
            <Button asChild variant="outline" className="touch-target focus-ring">
              <Link href="/contact">Ask a question</Link>
            </Button>
          </div>
        </div>
      </div>
    </article>
  )
}

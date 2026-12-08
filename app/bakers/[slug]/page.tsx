import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { bakers, formatCatalogPrice, getBaker, getProductsByBaker } from "@/lib/catalog"
import { Award, Clock, MapPin, Star } from "lucide-react"

type BakerPageProps = {
  params: { slug: string }
}

export function generateStaticParams() {
  return bakers.map((baker) => ({ slug: baker.id }))
}

export function generateMetadata({ params }: BakerPageProps): Metadata {
  const baker = getBaker(params.slug)
  if (!baker) {
    return { title: "Baker not found" }
  }

  return {
    title: baker.businessName,
    description: baker.bio,
  }
}

export default function BakerPage({ params }: BakerPageProps) {
  const baker = getBaker(params.slug)
  if (!baker) {
    notFound()
  }

  const bakerProducts = getProductsByBaker(baker.id)

  return (
    <article>
      <div className="relative h-48 sm:h-64 bg-muted">
        <Image
          src={baker.coverImage}
          alt={`${baker.businessName} cover`}
          fill
          className="object-cover"
          sizes="100vw"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
      </div>

      <div className="container mx-auto container-spacing max-w-5xl pb-16">
        <div className="relative -mt-12 mb-8 flex flex-col gap-4 sm:flex-row sm:items-end">
          <div className="h-24 w-24 overflow-hidden rounded-full border-4 border-background bg-background shadow-md">
            <Image
              src={baker.avatar}
              alt={baker.name}
              width={96}
              height={96}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="min-w-0 flex-1">
            <div className="mb-2 flex flex-wrap items-center gap-2">
              {baker.featured && <Badge>Featured</Badge>}
              {baker.isVerified && (
                <Badge variant="secondary">
                  <Award className="mr-1 h-3 w-3" />
                  Verified
                </Badge>
              )}
            </div>
            <h1 className="text-3xl font-bold text-foreground">{baker.businessName}</h1>
            <p className="text-muted-foreground">by {baker.name}</p>
          </div>
        </div>

        <p className="mb-6 max-w-3xl text-lg text-muted-foreground">{baker.bio}</p>

        <div className="mb-8 flex flex-wrap gap-4 text-sm text-muted-foreground">
          {baker.rating != null && baker.totalReviews != null && (
            <span className="inline-flex items-center gap-1">
              <Star className="h-4 w-4 fill-secondary text-secondary" />
              {baker.rating} ({baker.totalReviews})
            </span>
          )}
          {baker.yearsExperience != null && (
            <span className="inline-flex items-center gap-1">
              <Clock className="h-4 w-4" />
              {baker.yearsExperience} years
            </span>
          )}
          <span className="inline-flex items-center gap-1">
            <MapPin className="h-4 w-4" />
            {baker.deliveryZones.join(", ")}
          </span>
        </div>

        <div className="mb-8 flex flex-wrap gap-2">
          {baker.specialties.map((specialty) => (
            <Badge key={specialty} variant="outline">{specialty}</Badge>
          ))}
        </div>

        <div className="mb-10 flex flex-col gap-3 sm:flex-row">
          <Button asChild className="touch-target focus-ring">
            <Link href="/contact">Contact the bakery</Link>
          </Button>
          <Button asChild variant="outline" className="touch-target focus-ring">
            <Link href="/bakers">All bakers</Link>
          </Button>
        </div>

        <h2 className="mb-4 text-2xl font-bold">Cakes in the catalog</h2>
        {bakerProducts.length === 0 ? (
          <p className="text-muted-foreground">No catalog cakes are listed for this baker yet.</p>
        ) : (
          <ul className="grid gap-4 sm:grid-cols-2">
            {bakerProducts.map((product) => (
              <li key={product.id}>
                <Link
                  href={`/products/${product.id}`}
                  className="flex gap-4 rounded-xl border bg-background p-3 transition-colors hover:border-primary/40"
                >
                  <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-muted">
                    <Image src={product.image} alt="" fill className="object-cover" sizes="80px" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-semibold text-foreground">{product.name}</p>
                    <p className="text-sm text-muted-foreground">{product.category}</p>
                    <p className="text-sm font-medium">{formatCatalogPrice(product.price.USD, "USD")}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  )
}

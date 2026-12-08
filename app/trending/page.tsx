import type { Metadata } from "next"
import { TrendingProducts } from "@/components/trending-products"

export const metadata: Metadata = {
  title: "Trending cakes",
  description: "Cakes and treats currently listed as trending in the Zereth Cakes Hub catalog.",
}

export default function TrendingPage() {
  return <TrendingProducts showViewAll={false} />
}

import { Shield, Clock, Award, Users, Truck, Heart } from "lucide-react"
import { memo } from "react"

const trustStats = [
  {
    icon: Users,
    number: "Custom",
    label: "Cakes to order",
    description: "Designed around your celebration",
  },
  {
    icon: Shield,
    number: "Local",
    label: "Artisan bakers",
    description: "Independent bakers on the catalog",
  },
  {
    icon: Clock,
    number: "Direct",
    label: "Customer support",
    description: "Phone or email during bakery hours",
  },
  {
    icon: Truck,
    number: "Enugu",
    label: "Pickup and delivery",
    description: "Ask what is possible for your address",
  },
  {
    icon: Award,
    number: "By hand",
    label: "Baked to order",
    description: "Each cake is made for the request",
  },
  {
    icon: Heart,
    number: "Care",
    label: "In the details",
    description: "We confirm design and price with you",
  },
]

// Using React.memo to prevent unnecessary re-renders of trust indicators
// This component renders static data and doesn't need frequent updates
export const TrustIndicators = memo(function TrustIndicators() {
  return (
    <section className="section-spacing bg-muted/30">
      <div className="container mx-auto container-spacing">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4">How ordering works</h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
            Browse the catalog, then talk with us about the cake, the date, and delivery before anything is confirmed.
          </p>
        </div>

        {/* Stats Grid - Responsive layout */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6 mb-8 sm:mb-12">
          {trustStats.map((stat, index) => (
            <div key={index} className="text-center group">
              <div className="inline-flex items-center justify-center w-12 h-12 sm:w-16 sm:h-16 bg-primary/10 rounded-full mb-3 sm:mb-4 group-hover:bg-primary/20 transition-colors">
                <stat.icon className="h-6 w-6 sm:h-8 sm:w-8 text-primary" />
              </div>

              <div className="space-y-1">
                <div className="text-lg sm:text-2xl lg:text-3xl font-bold text-foreground">{stat.number}</div>
                <div className="font-semibold text-foreground text-xs sm:text-sm">{stat.label}</div>
                <div className="text-xs text-muted-foreground hidden sm:block">{stat.description}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
})

import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Terms of service",
  description: "How orders, catalog prices, and enquiries work on Zereth Cakes Hub.",
}

export default function TermsOfServicePage() {
  return (
    <article className="container mx-auto container-spacing section-spacing max-w-3xl">
      <h1 className="mb-2 text-3xl font-bold text-foreground">Terms of service</h1>
      <p className="mb-8 text-sm text-muted-foreground">Zereth Cakes Hub · Enugu, Nigeria</p>

      <div className="space-y-6 leading-relaxed text-foreground/90">
        <section>
          <h2 className="mb-2 text-xl font-semibold text-foreground">Using this site</h2>
          <p>
            The site shows cakes, bakers, and ways to enquire about an order. Browsing it does not create an account or a confirmed booking.
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-xl font-semibold text-foreground">Prices and orders</h2>
          <p>
            Prices on product pages are catalog figures in US dollars, British pounds, and Nigerian naira. An order is confirmed only after we agree the design, date, and price with you. Until then, a form submission is a request, not a paid purchase.
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-xl font-semibold text-foreground">Custom cakes</h2>
          <p>
            Custom work depends on the design, size, ingredients, and the date you need it. We will tell you if a request is something we can make. Preparation times shown on a cake are the catalog estimates, not a promise for every date.
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-xl font-semibold text-foreground">Delivery</h2>
          <p>
            Delivery depends on the location and the order. Ask us what is possible for your address rather than assuming a listed area or a same-day slot.
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-xl font-semibold text-foreground">Contact</h2>
          <p>
            Questions about an order or these terms:{" "}
            <a className="text-primary hover:underline" href="mailto:support@zereth-cakes-hub.com">support@zereth-cakes-hub.com</a>
            , +234 806 014 7046, or the{" "}
            <Link href="/contact" className="text-primary hover:underline">contact page</Link>.
            How we handle messages is described in the{" "}
            <Link href="/privacy-policy" className="text-primary hover:underline">privacy policy</Link>.
          </p>
        </section>
      </div>
    </article>
  )
}

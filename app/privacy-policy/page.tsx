import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "How Zereth Cakes Hub handles information you share when you enquire about a cake.",
}

export default function PrivacyPolicyPage() {
  return (
    <article className="container mx-auto container-spacing section-spacing max-w-3xl">
      <h1 className="mb-2 text-3xl font-bold text-foreground">Privacy policy</h1>
      <p className="mb-8 text-sm text-muted-foreground">Zereth Cakes Hub · Enugu, Nigeria</p>

      <div className="space-y-6 leading-relaxed text-foreground/90">
        <section>
          <h2 className="mb-2 text-xl font-semibold text-foreground">Who we are</h2>
          <p>
            Zereth Cakes Hub is a bakery site for custom cakes and related orders. You can reach us at{" "}
            <a className="text-primary hover:underline" href="mailto:support@zereth-cakes-hub.com">support@zereth-cakes-hub.com</a>{" "}
            or +234 806 014 7046.
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-xl font-semibold text-foreground">Information you give us</h2>
          <p>
            If you use a contact or order form, we receive the details you type, such as your name, email, phone number, occasion, date, and message. We use that information to reply and to prepare an order you asked for.
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-xl font-semibold text-foreground">What stays in your browser</h2>
          <p>
            The currency switcher stores your selected currency in local storage on your device so the same choice can be shown on a later visit. That value is not sent to us as an account profile.
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-xl font-semibold text-foreground">What we do not do</h2>
          <p>
            We do not sell personal information. This page does not describe a separate advertising network or a customer account system, because the site does not provide one.
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-xl font-semibold text-foreground">Questions</h2>
          <p>
            Write to us if you want to know what we still have from a message you sent, or if you want us to delete it. The{" "}
            <Link href="/contact" className="text-primary hover:underline">contact page</Link>{" "}
            and the{" "}
            <Link href="/terms-of-service" className="text-primary hover:underline">terms of service</Link>{" "}
            are the other places that explain how the site is meant to be used.
          </p>
        </section>
      </div>
    </article>
  )
}

import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    // These endpoints are MOCK implementations returning simulated payment
    // links/secrets. They must never confirm real payments. Real processing
    // requires server-side verification with the provider's secret key.
    if (process.env.PAYMENTS_LIVE !== 'true') {
      return NextResponse.json(
        { error: 'Online payments are not enabled. Please contact us to complete your order.' },
        { status: 501 }
      )
    }
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { amount: _amount, currency: _currency, customer: _customer } = await request.json()

    // In a real implementation, you would:
    // 1. Initialize Flutterwave with your secret key
    // 2. Create a payment link
    // 3. Return the payment URL

    // Simulated response for demo
    const paymentResult = {
      status: "success",
      message: "Hosted Link",
      data: {
        link: `https://checkout.flutterwave.com/v3/hosted/pay/${Math.random().toString(36).substr(2, 9)}`,
      },
    }

    return NextResponse.json(paymentResult)
  } catch (error) {
    return NextResponse.json({ error: "Payment processing failed" }, { status: 500 })
  }
}

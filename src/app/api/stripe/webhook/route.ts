import { NextResponse } from "next/server";
import Stripe from "stripe";
import prisma from "@/lib/prisma";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
    apiVersion: "2025-02-24.acacia" as any,
});

export async function POST(req: Request) {
    const body = await req.text();
    const signature = req.headers.get("Stripe-Signature") as string;

    let event: Stripe.Event;

    try {
        event = stripe.webhooks.constructEvent(
            body,
            signature,
            process.env.STRIPE_WEBHOOK_SECRET!
        );
    } catch (error: any) {
        return new NextResponse(`Webhook Error: ${error.message}`, { status: 400 });
    }

    const session = event.data.object as Stripe.Checkout.Session;

    if (event.type === "checkout.session.completed") {
        const subscription = await stripe.subscriptions.retrieve(
            session.subscription as string
        );

        if (!session?.metadata?.userId) {
            return new NextResponse("User id is required in metadata", { status: 400 });
        }

        await prisma.subscription.upsert({
            where: {
                userId: session.metadata.userId,
            },
            update: {
                stripeSubscriptionId: subscription.id,
                stripeCustomerId: subscription.customer as string,
                planType: "MONTHLY", // or decode from priceId
                status: subscription.status,
                renewalDate: new Date((subscription as any).current_period_end * 1000),
            },
            create: {
                userId: session.metadata.userId,
                stripeSubscriptionId: subscription.id,
                stripeCustomerId: subscription.customer as string,
                planType: "MONTHLY",
                status: subscription.status,
                renewalDate: new Date((subscription as any).current_period_end * 1000),
            },
        });
    }

    if (event.type === "invoice.payment_succeeded") {
        const subscription = await stripe.subscriptions.retrieve(
            session.subscription as string
        );

        await prisma.subscription.update({
            where: {
                stripeSubscriptionId: subscription.id,
            },
            data: {
                planType: "MONTHLY",
                status: subscription.status,
                renewalDate: new Date((subscription as any).current_period_end * 1000),
            },
        });
    }

    return new NextResponse(null, { status: 200 });
}

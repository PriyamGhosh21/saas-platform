import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import Stripe from "stripe";
import prisma from "@/lib/prisma";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
    apiVersion: "2025-02-24.acacia" as any,
});

export async function POST(req: Request) {
    try {
        const session = await getServerSession(authOptions);
        if (!(session?.user as any)?.id || !session?.user?.email) {
            return new NextResponse("Unauthorized", { status: 401 });
        }

        const { priceId } = await req.json();

        // Check if user already has a stripe customer id
        const dbUser = await prisma.subscription.findFirst({
            where: { userId: (session.user as any).id },
        });

        let customerId = dbUser?.stripeCustomerId;

        if (!customerId) {
            const customer = await stripe.customers.create({
                email: session.user.email,
                name: session.user.name || undefined,
                metadata: {
                    userId: (session.user as any).id,
                },
            });
            customerId = customer.id;
        }

        const stripeSession = await stripe.checkout.sessions.create({
            success_url: `${process.env.NEXTAUTH_URL}/dashboard/subscription?success=true`,
            cancel_url: `${process.env.NEXTAUTH_URL}/#pricing`,
            customer: customerId,
            mode: "subscription",
            line_items: [
                {
                    price: priceId,
                    quantity: 1,
                },
            ],
            metadata: {
                userId: (session.user as any).id,
            },
        });

        return NextResponse.json({ url: stripeSession.url });
    } catch (error) {
        console.error("[STRIPE_ERROR]", error);
        return new NextResponse("Internal Error", { status: 500 });
    }
}

import { NextRequest, NextResponse } from "next/server";
import { headers } from "next/headers";
import { stripe, verifyWebhookSignature } from "@/lib/stripe";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
  const body = await req.text();
  const signature = (await headers()).get("stripe-signature");

  let event;

  try {
    event = verifyWebhookSignature(body, signature);
  } catch (error) {
    console.error("Webhook signature verification failed:", error);
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  const session = event.data.object as any;

  switch (event.type) {
    case "checkout.session.completed": {
      const customerId = session.customer as string;
      const subscriptionId = session.subscription as string;

      // Fetch the subscription to get plan details
      const subscription = await stripe.subscriptions.retrieve(subscriptionId);
      const plan = subscription.items.data[0]?.plan?.product as string;

      // Update or create subscription in database
      await prisma.subscription.upsert({
        where: { userId: session.metadata.userId },
        update: {
          stripeCustomerId: customerId,
          stripeSubscriptionId: subscriptionId,
          plan,
          status: subscription.status,
          currentPeriodEnd: new Date(subscription.current_period_end * 1000),
        },
        create: {
          userId: session.metadata.userId,
          stripeCustomerId: customerId,
          stripeSubscriptionId: subscriptionId,
          plan,
          status: subscription.status,
          currentPeriodEnd: new Date(subscription.current_period_end * 1000),
        },
      });

      break;
    }

    case "customer.subscription.updated": {
      const subscription = await stripe.subscriptions.retrieve(session.id);
      const plan = subscription.items.data[0]?.plan?.product as string;

      await prisma.subscription.update({
        where: { stripeSubscriptionId: session.id },
        data: {
          plan,
          status: subscription.status,
          currentPeriodEnd: new Date(subscription.current_period_end * 1000),
        },
      });

      break;
    }

    case "customer.subscription.deleted": {
      await prisma.subscription.delete({
        where: { stripeSubscriptionId: session.id },
      });

      break;
    }

    default:
      console.log(`Unhandled event type: ${event.type}`);
  }

  return NextResponse.json({ received: true });
}

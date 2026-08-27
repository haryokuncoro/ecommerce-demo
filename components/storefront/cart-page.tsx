"use client";

import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import { removeFromCart, updateQuantity, useCart } from "./cart-store";

const formatPrice = (value: number) =>
    new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
    }).format(value);

export function CartPage() {
    const cartItems = useCart();

    const subtotal = cartItems.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    return (
        <main className="min-h-screen bg-background px-4 py-8 text-foreground sm:px-6 lg:px-8">
            <div className="mx-auto max-w-5xl">
                <div className="mb-8 flex items-center justify-between gap-4">
                    <div>
                        <p className="text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground">
                            Your cart
                        </p>
                        <h1 className="mt-2 text-3xl font-semibold tracking-tight">Shopping cart</h1>
                    </div>

                    <Button variant="outline" asChild>
                        <Link href="/">Continue shopping</Link>
                    </Button>
                </div>

                {cartItems.length === 0 ? (
                    <Card className="border-dashed">
                        <CardContent className="flex min-h-64 flex-col items-center justify-center gap-4 p-10 text-center">
                            <p className="text-xl font-medium">Your cart is empty</p>
                            <p className="text-sm text-muted-foreground">
                                Add a few products to get started.
                            </p>
                            <Button asChild>
                                <Link href="/">Browse products</Link>
                            </Button>
                        </CardContent>
                    </Card>
                ) : (
                    <div className="grid gap-6 lg:grid-cols-[1.6fr_0.8fr]">
                        <div className="space-y-4">
                            {cartItems.map((item) => (
                                <Card key={item.id} className="overflow-hidden">
                                    <CardContent className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center">
                                        <div className="relative h-24 w-full overflow-hidden rounded-lg sm:w-28">
                                            <Image
                                                src={item.image}
                                                alt={item.name}
                                                fill
                                                className="object-cover"
                                                sizes="(max-width: 640px) 100vw, 112px"
                                            />
                                        </div>

                                        <div className="flex-1">
                                            <p className="text-lg font-medium">{item.name}</p>
                                            <p className="mt-1 text-sm text-muted-foreground">
                                                {formatPrice(item.price)} each
                                            </p>
                                        </div>

                                        <div className="flex items-center gap-3">
                                            <div className="flex items-center rounded-full border border-border bg-muted">
                                                <button
                                                    type="button"
                                                    onClick={() => updateQuantity(item.id, -1)}
                                                    className="h-9 w-9 text-lg"
                                                    aria-label={`Decrease quantity for ${item.name}`}
                                                >
                                                    −
                                                </button>
                                                <span className="min-w-8 text-center text-sm font-medium">
                                                    {item.quantity}
                                                </span>
                                                <button
                                                    type="button"
                                                    onClick={() => updateQuantity(item.id, 1)}
                                                    className="h-9 w-9 text-lg"
                                                    aria-label={`Increase quantity for ${item.name}`}
                                                >
                                                    +
                                                </button>
                                            </div>

                                            <Button
                                                variant="ghost"
                                                size="sm"
                                                onClick={() => removeFromCart(item.id)}
                                            >
                                                Remove
                                            </Button>
                                        </div>

                                        <div className="min-w-24 text-right font-semibold">
                                            {formatPrice(item.price * item.quantity)}
                                        </div>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>

                        <Card>
                            <CardHeader>
                                <CardTitle>Order summary</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="flex items-center justify-between text-sm text-muted-foreground">
                                    <span>Subtotal</span>
                                    <span>{formatPrice(subtotal)}</span>
                                </div>
                                <div className="flex items-center justify-between text-sm text-muted-foreground">
                                    <span>Shipping</span>
                                    <span>Free</span>
                                </div>
                                <div className="flex items-center justify-between border-t border-border pt-4 text-base font-semibold">
                                    <span>Total</span>
                                    <span>{formatPrice(subtotal)}</span>
                                </div>

                                <Button className="w-full" asChild>
                                    <Link href="/checkout">Proceed to checkout</Link>
                                </Button>
                            </CardContent>
                        </Card>
                    </div>
                )}
            </div>
        </main>
    );
}

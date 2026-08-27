"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

import { useCart } from "./cart-store";

const STORAGE_KEY = "northstar-orders";

type OrderItem = {
    id: number;
    name: string;
    price: number;
    image: string;
    quantity: number;
};

type Order = {
    id: number;
    createdAt: string;
    address: string;
    shippingMethod: string;
    paymentMethod: string;
    items: OrderItem[];
    total: number;
};

const formatPrice = (value: number) =>
    new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
    }).format(value);

function readOrders(): Order[] {
    if (typeof window === "undefined") {
        return [];
    }

    try {
        const rawValue = window.localStorage.getItem(STORAGE_KEY);
        return rawValue ? (JSON.parse(rawValue) as Order[]) : [];
    } catch {
        return [];
    }
}

function writeOrders(orders: Order[]) {
    if (typeof window === "undefined") {
        return;
    }

    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
}

export function CheckoutPage() {
    const cartItems = useCart();
    const router = useRouter();
    const [address, setAddress] = useState("");
    const [shippingMethod, setShippingMethod] = useState("Standard Shipping");
    const [paymentMethod, setPaymentMethod] = useState("Credit Card");

    const subtotal = useMemo(
        () => cartItems.reduce((total, item) => total + item.price * item.quantity, 0),
        [cartItems],
    );

    const shippingFee = cartItems.length === 0 ? 0 : 12;
    const total = subtotal + shippingFee;

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        if (cartItems.length === 0 || !address.trim()) {
            return;
        }

        const order: Order = {
            id: Date.now(),
            createdAt: new Date().toISOString(),
            address,
            shippingMethod,
            paymentMethod,
            items: cartItems,
            total,
        };

        const orders = readOrders();
        writeOrders([...orders, order]);

        if (typeof window !== "undefined") {
            window.localStorage.setItem("northstar-cart", JSON.stringify([]));
            window.dispatchEvent(new Event("northstar-cart-change"));
        }

        router.push(`/transaction?id=${order.id}`);
    };

    return (
        <main className="min-h-screen bg-background px-4 py-8 text-foreground sm:px-6 lg:px-8">
            <div className="mx-auto max-w-5xl">
                <div className="mb-8 flex items-center justify-between gap-4">
                    <div>
                        <p className="text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground">
                            Checkout
                        </p>
                        <h1 className="mt-2 text-3xl font-semibold tracking-tight">Place your order</h1>
                    </div>

                    <Button variant="outline" asChild>
                        <Link href="/cart">Back to cart</Link>
                    </Button>
                </div>

                {cartItems.length === 0 ? (
                    <Card className="border-dashed">
                        <CardContent className="flex min-h-64 flex-col items-center justify-center gap-4 p-10 text-center">
                            <p className="text-xl font-medium">Your cart is empty</p>
                            <p className="text-sm text-muted-foreground">
                                Add products before checking out.
                            </p>
                            <Button asChild>
                                <Link href="/">Browse products</Link>
                            </Button>
                        </CardContent>
                    </Card>
                ) : (
                    <form onSubmit={handleSubmit} className="grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
                        <Card>
                            <CardHeader>
                                <CardTitle>Shipping details</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-5">
                                <div className="space-y-2">
                                    <label htmlFor="address" className="text-sm font-medium text-muted-foreground">
                                        Shipping address
                                    </label>
                                    <Input
                                        id="address"
                                        value={address}
                                        onChange={(event) => setAddress(event.target.value)}
                                        placeholder="123 Main Street, Jakarta"
                                        required
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label htmlFor="shipping" className="text-sm font-medium text-muted-foreground">
                                        Shipping method
                                    </label>
                                    <select
                                        id="shipping"
                                        value={shippingMethod}
                                        onChange={(event) => setShippingMethod(event.target.value)}
                                        className="h-10 w-full rounded-full border border-input bg-background px-3 text-sm text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
                                    >
                                        <option>Standard Shipping</option>
                                        <option>Express Shipping</option>
                                        <option>Same Day Delivery</option>
                                    </select>
                                </div>

                                <div className="space-y-2">
                                    <label htmlFor="payment" className="text-sm font-medium text-muted-foreground">
                                        Payment method
                                    </label>
                                    <select
                                        id="payment"
                                        value={paymentMethod}
                                        onChange={(event) => setPaymentMethod(event.target.value)}
                                        className="h-10 w-full rounded-full border border-input bg-background px-3 text-sm text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
                                    >
                                        <option>Credit Card</option>
                                        <option>Bank Transfer</option>
                                        <option>E-Wallet</option>
                                    </select>
                                </div>
                            </CardContent>
                        </Card>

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
                                    <span>{formatPrice(shippingFee)}</span>
                                </div>
                                <div className="flex items-center justify-between border-t border-border pt-4 text-base font-semibold">
                                    <span>Total</span>
                                    <span>{formatPrice(total)}</span>
                                </div>

                                <Button type="submit" className="w-full">
                                    Buy now
                                </Button>
                            </CardContent>
                        </Card>
                    </form>
                )}
            </div>
        </main>
    );
}

"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useMemo } from "react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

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

function readOrder(orderId: string): Order | null {
    if (typeof window === "undefined") {
        return null;
    }

    try {
        const rawValue = window.localStorage.getItem(STORAGE_KEY);
        if (!rawValue) {
            return null;
        }

        const orders = JSON.parse(rawValue) as Order[];
        return orders.find((order) => String(order.id) === orderId) ?? null;
    } catch {
        return null;
    }
}

export function TransactionPage() {
    const searchParams = useSearchParams();
    const orderId = searchParams.get("id") ?? "";

    const order = useMemo(() => readOrder(orderId), [orderId]);

    if (!order) {
        return (
            <main className="min-h-screen bg-background px-4 py-8 text-foreground sm:px-6 lg:px-8">
                <div className="mx-auto max-w-3xl">
                    <Card className="border-dashed">
                        <CardContent className="flex min-h-64 flex-col items-center justify-center gap-4 p-10 text-center">
                            <p className="text-xl font-medium">Transaction not found</p>
                            <p className="text-sm text-muted-foreground">
                                The order could not be loaded from this session.
                            </p>
                            <Button asChild>
                                <Link href="/">Go back home</Link>
                            </Button>
                        </CardContent>
                    </Card>
                </div>
            </main>
        );
    }

    return (
        <main className="min-h-screen bg-background px-4 py-8 text-foreground sm:px-6 lg:px-8">
            <div className="mx-auto max-w-4xl space-y-6">
                <div className="flex items-center justify-between gap-4">
                    <div>
                        <p className="text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground">
                            Purchase complete
                        </p>
                        <h1 className="mt-2 text-3xl font-semibold tracking-tight">
                            Order #{order.id}
                        </h1>
                    </div>

                    <Button asChild>
                        <Link href="/">Continue shopping</Link>
                    </Button>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Order details</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-5">
                        <div className="grid gap-4 sm:grid-cols-2">
                            <div>
                                <p className="text-sm text-muted-foreground">Address</p>
                                <p className="mt-1 font-medium">{order.address}</p>
                            </div>
                            <div>
                                <p className="text-sm text-muted-foreground">Order date</p>
                                <p className="mt-1 font-medium">
                                    {new Date(order.createdAt).toLocaleString()}
                                </p>
                            </div>
                            <div>
                                <p className="text-sm text-muted-foreground">Shipping</p>
                                <p className="mt-1 font-medium">{order.shippingMethod}</p>
                            </div>
                            <div>
                                <p className="text-sm text-muted-foreground">Payment</p>
                                <p className="mt-1 font-medium">{order.paymentMethod}</p>
                            </div>
                        </div>

                        <div className="space-y-3 border-t border-border pt-4">
                            {order.items.map((item) => (
                                <div key={item.id} className="flex items-center justify-between gap-4 text-sm">
                                    <span>
                                        {item.name} × {item.quantity}
                                    </span>
                                    <span>{formatPrice(item.price * item.quantity)}</span>
                                </div>
                            ))}
                        </div>

                        <div className="flex items-center justify-between border-t border-border pt-4 text-base font-semibold">
                            <span>Total</span>
                            <span>{formatPrice(order.total)}</span>
                        </div>
                    </CardContent>
                </Card>

                <Button asChild className="w-full sm:w-auto">
                    <Link href="/history">View transaction history</Link>
                </Button>
            </div>
        </main>
    );
}

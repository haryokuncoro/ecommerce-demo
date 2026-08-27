"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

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

export function TransactionHistoryPage() {
    const [orders, setOrders] = useState<Order[]>([]);

    useEffect(() => {
        if (typeof window === "undefined") {
            return;
        }

        try {
            const rawValue = window.localStorage.getItem(STORAGE_KEY);
            setOrders(rawValue ? (JSON.parse(rawValue) as Order[]) : []);
        } catch {
            setOrders([]);
        }
    }, []);

    return (
        <main className="min-h-screen bg-background px-4 py-8 text-foreground sm:px-6 lg:px-8">
            <div className="mx-auto max-w-5xl">
                <div className="mb-8 flex items-center justify-between gap-4">
                    <div>
                        <p className="text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground">
                            Orders
                        </p>
                        <h1 className="mt-2 text-3xl font-semibold tracking-tight">Transaction history</h1>
                    </div>

                    <Button variant="outline" asChild>
                        <Link href="/">Back to storefront</Link>
                    </Button>
                </div>

                {orders.length === 0 ? (
                    <Card className="border-dashed">
                        <CardContent className="flex min-h-64 flex-col items-center justify-center gap-4 p-10 text-center">
                            <p className="text-xl font-medium">No orders yet</p>
                            <p className="text-sm text-muted-foreground">
                                Your recent purchases will appear here.
                            </p>
                            <Button asChild>
                                <Link href="/">Start shopping</Link>
                            </Button>
                        </CardContent>
                    </Card>
                ) : (
                    <div className="space-y-4">
                        {orders.map((order) => (
                            <Card key={order.id}>
                                <CardHeader className="flex flex-row items-center justify-between gap-4">
                                    <div>
                                        <CardTitle>Order #{order.id}</CardTitle>
                                        <p className="mt-1 text-sm text-muted-foreground">
                                            {new Date(order.createdAt).toLocaleString()}
                                        </p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-sm text-muted-foreground">Total</p>
                                        <p className="font-semibold">{formatPrice(order.total)}</p>
                                    </div>
                                </CardHeader>
                                <CardContent className="space-y-3">
                                    <div className="flex flex-wrap gap-3 text-sm text-muted-foreground">
                                        <span>{order.address}</span>
                                        <span>•</span>
                                        <span>{order.shippingMethod}</span>
                                        <span>•</span>
                                        <span>{order.paymentMethod}</span>
                                    </div>

                                    <div className="space-y-2">
                                        {order.items.map((item) => (
                                            <div key={`${order.id}-${item.id}`} className="flex items-center justify-between gap-4 text-sm">
                                                <span>
                                                    {item.name} × {item.quantity}
                                                </span>
                                                <span>{formatPrice(item.price * item.quantity)}</span>
                                            </div>
                                        ))}
                                    </div>

                                    <Button variant="secondary" asChild>
                                        <Link href={`/transaction?id=${order.id}`}>View details</Link>
                                    </Button>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                )}
            </div>
        </main>
    );
}

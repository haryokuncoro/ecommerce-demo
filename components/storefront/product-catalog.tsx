"use client";

import Image from "next/image";
import { useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";

import { SiteHeader } from "./site-header";

type Product = {
    id: number;
    name: string;
    category: string;
    price: number;
    rating: number;
    description: string;
    image: string;
};

const products: Product[] = [
    {
        id: 1,
        name: "Aero Headphones",
        category: "Audio",
        price: 149,
        rating: 4.8,
        description: "Wireless noise-canceling headphones for daily listening.",
        image:
            "https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=900&q=80",
    },
    {
        id: 2,
        name: "Luma Smartwatch",
        category: "Wearables",
        price: 199,
        rating: 4.7,
        description: "Track fitness, messages, and workouts from your wrist.",
        image:
            "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80",
    },
    {
        id: 3,
        name: "Terra Lamp",
        category: "Home",
        price: 89,
        rating: 4.6,
        description: "Minimal desk lamp with a warm, ambient glow.",
        image:
            "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80",
    },
    {
        id: 4,
        name: "Summit Backpack",
        category: "Travel",
        price: 129,
        rating: 4.9,
        description: "A durable, everyday carry backpack for work and travel.",
        image:
            "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=900&q=80",
    },
    {
        id: 5,
        name: "Peak Bottle",
        category: "Lifestyle",
        price: 34,
        rating: 4.5,
        description: "Insulated stainless steel bottle that keeps drinks cold.",
        image:
            "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=900&q=80",
    },
    {
        id: 6,
        name: "Orbit Speaker",
        category: "Audio",
        price: 99,
        rating: 4.7,
        description: "Portable speaker with rich sound and a compact design.",
        image:
            "https://images.unsplash.com/photo-1518444065439-e933c06ce9cd?auto=format&fit=crop&w=900&q=80",
    },
];

const formatPrice = (value: number) =>
    new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
    }).format(value);

export function ProductCatalog() {
    const [query, setQuery] = useState("");

    const filteredProducts = useMemo(() => {
        const normalizedQuery = query.trim().toLowerCase();

        if (!normalizedQuery) {
            return products;
        }

        return products.filter(
            (product) =>
                product.name.toLowerCase().includes(normalizedQuery) ||
                product.category.toLowerCase().includes(normalizedQuery)
        );
    }, [query]);

    return (
        <main className="min-h-screen bg-background text-foreground">
            <SiteHeader />

            <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
                <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                    <div>
                        <p className="text-sm font-medium text-primary/80">New arrivals</p>
                        <h2 className="mt-2 text-3xl font-semibold tracking-tight">
                            Everyday essentials for modern life
                        </h2>
                    </div>

                    <div className="w-full max-w-sm">
                        <label
                            htmlFor="product-search"
                            className="mb-2 block text-sm font-medium text-muted-foreground"
                        >
                            Search products
                        </label>
                        <Input
                            id="product-search"
                            value={query}
                            onChange={(event) => setQuery(event.target.value)}
                            placeholder="Search by name or category"
                            aria-label="Search products"
                        />
                    </div>
                </div>

                <div className="mb-6 flex items-center justify-between">
                    <p className="text-sm text-muted-foreground">
                        Showing {filteredProducts.length} product
                        {filteredProducts.length === 1 ? "" : "s"}
                    </p>
                </div>

                {filteredProducts.length === 0 ? (
                    <Card className="border-dashed">
                        <CardContent className="flex min-h-52 items-center justify-center p-10 text-center">
                            <div>
                                <p className="text-lg font-medium">No products found</p>
                                <p className="mt-2 text-sm text-muted-foreground">
                                    Try searching for a different item or category.
                                </p>
                            </div>
                        </CardContent>
                    </Card>
                ) : (
                    <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                        {filteredProducts.map((product) => (
                            <Card
                                key={product.id}
                                className="overflow-hidden border-border/80 bg-card"
                            >
                                <div className="relative h-56 w-full overflow-hidden">
                                    <Image
                                        src={product.image}
                                        alt={product.name}
                                        fill
                                        className="object-cover"
                                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                    />
                                </div>
                                <CardHeader className="space-y-2">
                                    <div className="flex items-center justify-between gap-3">
                                        <span className="rounded-full bg-muted px-2.5 py-1 text-xs font-medium text-muted-foreground">
                                            {product.category}
                                        </span>
                                        <span className="text-sm font-medium text-amber-500">
                                            ★ {product.rating}
                                        </span>
                                    </div>
                                    <CardTitle>{product.name}</CardTitle>
                                    <CardDescription>{product.description}</CardDescription>
                                </CardHeader>
                                <CardContent className="pb-0">
                                    <p className="text-2xl font-semibold tracking-tight">
                                        {formatPrice(product.price)}
                                    </p>
                                </CardContent>
                                <CardFooter className="pt-5">
                                    <Button className="w-full">Add to cart</Button>
                                </CardFooter>
                            </Card>
                        ))}
                    </div>
                )}
            </section>
        </main>
    );
}

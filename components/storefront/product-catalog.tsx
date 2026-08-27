"use client";

import Image from "next/image";
import { useMemo, useState } from "react";

import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

import { ProductCard, type Product } from "./product-card";
import { SiteHeader } from "./site-header";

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

export function ProductCatalog() {
    const [query, setQuery] = useState("");
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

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

                {selectedProduct ? (
                    <Card className="border-border/80 bg-card">
                        <CardContent className="grid gap-6 p-6 md:grid-cols-2 md:p-8">
                            <div className="relative min-h-72 overflow-hidden rounded-xl">
                                <Image
                                    src={selectedProduct.image}
                                    alt={selectedProduct.name}
                                    fill
                                    className="object-cover"
                                    sizes="(max-width: 768px) 100vw, 50vw"
                                />
                            </div>

                            <div className="flex flex-col justify-center">
                                <p className="text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground">
                                    {selectedProduct.category}
                                </p>
                                <h3 className="mt-3 text-3xl font-semibold tracking-tight">
                                    {selectedProduct.name}
                                </h3>
                                <p className="mt-4 text-lg font-medium text-primary">
                                    ${selectedProduct.price}
                                </p>
                                <p className="mt-4 text-base text-muted-foreground">
                                    {selectedProduct.description}
                                </p>
                                <div className="mt-6 flex gap-3">
                                    <button
                                        type="button"
                                        onClick={() => setSelectedProduct(null)}
                                        className="flex-1 rounded-full border border-border bg-background px-4 py-2 text-sm font-medium text-foreground"
                                    >
                                        Continue shopping
                                    </button>
                                    <button
                                        type="button"
                                        className="flex-1 rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground"
                                    >
                                        Add to cart
                                    </button>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                ) : filteredProducts.length === 0 ? (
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
                            <ProductCard
                                key={product.id}
                                product={product}
                                onViewDetails={setSelectedProduct}
                            />
                        ))}
                    </div>
                )}
            </section>
        </main>
    );
}

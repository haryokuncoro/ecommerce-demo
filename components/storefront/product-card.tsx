"use client";

import Image from "next/image";

import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";

import { addToCart } from "./cart-store";

export type Product = {
    id: number;
    name: string;
    category: string;
    price: number;
    rating: number;
    description: string;
    image: string;
};

const formatPrice = (value: number) =>
    new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
    }).format(value);

export function ProductCard({
    product,
    onViewDetails,
}: {
    product: Product;
    onViewDetails: (product: Product) => void;
}) {
    return (
        <Card className="overflow-hidden border-border/80 bg-card">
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

            <CardFooter className="flex gap-2 pt-5">
                <Button variant="outline" className="flex-1" onClick={() => onViewDetails(product)}>
                    View details
                </Button>
                <Button className="flex-1" onClick={() => addToCart(product)}>
                    Add to cart
                </Button>
            </CardFooter>
        </Card>
    );
}

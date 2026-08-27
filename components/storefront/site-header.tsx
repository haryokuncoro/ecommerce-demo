"use client";

import { Button } from "@/components/ui/button";

import { getCartCount, useCart } from "./cart-store";

export function SiteHeader() {
    const cartItems = useCart();
    const cartCount = cartItems.reduce((count, item) => count + item.quantity, 0);

    return (
        <header className="border-b border-border bg-background/90 backdrop-blur-sm">
            <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
                <div>
                    <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
                        Storefront
                    </p>
                    <h1 className="text-2xl font-semibold tracking-tight">Northstar</h1>
                </div>

                <div className="flex items-center gap-3">
                    <Button variant="outline" size="sm">
                        Browse
                    </Button>
                    <Button variant="secondary" size="sm">
                        Cart ({cartCount})
                    </Button>
                </div>
            </div>
        </header>
    );
}

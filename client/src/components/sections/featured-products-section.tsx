"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { ProductCard } from "@/components/product-card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { API_ENDPOINTS } from "@/lib/api";

interface Product {
  _id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  thumbnail: string;
  rating: number;
  numReviews: number;
  category: string;
  isNewArrival?: boolean;
  isOnSale?: boolean;
  isFeatured?: boolean;
  discountPercentage?: number;
}

export function FeaturedProductsSection() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch(
          `${API_ENDPOINTS.products.base}?featured=true&limit=4`,
        );
        const data = await response.json();

        if (data.success) {
          setProducts(data.data || []);
        } else {
          setError("Failed to load products");
        }
      } catch (err) {
        console.error("Error fetching products:", err);
        setError("Failed to load products");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) {
    return (
      <section className="py-16 lg:py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
          </div>
        </div>
      </section>
    );
  }

  if (error || products.length === 0) {
    return null; // Don't show section if no products
  }

  return (
    <section className="py-16 lg:py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Badge variant="secondary" className="bg-primary/10 text-primary">
                <Sparkles className="w-3 h-3 mr-1" />
                Featured
              </Badge>
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground">
              Featured Products
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl">
              Discover our handpicked selection of premium products loved by
              thousands of customers
            </p>
          </div>

          <Link href="/explore">
            <Button variant="outline" className="group">
              View All Products
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard
              key={product._id}
              id={product._id}
              title={product.name}
              description={product.description}
              price={product.price}
              originalPrice={product.originalPrice}
              image={product.thumbnail || "/placeholder.jpg"}
              rating={product.rating}
              reviews={product.numReviews}
              category={product.category}
              badge={
                product.isOnSale && product.discountPercentage
                  ? `Save ${product.discountPercentage}%`
                  : undefined
              }
              isNew={product.isNewArrival}
              isOnSale={product.isOnSale}
            />
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 text-center">
          <p className="text-muted-foreground mb-4">
            Explore our full collection of {products.length}+ products
          </p>
          <Link href="/explore">
            <Button size="lg" className="group">
              Explore All Products
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}

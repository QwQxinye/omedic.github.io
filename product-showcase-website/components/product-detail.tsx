"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, Check, ShoppingBag } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import type { Product } from "@/lib/products"
import { products } from "@/lib/products"
import { ProductCard } from "@/components/product-card"

export function ProductDetail({ product }: { product: Product }) {
  const relatedProducts = products.filter((p) => p.id !== product.id).slice(0, 3)

  return (
    <div className="bg-background">
      {/* Breadcrumb */}
      <div className="mx-auto max-w-6xl px-6 pt-8">
        <Link
          href="/#products"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          返回全部产品
        </Link>
      </div>

      {/* Product Hero */}
      <section className="mx-auto max-w-6xl px-6 py-12">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Image */}
          <div className="relative aspect-square overflow-hidden rounded-3xl bg-secondary">
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover"
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute left-4 top-4 flex gap-2">
              {product.highlights.map((h) => (
                <Badge
                  key={h}
                  className="bg-accent/90 text-accent-foreground backdrop-blur-sm border-none"
                >
                  {h}
                </Badge>
              ))}
            </div>
          </div>

          {/* Info */}
          <div className="flex flex-col justify-center">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-accent">
              {product.category}
            </p>
            <h1 className="mt-2 font-serif text-4xl font-semibold text-foreground md:text-5xl">
              {product.name}
            </h1>
            <p className="mt-1 text-lg text-muted-foreground">{product.subtitle}</p>

            <div className="mt-6 flex items-baseline gap-3">
              <span className="text-3xl font-bold text-accent">
                {'¥'}{product.price.toLocaleString()}
              </span>
              {product.originalPrice && (
                <span className="text-lg text-muted-foreground line-through">
                  {'¥'}{product.originalPrice.toLocaleString()}
                </span>
              )}
            </div>

            <Separator className="my-6" />

            <p className="text-base leading-relaxed text-muted-foreground">
              {product.description}
            </p>

            <div className="mt-8">
              <h3 className="text-sm font-semibold text-foreground">核心亮点</h3>
              <ul className="mt-3 flex flex-col gap-3">
                {product.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent">
                      <Check className="h-3 w-3" />
                    </span>
                    <span className="text-sm text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-10 flex gap-4">
              <Button
                size="lg"
                className="flex-1 bg-accent text-accent-foreground hover:bg-accent/90"
              >
                <ShoppingBag className="mr-2 h-4 w-4" />
                立即咨询购买
              </Button>
              <Button variant="outline" size="lg" className="flex-1">
                加入对比清单
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Specs */}
      <section className="bg-card py-16">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-center font-serif text-2xl font-semibold text-card-foreground md:text-3xl">
            产品规格
          </h2>
          <div className="mx-auto mt-10 max-w-2xl">
            <div className="overflow-hidden rounded-2xl border border-border">
              {product.specs.map((spec, index) => (
                <div
                  key={spec.label}
                  className={`flex items-center justify-between px-6 py-4 ${
                    index % 2 === 0 ? "bg-card" : "bg-secondary/50"
                  }`}
                >
                  <span className="text-sm font-medium text-muted-foreground">
                    {spec.label}
                  </span>
                  <span className="text-sm font-semibold text-card-foreground">
                    {spec.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      <section className="py-20">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-center font-serif text-2xl font-semibold text-foreground md:text-3xl">
            更多推荐
          </h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

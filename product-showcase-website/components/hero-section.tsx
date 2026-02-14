import Image from "next/image"
import Link from "next/link"
import { ArrowDown } from "lucide-react"
import { Button } from "@/components/ui/button"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-foreground text-primary-foreground">
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero.jpg"
          alt="红光理疗产品展示"
          fill
          className="object-cover opacity-40"
          priority
        />
      </div>
      <div className="relative z-10 mx-auto flex min-h-[85vh] max-w-6xl flex-col items-center justify-center px-6 text-center">
        <p className="mb-6 text-xs font-medium uppercase tracking-[0.3em] text-primary-foreground/70">
          专业红光理疗品牌
        </p>
        <h1 className="max-w-3xl text-balance font-serif text-5xl font-semibold leading-tight tracking-tight md:text-7xl">
          以光为媒
          <br />
          焕活生命力
        </h1>
        <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-primary-foreground/80 md:text-lg">
          澳迈迪科技致力于红光理疗技术的研发与创新，为您提供安全、高效、便捷的健康解决方案。
        </p>
        <div className="mt-10 flex gap-4">
          <Button
            asChild
            size="lg"
            className="bg-accent text-accent-foreground hover:bg-accent/90"
          >
            <Link href="/#products">探索产品</Link>
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
          >
            <Link href="/#about">了解更多</Link>
          </Button>
        </div>
        <div className="mt-20 animate-bounce">
          <ArrowDown className="h-5 w-5 text-primary-foreground/50" />
        </div>
      </div>
    </section>
  )
}

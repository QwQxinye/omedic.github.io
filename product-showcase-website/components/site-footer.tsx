import Link from "next/link"
import { Separator } from "@/components/ui/separator"

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-accent">
                <span className="text-sm font-bold text-accent-foreground">澳</span>
              </div>
              <span className="text-lg font-semibold text-foreground">澳迈迪科技</span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              以科学为基础，以品质为承诺，为您打造专业级红光理疗体验。
            </p>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold text-foreground">产品系列</h4>
            <ul className="flex flex-col gap-3">
              <li>
                <Link href="/products/OMH02" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                  手持红光 便携理疗仪
                </Link>
              </li>
              <li>
                <Link href="/products/OMH05" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                  手持红光理疗仪 便携系列
                </Link>
              </li>
              <li>
                <Link href="/products/OMP07" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                  60p面板灯 居家系列
                </Link>
              </li>
              <li>
                <Link href="/products/OMP10" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                  156p面板灯 居家系列
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold text-foreground">关于</h4>
            <ul className="flex flex-col gap-3">
              <li>
                <span className="text-sm text-muted-foreground">品牌故事</span>
              </li>
              <li>
                <span className="text-sm text-muted-foreground">科技研发</span>
              </li>
              <li>
                <span className="text-sm text-muted-foreground">媒体报道</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold text-foreground">客户服务</h4>
            <ul className="flex flex-col gap-3">
              <li>
                <span className="text-sm text-muted-foreground">使用指南</span>
              </li>
              <li>
                <span className="text-sm text-muted-foreground">售后保障</span>
              </li>
              <li>
                <span className="text-sm text-muted-foreground">常见问题</span>
              </li>
            </ul>
          </div>
        </div>

        <Separator className="my-10" />

        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <p className="text-xs text-muted-foreground">
            {'© 2026 澳迈迪科技 版权所有'}
          </p>
          <div className="flex gap-6">
            <span className="text-xs text-muted-foreground">隐私政策</span>
            <span className="text-xs text-muted-foreground">使用条款</span>
            <span className="text-xs text-muted-foreground">营业执照</span>
          </div>
        </div>
      </div>
    </footer>
  )
}

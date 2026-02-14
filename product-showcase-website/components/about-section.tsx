import { Shield, Zap, Award, HeartPulse } from "lucide-react"

const features = [
  {
    icon: Zap,
    title: "双波长技术",
    description: "650nm 可见红光与 808nm 近红外光双重输出，深度穿透，精准作用。",
  },
  {
    icon: Shield,
    title: "安全认证",
    description: "通过多项国际安全认证，严格质检流程，使用安心无忧。",
  },
  {
    icon: Award,
    title: "匠心品质",
    description: "医疗级 LED 光珠，超长使用寿命，品质经得起时间考验。",
  },
  {
    icon: HeartPulse,
    title: "科学护理",
    description: "基于光生物调节原理，促进细胞修复，加速组织再生。",
  },
]

export function AboutSection() {
  return (
    <section id="about" className="bg-card py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-accent">
            为什么选择澳迈迪
          </p>
          <h2 className="mt-3 text-balance font-serif text-3xl font-semibold text-card-foreground md:text-4xl">
            科技驱动，品质为先
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground">
            我们将前沿的光生物调节技术与精湛的工业设计相结合，打造真正专业、高效、易用的红光理疗产品。
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-2xl border border-border bg-background p-8 transition-all duration-300 hover:shadow-md"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent">
                <feature.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-base font-semibold text-foreground">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export interface Product {
  id: string
  name: string
  subtitle: string
  price: number
  originalPrice?: number
  image: string
  category: string
  description: string
  features: string[]
  specs: { label: string; value: string }[]
  highlights: string[]
}

export const products: Product[] = [
  {
    id: "OMH02",
    name: "手持红光",
    subtitle: "便携式红光理疗仪",
    price: 498,
    originalPrice: 598,
    image: "/images/product-1.jpg",
    category: "便携系列",
    description:
      "◆人性化的设计与直观的控制，使红光治疗人人可及\n◆小巧轻便，适合在家、办公室或旅行时使用",
    features: [
      "18颗红光激光直达痛处，缓解疼痛（650nm: 5mw×14pcs + 808nm: 150mw×4pcs）",
      "5档强度调节，照射强度自由掌控",
      "6档定时设置，5/10/15/20/25/30分钟随心可调",
      "4000毫安大电池，续航更持久",
      "具有加速组织修复、缓解身体疼痛、改善血液循环、帮助伤口恢复等多种益处",
    ],
    specs: [
      { label: "波长", value: "650nm / 808nm" },
      { label: "LED 数量", value: "14+4颗" },
      { label: "重量", value: "580g" },
      { label: "充电接口", value: "Type-C" },
      { label: "续航时间", value: "120 分钟" },
    ],
    highlights: ["畅销款", "认证齐全"],
  },
  {
    id: "OMH05",
    name: "手持红光理疗仪",
    subtitle: "便携式红光理疗仪",
    price: 498,
    originalPrice: 598,
    image: "/images/product-2.jpg",
    category: "便携系列",
    description:
      "◆人性化的设计与直观的控制，使红光治疗人人可及\n◆小巧轻便，适合在家、办公室或旅行时使用",
    features: [
      "18颗红光激光直达痛处，缓解疼痛（650nm: 5mw×14pcs + 808nm: 150mw×4pcs）",
      "5档强度调节，照射强度自由掌控",
      "6档定时设置，5/10/15/20/25/30分钟随心可调",
      "4000毫安大电池，续航更持久",
      "具有加速组织修复、缓解身体疼痛、改善血液循环、帮助伤口恢复等多种益处",
    ],
    specs: [
      { label: "波长", value: "650nm / 808nm" },
      { label: "LED 数量", value: "14+4颗" },
      { label: "重量", value: "580g" },
      { label: "充电接口", value: "Type-C" },
      { label: "续航时间", value: "120 分钟" },
    ],
    highlights: ["最新款", "认证齐全"],
  },
  {
    id: "OMP07",
    name: "60p面板灯",
    subtitle: "小型红光理疗面板灯",
    price: 429,
    originalPrice: 499,
    image: "/images/product-3.jpg",
    category: "居家系列",
    description:
      "◆具有缓解疼痛、改善皮肤、修复伤口、促进血液循环、减少皱纹等多种益处",
    features: [
      "5档强度+3个模式，满足不同需求",
      "聚能大灯杯，减少光损失",
      "全身可照，更快更匀，解放双手",
      "5/10/15/20/25/30分钟定时可调节",
      "具有缓解疼痛、改善皮肤、修复伤口、促进血液循环、减少皱纹等多种益处",
    ],
    specs: [
      { label: "波长", value: "660nm / 850nm" },
      { label: "LED 数量", value: "60颗" },
      { label: "重量", value: "2250g" },
      { label: "供电方式", value: "插电使用" },
      { label: "工作模式", value: "三模式+频闪" },
    ],
    highlights: ["畅销款", "认证齐全"],
  },
  {
    id: "OMP10",
    name: "156p面板灯",
    subtitle: "加强型红光理疗面板灯",
    price: 1299,
    originalPrice: 1499,
    image: "/images/product-4.jpg",
    category: "居家系列",
    description:
      "◆具有缓解疼痛、改善皮肤、修复伤口、促进血液循环、减少皱纹等多种益处",
    features: [
      "5档强度+3个模式，满足不同需求",
      "聚能大灯杯，减少光损失",
      "全身可照，更快更匀，解放双手",
      "5/10/15/20/25/30分钟定时可调节",
      "具有缓解疼痛、改善皮肤、修复伤口、促进血液循环、减少皱纹等多种益处",
    ],
    specs: [
      { label: "波长", value: "660nm / 850nm" },
      { label: "LED 数量", value: "156颗" },
      { label: "重量", value: "8680g" },
      { label: "供电方式", value: "插电使用" },
      { label: "工作模式", value: "三模式+频闪" },
    ],
    highlights: ["加强款", "认证齐全"],
  },
]

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id)
}

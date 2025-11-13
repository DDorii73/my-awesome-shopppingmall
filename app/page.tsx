"use client"

import { ArrowRight, Heart, Truck, Shield, Shirt } from "lucide-react"
import Link from "next/link"
import { useState } from "react"

export default function Home() {
  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null)

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Shirt className="w-6 h-6" />
            <span className="text-lg font-bold tracking-tight">LUXE WEAR</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <Link href="#" className="text-sm hover:text-primary transition">
              컬렉션
            </Link>
            <Link href="#" className="text-sm hover:text-primary transition">
              소개
            </Link>
            <Link href="#" className="text-sm hover:text-primary transition">
              문의
            </Link>
          </div>
          <button className="bg-primary text-primary-foreground px-4 py-2 text-sm font-medium hover:opacity-90 transition">
            쇼핑하기
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-balance">
              시간을 초월한
              <span className="block text-primary">패션의 미학</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              정교한 장인정신과 현대적 감각이 만나 탄생한 프리미엄 의류 컬렉션. 매 순간을 특별하게 만드는 우리의 철학을
              경험해보세요.
            </p>
            <div className="flex gap-4 pt-4">
              <button className="bg-primary text-primary-foreground px-6 py-3 font-medium hover:opacity-90 transition flex items-center gap-2">
                컬렉션 보기
                <ArrowRight className="w-4 h-4" />
              </button>
              <Link href="/careers" className="border border-border px-6 py-3 font-medium hover:bg-secondary transition inline-block text-center">
                더 알아보기
              </Link>
            </div>
          </div>
          <div className="relative h-96 md:h-full min-h-96 bg-gradient-to-br from-secondary to-muted rounded-lg overflow-hidden">
            <img src="/luxury-fashion-clothing-display-premium-collection.jpg" alt="프리미엄 의류 컬렉션" className="w-full h-full object-cover" />
          </div>
        </div>
      </section>

      {/* Why Us Section */}
      <section className="bg-secondary py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">럭스웨어를 선택하는 이유</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                icon: Heart,
                title: "정성스러운 디자인",
                desc: "각 제품은 디자이너의 깊은 철학이 담긴 경작의 결과입니다.",
              },
              {
                icon: Shield,
                title: "최고 품질 소재",
                desc: "세계 최고의 직물과 소재를 엄선하여 사용합니다.",
              },
              {
                icon: Truck,
                title: "빠른 배송",
                desc: "주문 후 2-3일 내 배송으로 빠르게 만나보세요.",
              },
              {
                icon: Heart,
                title: "무조건 환불",
                desc: "30일 이내 만족하지 않으시면 환불해드립니다.",
              },
            ].map((feature, idx) => {
              const Icon = feature.icon
              return (
                <div key={idx} className="space-y-3 text-center">
                  <Icon className="w-8 h-8 mx-auto text-primary" />
                  <h3 className="font-semibold text-lg">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-12">카테고리</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "여성 컬렉션", image: "/womens-luxury-fashion-collection-elegant-dresses.jpg" },
              { name: "남성 컬렉션", image: "/mens-luxury-fashion-collection-suits-tailored-prem.jpg" },
              { name: "액세서리", image: "/luxury-accessories-bags-belts-minimalist-elegant.jpg" },
            ].map((category) => (
              <div
                key={category.name}
                className="relative group overflow-hidden rounded-lg aspect-square cursor-pointer"
                onMouseEnter={() => setHoveredCategory(category.name)}
                onMouseLeave={() => setHoveredCategory(null)}
              >
                <img
                  src={category.image || "/placeholder.svg"}
                  alt={category.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors flex items-end p-6">
                  <h3 className="text-white text-2xl font-bold text-balance">{category.name}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="bg-muted py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-8">우리의 이야기</h2>
          <p className="text-lg text-muted-foreground leading-relaxed mb-6">
            럭스웨어는 2010년 하나의 꿈에서 출발했습니다. 세상의 모든 사람이 자신만의 스타일로 자신감 있게 살아갈 수
            있도록 돕는 것. 지난 14년간 우리는 이 원칙을 지키며 성장해왔습니다.
          </p>
          <p className="text-lg text-muted-foreground leading-relaxed">
            각 제품은 수십 명의 장인의 손을 거쳐 완성됩니다. 디자인부터 제작까지 모든 과정에서 품질을 최우선으로
            생각하며, 고객분들이 입는 순간 행복해질 수 있는 옷을 만드는 데 집중합니다.
          </p>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16 md:py-24 bg-primary text-primary-foreground">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <h2 className="text-3xl md:text-4xl font-bold">새로운 컬렉션 소식받기</h2>
          <p className="text-lg opacity-90">매달 새로운 디자인과 한정판 컬렉션 정보를 가장 먼저 받아보세요.</p>
          <div className="flex flex-col sm:flex-row gap-2 max-w-md mx-auto">
            <input
              type="email"
              placeholder="이메일 주소"
              className="flex-1 px-4 py-3 bg-primary-foreground text-foreground placeholder-muted-foreground"
            />
            <button className="px-6 py-3 bg-secondary text-secondary-foreground font-medium hover:opacity-90 transition">
              구독하기
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-background py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="font-bold mb-4">럭스웨어</h4>
              <p className="text-sm opacity-75">시간을 초월한 패션의 미학</p>
            </div>
            <div>
              <h4 className="font-bold mb-4">메뉴</h4>
              <ul className="space-y-2 text-sm opacity-75">
                <li>
                  <Link href="#" className="hover:opacity-100 transition">
                    컬렉션
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:opacity-100 transition">
                    신상품
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:opacity-100 transition">
                    세일
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">고객서비스</h4>
              <ul className="space-y-2 text-sm opacity-75">
                <li>
                  <Link href="#" className="hover:opacity-100 transition">
                    배송 안내
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:opacity-100 transition">
                    반품 정책
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:opacity-100 transition">
                    문의하기
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">팔로우</h4>
              <ul className="space-y-2 text-sm opacity-75">
                <li>
                  <Link href="#" className="hover:opacity-100 transition">
                    Instagram
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:opacity-100 transition">
                    Facebook
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:opacity-100 transition">
                    Twitter
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-background/20 pt-8 text-sm opacity-75 text-center">
            <p>&copy; 2025 럭스웨어. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

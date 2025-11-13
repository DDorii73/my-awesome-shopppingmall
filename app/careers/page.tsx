"use client"

import { ArrowLeft, Briefcase, CheckCircle2, Mail, MapPin, Clock } from "lucide-react"
import Link from "next/link"

export default function CareersPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition">
            <ArrowLeft className="w-5 h-5" />
            <span className="text-sm">홈으로</span>
          </Link>
          <Link href="/" className="text-lg font-bold tracking-tight">
            LUXE WEAR
          </Link>
          <div className="w-20"></div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-secondary py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">채용정보</h1>
          <p className="text-lg text-muted-foreground">
            럭스웨어와 함께 성장할 인재를 찾고 있습니다
          </p>
        </div>
      </section>

      {/* Job Posting Section */}
      <section className="py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-card border border-border rounded-lg p-8 md:p-12 shadow-sm">
            {/* Job Header */}
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-4">
                <Briefcase className="w-6 h-6 text-primary" />
                <h2 className="text-3xl md:text-4xl font-bold">MD (Merchandiser)</h2>
              </div>
              <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  <span>서울시 강남구</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  <span>정규직</span>
                </div>
                <div className="flex items-center gap-2">
                  <Briefcase className="w-4 h-4" />
                  <span>경력 3년 이상</span>
                </div>
              </div>
            </div>

            {/* Job Description */}
            <div className="space-y-8">
              <div>
                <h3 className="text-xl font-semibold mb-4">직무 소개</h3>
                <p className="text-muted-foreground leading-relaxed">
                  럭스웨어의 MD는 브랜드의 상품 기획부터 판매 전략 수립까지 전 과정을 담당하는 핵심 역할입니다. 
                  트렌드 분석과 고객 니즈 파악을 통해 시장을 선도하는 컬렉션을 기획하고, 
                  데이터 기반의 의사결정으로 브랜드 성장에 기여합니다.
                </p>
              </div>

              {/* 주요 업무 */}
              <div>
                <h3 className="text-xl font-semibold mb-4">주요 업무</h3>
                <ul className="space-y-3">
                  {[
                    "신규 상품 기획 및 라인업 구성",
                    "시장 트렌드 분석 및 경쟁사 벤치마킹",
                    "상품 발주 및 재고 관리",
                    "가격 전략 수립 및 프로모션 기획",
                    "매출 분석 및 판매 전략 개선",
                    "바이어 및 협력사와의 커뮤니케이션",
                    "신규 브랜드 발굴 및 협상",
                  ].map((task, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                      <span className="text-muted-foreground">{task}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* 자격 요건 */}
              <div>
                <h3 className="text-xl font-semibold mb-4">자격 요건</h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium mb-2 text-foreground">필수 요건</h4>
                    <ul className="space-y-2 ml-4">
                      {[
                        "패션/의류 MD 경력 3년 이상",
                        "패션 트렌드에 대한 깊은 이해와 감각",
                        "데이터 분석 및 Excel 활용 능력",
                        "원활한 커뮤니케이션 능력",
                        "책임감과 주도적인 업무 수행 능력",
                      ].map((req, idx) => (
                        <li key={idx} className="text-muted-foreground list-disc">
                          {req}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-medium mb-2 text-foreground">우대 사항</h4>
                    <ul className="space-y-2 ml-4">
                      {[
                        "럭셔리/프리미엄 브랜드 MD 경력",
                        "온라인 쇼핑몰 MD 경력",
                        "해외 브랜드 발굴 및 협상 경험",
                        "영어 회화 가능자",
                        "관련 자격증 보유자 (패션머천다이징, 유통관리사 등)",
                      ].map((pref, idx) => (
                        <li key={idx} className="text-muted-foreground list-disc">
                          {pref}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* 근무 조건 */}
              <div>
                <h3 className="text-xl font-semibold mb-4">근무 조건</h3>
                <ul className="space-y-3">
                  {[
                    "근무지: 서울시 강남구",
                    "근무시간: 주 5일 (09:00 ~ 18:00, 유연근무제 적용)",
                    "급여: 경력에 따라 협의",
                    "복리후생: 4대보험, 퇴직금, 경조사비, 건강검진, 교육비 지원 등",
                    "휴가: 연차, 경조사 휴가, 생일 휴가",
                  ].map((condition, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                      <span className="text-muted-foreground">{condition}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* 지원 방법 */}
              <div className="pt-8 border-t border-border">
                <h3 className="text-xl font-semibold mb-4">지원 방법</h3>
                <div className="bg-secondary rounded-lg p-6 space-y-4">
                  <div className="flex items-start gap-3">
                    <Mail className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-medium mb-1">이메일 지원</p>
                      <p className="text-muted-foreground text-sm">
                        careers@luxewear.com
                      </p>
                      <p className="text-muted-foreground text-sm mt-2">
                        제목: [MD 지원] 이름_연락처
                      </p>
                    </div>
                  </div>
                  <div className="text-sm text-muted-foreground space-y-1">
                    <p>※ 제출 서류: 이력서, 자기소개서, 포트폴리오 (선택사항)</p>
                    <p>※ 서류 전형 후 개별 연락 드립니다.</p>
                    <p>※ 지원서는 채용이 완료될 때까지 보관되며, 채용이 완료된 경우 즉시 폐기합니다.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Additional Info */}
          <div className="mt-12 text-center">
            <p className="text-muted-foreground mb-6">
              다른 포지션에 관심이 있으신가요?
            </p>
            <Link
              href="mailto:careers@luxewear.com"
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 font-medium hover:opacity-90 transition rounded-lg"
            >
              <Mail className="w-4 h-4" />
              문의하기
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-background py-12 mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h4 className="font-bold mb-4">럭스웨어</h4>
            <p className="text-sm opacity-75">&copy; 2025 럭스웨어. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}


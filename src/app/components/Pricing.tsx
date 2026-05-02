export function Pricing() {
  const plans = [
    {
      name: "Personal",
      subtitle: "개인 과외 강사용",
      price: "월 29,000원",
      popular: false,
      features: [
        "무제한 AI 리포트 생성",
        "카카오톡 공유 기능",
        "학생 관리 (최대 30명)",
        "개인 브랜딩 콘텐츠 생성",
        "기본 통계 및 분석"
      ]
    },
    {
      name: "Academy",
      subtitle: "학원 및 교습소용",
      price: "월 99,000원~",
      popular: true,
      features: [
        "무제한 AI 리포트 생성",
        "카카오 알림톡 연동",
        "무제한 학생 관리",
        "팀 워크스페이스 제공",
        "강사별 권한 관리",
        "전체 통계 대시보드",
        "브랜드 맞춤 톤앤매너 설정",
        "우선 고객 지원"
      ]
    }
  ];

  return (
    <section className="py-24 px-6" style={{ backgroundColor: 'var(--background)' }}>
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 style={{ fontSize: '2.5rem', fontWeight: 600, color: 'var(--foreground)', marginBottom: '1rem' }}>
            합리적인 요금제
          </h2>
          <p style={{ fontSize: '1.25rem', color: 'var(--muted-foreground)' }}>
            필요한 만큼만, 정확하게
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 relative ${
                plan.popular ? 'ring-2' : ''
              }`}
              style={plan.popular ? { ringColor: 'var(--color-brand-teal)' } : {}}
            >
              {plan.popular && (
                <div
                  className="absolute -top-4 left-1/2 transform -translate-x-1/2 px-4 py-1 rounded-full text-white"
                  style={{ backgroundColor: 'var(--color-brand-orange)', fontSize: '0.875rem', fontWeight: 500 }}
                >
                  인기
                </div>
              )}

              <div className="text-center mb-8">
                <h3 style={{ fontSize: '2rem', fontWeight: 600, color: 'var(--foreground)', marginBottom: '0.5rem' }}>
                  {plan.name}
                </h3>
                <p style={{ color: 'var(--muted-foreground)', marginBottom: '1rem' }}>
                  {plan.subtitle}
                </p>
                <div style={{ fontSize: '2.5rem', fontWeight: 600, color: 'var(--color-brand-blue)' }}>
                  {plan.price}
                </div>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <svg className="w-6 h-6 flex-shrink-0 mt-0.5" style={{ color: 'var(--color-brand-green)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span style={{ color: 'var(--foreground)' }}>{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                className="w-full py-4 rounded-xl transition-all duration-300 hover:scale-105"
                style={{
                  backgroundColor: plan.popular ? 'var(--color-brand-teal)' : 'var(--color-brand-blue)',
                  color: 'white',
                  fontWeight: 500,
                  fontSize: '1.125rem'
                }}
              >
                시작하기
              </button>
            </div>
          ))}
        </div>

        <p className="text-center mt-12" style={{ color: 'var(--muted-foreground)' }}>
          * Academy 플랜은 학원 규모와 알림톡 발송량에 따라 가격이 달라집니다.
        </p>
      </div>
    </section>
  );
}

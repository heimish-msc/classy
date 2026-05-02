export function Features() {
  const features = [
    {
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      ),
      title: "AI 수업 리포트 자동화",
      description: "자유로운 메모만 작성하면 AI가 전문적인 학부모 리포트로 변환합니다. 수업 직후 몇 초 만에 완성되는 완벽한 피드백."
    },
    {
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
        </svg>
      ),
      title: "멀티 채널 전송",
      description: "카카오 알림톡으로 학원의 공식 브랜딩을 유지하거나, 개인 카톡 공유로 부담 없이 소통하세요."
    },
    {
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />
        </svg>
      ),
      title: "마케팅 콘텐츠 자동 생성",
      description: "블로그 포스팅부터 SNS 홍보 문구까지, SEO에 최적화된 마케팅 콘텐츠를 AI가 자동으로 작성합니다."
    }
  ];

  return (
    <section className="py-24 px-6" style={{ backgroundColor: 'var(--background)' }}>
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 style={{ fontSize: '2.5rem', fontWeight: 600, color: 'var(--foreground)', marginBottom: '1rem' }}>
            교육에만 집중하세요
          </h2>
          <p style={{ fontSize: '1.25rem', color: 'var(--muted-foreground)' }}>
            반복적인 행정 업무는 AI에게 맡기고, 교육의 본질에 집중하세요
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105"
            >
              <div
                className="w-16 h-16 rounded-xl flex items-center justify-center mb-6"
                style={{ backgroundColor: 'var(--color-brand-teal)', color: 'white' }}
              >
                {feature.icon}
              </div>
              <h3 style={{ fontSize: '1.5rem', fontWeight: 500, marginBottom: '1rem', color: 'var(--foreground)' }}>
                {feature.title}
              </h3>
              <p style={{ color: 'var(--muted-foreground)', lineHeight: 1.7 }}>
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

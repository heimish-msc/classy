export function TargetUsers() {
  const users = [
    {
      type: "학원 원장",
      emoji: "👔",
      description: "학원 전체의 운영 지표를 한눈에 확인하고, 강사 팀을 효율적으로 관리하세요.",
      benefits: [
        "팀 전체 수업 현황 실시간 모니터링",
        "강사별 업무 분석 및 성과 관리",
        "브랜드 통일성 있는 학부모 커뮤니케이션"
      ]
    },
    {
      type: "학원 강사",
      emoji: "👨‍🏫",
      description: "배정받은 학생들의 수업 리포트를 빠르게 작성하고 전송하세요.",
      benefits: [
        "수업 직후 몇 초만에 리포트 완성",
        "일관된 품질의 학부모 피드백 전달",
        "행정 업무 시간 90% 절감"
      ]
    },
    {
      type: "개인 과외 강사",
      emoji: "🎯",
      description: "1인 강사로서 수업부터 마케팅까지 모든 업무를 스마트하게 관리하세요.",
      benefits: [
        "개인 브랜딩을 위한 콘텐츠 자동 생성",
        "부담 없는 카카오톡 공유 기능",
        "학생 관리부터 홍보까지 올인원"
      ]
    }
  ];

  return (
    <section className="py-24 px-6" style={{ backgroundColor: 'white' }}>
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 style={{ fontSize: '2.5rem', fontWeight: 600, color: 'var(--foreground)', marginBottom: '1rem' }}>
            누구를 위한 서비스인가요?
          </h2>
          <p style={{ fontSize: '1.25rem', color: 'var(--muted-foreground)' }}>
            모든 교육자를 위한 맞춤형 솔루션
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {users.map((user, index) => (
            <div
              key={index}
              className="border-2 rounded-2xl p-8 hover:shadow-xl transition-all duration-300"
              style={{ borderColor: 'var(--border)' }}
            >
              <div className="text-6xl mb-4 text-center">{user.emoji}</div>
              <h3 style={{ fontSize: '1.75rem', fontWeight: 500, marginBottom: '0.75rem', textAlign: 'center', color: 'var(--foreground)' }}>
                {user.type}
              </h3>
              <p style={{ color: 'var(--muted-foreground)', marginBottom: '1.5rem', textAlign: 'center', lineHeight: 1.7 }}>
                {user.description}
              </p>
              <ul className="space-y-3">
                {user.benefits.map((benefit, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <svg className="w-6 h-6 flex-shrink-0 mt-0.5" style={{ color: 'var(--color-brand-green)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span style={{ color: 'var(--foreground)' }}>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

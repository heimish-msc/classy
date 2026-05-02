import logo from "../../imports/logo1.png";

export function CTA() {
  return (
    <section className="py-24 px-6" style={{ backgroundColor: 'white' }}>
      <div className="max-w-4xl mx-auto text-center">
        <div className="flex justify-center mb-8">
          <img src={logo} alt="Classy Logo" className="h-20" />
        </div>

        <h2 style={{ fontSize: '2.5rem', fontWeight: 600, color: 'var(--foreground)', marginBottom: '1.5rem' }}>
          지금 바로 시작하세요
        </h2>
        <p style={{ fontSize: '1.25rem', color: 'var(--muted-foreground)', marginBottom: '3rem', lineHeight: 1.7 }}>
          교육의 본질에 집중할 수 있도록,<br />
          Classy가 함께합니다
        </p>

        <div className="flex gap-4 justify-center flex-wrap mb-12">
          <button
            className="px-10 py-5 rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-2xl"
            style={{
              backgroundColor: 'var(--color-brand-teal)',
              color: 'white',
              fontSize: '1.25rem',
              fontWeight: 500
            }}
          >
            14일 무료 체험 시작
          </button>
          <button
            className="px-10 py-5 rounded-xl border-2 transition-all duration-300 hover:bg-gray-50"
            style={{
              borderColor: 'var(--color-brand-blue)',
              color: 'var(--color-brand-blue)',
              fontSize: '1.25rem',
              fontWeight: 500
            }}
          >
            데모 영상 보기
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-8 pt-12 border-t" style={{ borderColor: 'var(--border)' }}>
          <div>
            <div style={{ fontSize: '2.5rem', fontWeight: 600, color: 'var(--color-brand-blue)', marginBottom: '0.5rem' }}>
              90%
            </div>
            <p style={{ color: 'var(--muted-foreground)' }}>행정 업무 시간 절감</p>
          </div>
          <div>
            <div style={{ fontSize: '2.5rem', fontWeight: 600, color: 'var(--color-brand-blue)', marginBottom: '0.5rem' }}>
              1,000+
            </div>
            <p style={{ color: 'var(--muted-foreground)' }}>활성 사용자</p>
          </div>
          <div>
            <div style={{ fontSize: '2.5rem', fontWeight: 600, color: 'var(--color-brand-blue)', marginBottom: '0.5rem' }}>
              4.8/5
            </div>
            <p style={{ color: 'var(--muted-foreground)' }}>사용자 만족도</p>
          </div>
        </div>
      </div>

      <footer className="mt-24 pt-12 border-t" style={{ borderColor: 'var(--border)' }}>
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            <div>
              <img src={logo} alt="Classy Logo" className="h-12 mb-4" />
              <p style={{ color: 'var(--muted-foreground)', fontSize: '0.875rem' }}>
                AI 기반 교육 업무 매니저 솔루션
              </p>
            </div>
            <div>
              <h4 style={{ fontWeight: 500, marginBottom: '1rem', color: 'var(--foreground)' }}>제품</h4>
              <ul className="space-y-2">
                <li><a href="#" style={{ color: 'var(--muted-foreground)', fontSize: '0.875rem' }} className="hover:underline">기능 소개</a></li>
                <li><a href="#" style={{ color: 'var(--muted-foreground)', fontSize: '0.875rem' }} className="hover:underline">요금제</a></li>
                <li><a href="#" style={{ color: 'var(--muted-foreground)', fontSize: '0.875rem' }} className="hover:underline">업데이트</a></li>
              </ul>
            </div>
            <div>
              <h4 style={{ fontWeight: 500, marginBottom: '1rem', color: 'var(--foreground)' }}>지원</h4>
              <ul className="space-y-2">
                <li><a href="#" style={{ color: 'var(--muted-foreground)', fontSize: '0.875rem' }} className="hover:underline">고객센터</a></li>
                <li><a href="#" style={{ color: 'var(--muted-foreground)', fontSize: '0.875rem' }} className="hover:underline">가이드</a></li>
                <li><a href="#" style={{ color: 'var(--muted-foreground)', fontSize: '0.875rem' }} className="hover:underline">FAQ</a></li>
              </ul>
            </div>
            <div>
              <h4 style={{ fontWeight: 500, marginBottom: '1rem', color: 'var(--foreground)' }}>회사</h4>
              <ul className="space-y-2">
                <li><a href="#" style={{ color: 'var(--muted-foreground)', fontSize: '0.875rem' }} className="hover:underline">회사 소개</a></li>
                <li><a href="#" style={{ color: 'var(--muted-foreground)', fontSize: '0.875rem' }} className="hover:underline">채용</a></li>
                <li><a href="#" style={{ color: 'var(--muted-foreground)', fontSize: '0.875rem' }} className="hover:underline">문의하기</a></li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t text-center" style={{ borderColor: 'var(--border)' }}>
            <p style={{ color: 'var(--muted-foreground)', fontSize: '0.875rem' }}>
              © 2026 Classy. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </section>
  );
}

import logo from "../../imports/logo1.png";

export function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[#0F4C75] via-[#1A5C8A] to-[#3282B8]">
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60" />
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(50, 130, 184, 0.3) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(76, 175, 80, 0.2) 0%, transparent 50%)'
        }} />
      </div>

      <div className="absolute top-8 left-1/2 transform -translate-x-1/2 z-10">
        <img src={logo} alt="Classy" className="h-16" />
      </div>

      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        <h1 className="text-white mb-6" style={{ fontSize: '3.5rem', fontWeight: 600, lineHeight: 1.2 }}>
          기록은 가볍게,<br />결과는 완벽하게
        </h1>
        <p className="text-white/90 mb-12" style={{ fontSize: '1.5rem', fontWeight: 400 }}>
          AI가 만드는 교육 업무의 새로운 기준, Classy
        </p>

        <div className="flex gap-4 justify-center flex-wrap">
          <button
            className="px-8 py-4 rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-2xl"
            style={{
              backgroundColor: 'var(--color-brand-teal)',
              color: 'white',
              fontSize: '1.125rem',
              fontWeight: 500
            }}
          >
            무료로 시작하기
          </button>
          <button
            className="px-8 py-4 rounded-xl border-2 transition-all duration-300 hover:bg-white/10"
            style={{
              borderColor: 'white',
              color: 'white',
              fontSize: '1.125rem',
              fontWeight: 500
            }}
          >
            더 알아보기
          </button>
        </div>
      </div>

      <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 animate-bounce">
        <svg className="w-8 h-8 text-white" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
          <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
        </svg>
      </div>
    </section>
  );
}

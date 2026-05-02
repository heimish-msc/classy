import { useMemo } from 'react';
import { format } from 'date-fns';
import type { CalendarLessonSlot } from '../types/calendarLesson';

export type MainTab = 'home' | 'students' | 'reports' | 'marketing' | 'calendar';

type DashboardHomeProps = {
  onNavigateToTab?: (tab: MainTab) => void;
  /** 캘린더에서 추가한 항목 — 유형「일정」만 당일이 되면 '오늘 일정' 카드에 표시 */
  calendarAddedByDate?: Record<string, CalendarLessonSlot[]>;
};

export function DashboardHome({ onNavigateToTab, calendarAddedByDate }: DashboardHomeProps) {
  const todayKey = format(new Date(), 'yyyy-MM-dd');
  const todayUserSchedules = useMemo(() => {
    const list = calendarAddedByDate?.[todayKey] ?? [];
    return list
      .filter((l) => l.kind === 'schedule')
      .sort((a, b) => a.start.localeCompare(b.start));
  }, [calendarAddedByDate, todayKey]);

  const hasTodayUserSchedule = todayUserSchedules.length > 0;
  const todayScheduleTitle = hasTodayUserSchedule
    ? todayUserSchedules.map((s) => s.title).join(' · ')
    : '일정이 없습니다.';
  const todayScheduleSub = hasTodayUserSchedule
    ? `${todayUserSchedules[0].start} ~ ${todayUserSchedules[0].end} · ${todayUserSchedules[0].place}${
        todayUserSchedules.length > 1 ? ` · 외 ${todayUserSchedules.length - 1}건` : ''
      }`
    : null;
  return (
    <div className="h-full overflow-auto rounded-[15px] bg-transparent p-4 sm:p-6 lg:p-8">
      {/* 환영 영역 */}
      <div className="mb-8">
        <p style={{ fontSize: '0.875rem', color: '#6B7280', marginBottom: 0 }}>
          기록은 가볍게, 결과는 완벽하게
        </p>
        <h1 className="text-[32px] font-medium" style={{ marginBottom: '0.5rem', color: 'var(--foreground)' }}>
          환영합니다, 선생님!
        </h1>
        <p style={{ fontSize: '1rem', color: 'var(--muted-foreground)' }}>
          오늘도 AI Classy가 업무를 도와드립니다.
        </p>
      </div>

      {/* 상단 요약 카드 3개 */}
      <div className="mb-6 grid grid-cols-1 items-stretch gap-4 sm:gap-6 md:mb-8 md:grid-cols-2 xl:grid-cols-3">
        <div className="flex h-full min-h-0 items-center rounded-xl border border-border bg-white p-6">
          <div className="grid w-full grid-cols-[3rem_minmax(0,1fr)] items-center gap-x-4">
            <div
              className="flex h-12 w-12 items-center justify-center rounded-lg"
              style={{ backgroundColor: 'rgba(58, 91, 34, 0.1)' }}
            >
              <svg className="w-6 h-6" style={{ color: '#3a5b22' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div className="min-w-0">
              <p
                style={{
                  fontSize: '0.875rem',
                  color: 'var(--muted-foreground)',
                  marginBottom: 0,
                  verticalAlign: 'bottom'
                }}
              >
                오늘 예정된 수업
              </p>
              <p style={{ fontSize: '28px', fontWeight: 500, color: 'var(--foreground)' }}>4건</p>
            </div>
          </div>
        </div>

        <div className="flex h-full min-h-0 items-center rounded-xl border border-border bg-white p-6">
          <div className="grid w-full grid-cols-[3rem_minmax(0,1fr)] items-center gap-x-4">
            <div
              className="flex h-12 w-12 items-center justify-center rounded-lg"
              style={{ backgroundColor: 'rgba(50, 130, 184, 0.1)' }}
            >
              <svg className="w-6 h-6" style={{ color: '#3282B8' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <div className="min-w-0">
              <p
                style={{
                  fontSize: '0.875rem',
                  color: 'var(--muted-foreground)',
                  marginBottom: 0,
                  verticalAlign: 'bottom'
                }}
              >
                오늘 일정
              </p>
              <p style={{ fontSize: '1.125rem', fontWeight: 500, color: 'var(--foreground)' }}>
                {todayScheduleTitle}
              </p>
              {todayScheduleSub != null && (
                <p style={{ fontSize: '0.75rem', color: 'var(--muted-foreground)' }}>{todayScheduleSub}</p>
              )}
            </div>
          </div>
        </div>

        <div className="relative flex h-full min-h-0 items-center rounded-xl border border-border bg-white p-6">
          <div className="grid w-full grid-cols-[3rem_minmax(0,1fr)] items-center gap-x-4">
            <div
              className="flex h-12 w-12 items-center justify-center rounded-lg"
              style={{ backgroundColor: 'rgba(244, 67, 54, 0.1)' }}
            >
              <svg className="w-6 h-6" style={{ color: '#F44336' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <div className="min-w-0">
              <p
                style={{
                  fontSize: '0.875rem',
                  color: 'var(--muted-foreground)',
                  marginBottom: 0,
                  verticalAlign: 'bottom'
                }}
              >
                작성 대기중인 일지
              </p>
              <p style={{ fontSize: '28px', fontWeight: 500, color: 'var(--foreground)' }}>2건</p>
            </div>
          </div>
          <div className="absolute top-4 right-4 w-2 h-2 rounded-full bg-red-500"></div>
        </div>
      </div>

      {/* 빠른 작업 시작 */}
      <div className="mb-8">
        <h2 style={{ fontSize: '1.5rem', fontWeight: 500, marginBottom: '1rem', color: 'var(--foreground)' }}>
          빠른 작업 시작
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 xl:gap-5">
          <button
            type="button"
            onClick={() => onNavigateToTab?.('reports')}
            className="bg-white rounded-xl p-6 border border-border hover:shadow-lg hover:border-[#3a5b22]/30 transition-all text-left cursor-pointer w-full"
            aria-label="Class Report 탭으로 이동, 수업 일지 자동 생성"
          >
            <div className="flex items-start justify-between mb-3">
              <div
                className="w-12 h-12 rounded-lg flex items-center justify-center"
                style={{ backgroundColor: 'rgba(58, 91, 34, 0.1)' }}
              >
                <svg className="w-6 h-6" style={{ color: '#3a5b22' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <svg className="w-5 h-5" style={{ color: 'var(--muted-foreground)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
            <h3 style={{ fontSize: '1.125rem', fontWeight: 500, marginBottom: '0.5rem', color: 'var(--foreground)' }}>
              수업 일지 자동 생성
            </h3>
            <p style={{ fontSize: '0.875rem', color: 'var(--muted-foreground)' }}>
              음성/메모로 1분 만에 완성
            </p>
          </button>

          <button
            type="button"
            onClick={() => onNavigateToTab?.('reports')}
            className="bg-white rounded-xl p-6 border border-border hover:shadow-lg hover:border-[#3a5b22]/30 transition-all text-left cursor-pointer w-full"
            aria-label="Class Report 탭으로 이동, 학부모 상담 리포트"
          >
            <div className="flex items-start justify-between mb-3">
              <div
                className="w-12 h-12 rounded-lg flex items-center justify-center"
                style={{ backgroundColor: 'rgba(50, 130, 184, 0.1)' }}
              >
                <svg className="w-6 h-6" style={{ color: '#3282B8' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <svg className="w-5 h-5" style={{ color: 'var(--muted-foreground)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
            <h3 style={{ fontSize: '1.125rem', fontWeight: 500, marginBottom: '0.5rem', color: 'var(--foreground)' }}>
              학부모 상담 리포트
            </h3>
            <p style={{ fontSize: '0.875rem', color: 'var(--muted-foreground)' }}>
              수업 데이터를 기반으로 초안 작성
            </p>
          </button>

          <button
            type="button"
            onClick={() => onNavigateToTab?.('marketing')}
            className="bg-white rounded-xl p-6 border border-border hover:shadow-lg hover:border-[#3a5b22]/30 transition-all text-left cursor-pointer w-full"
            aria-label="Marketing 탭으로 이동, 홍보 콘텐츠 제작"
          >
            <div className="flex items-start justify-between mb-3">
              <div
                className="w-12 h-12 rounded-lg flex items-center justify-center"
                style={{ backgroundColor: 'rgba(255, 152, 0, 0.1)' }}
              >
                <svg className="w-6 h-6" style={{ color: '#FF9800' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />
                </svg>
              </div>
              <svg className="w-5 h-5" style={{ color: 'var(--muted-foreground)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
            <h3 style={{ fontSize: '1.125rem', fontWeight: 500, marginBottom: '0.5rem', color: 'var(--foreground)' }}>
              홍보 콘텐츠 제작
            </h3>
            <p style={{ fontSize: '0.875rem', color: 'var(--muted-foreground)' }}>
              블로그/인스타용 글 자동 변환
            </p>
          </button>
        </div>
      </div>

      {/* 하단 상세 영역: 2단 레이아웃 */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* 오늘의 수업 일정 (좌측 2/3) */}
        <div className="bg-white rounded-xl p-4 border border-border sm:p-6 lg:col-span-2">
          <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="text-[clamp(1.125rem,3vw,1.5rem)]" style={{ fontWeight: 500, color: 'var(--foreground)' }}>
              오늘의 수업 일정
            </h2>
            <button
              type="button"
              onClick={() => onNavigateToTab?.('calendar')}
              style={{ fontSize: '0.875rem', color: '#3a5b22', fontWeight: 500 }}
              className="cursor-pointer hover:underline border-0 bg-transparent p-0"
              aria-label="수업 캘린더 화면으로 이동"
            >
              캘린더 보기 &gt;
            </button>
          </div>

          <div className="space-y-4">
            {/* 일정 카드 1 - 진행 중 */}
            <div className="border-l-4 border-[#3a5b22] bg-[#3a5b22]/5 rounded-lg p-5">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex min-w-0 flex-1 gap-4">
                  <div className="shrink-0">
                    <p style={{ fontSize: '32px', fontWeight: 500, color: 'var(--foreground)' }}>14:00</p>
                    <p style={{ fontSize: '0.75rem', color: 'var(--muted-foreground)' }}>~ 15:30 (90분)</p>
                  </div>
                  <div className="flex-1">
                    <h3 style={{ fontSize: '1.125rem', fontWeight: 500, marginBottom: '0.5rem', color: 'var(--foreground)' }}>
                      중등부 수학 심화 (기하학)
                    </h3>
                    <p style={{ fontSize: '0.875rem', color: 'var(--muted-foreground)' }}>
                      김민지 외 4명 · 제 2 강의실
                    </p>
                  </div>
                </div>
                <span
                  className="w-fit shrink-0 px-3 py-1 rounded-full text-xs self-start sm:self-center"
                  style={{
                    backgroundColor: '#3a5b22',
                    color: 'white',
                    fontWeight: 500
                  }}
                >
                  진행 중
                </span>
              </div>
            </div>

            {/* 일정 카드 2 - 예정 */}
            <div className="border border-border rounded-lg p-5 hover:bg-muted/20 transition-colors">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex min-w-0 flex-1 gap-4">
                  <div className="shrink-0">
                    <p style={{ fontSize: '32px', fontWeight: 500, color: 'var(--foreground)' }}>16:00</p>
                    <p style={{ fontSize: '0.75rem', color: 'var(--muted-foreground)' }}>~ 18:00 (120분)</p>
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 style={{ fontSize: '1.125rem', fontWeight: 500, marginBottom: '0.5rem', color: 'var(--foreground)' }}>
                      고등부 모의고사 기출 풀이
                    </h3>
                    <p style={{ fontSize: '0.875rem', color: 'var(--muted-foreground)' }}>
                      이준서 외 12명 · 대강의실 B
                    </p>
                  </div>
                </div>
                <span
                  className="w-fit shrink-0 px-3 py-1 rounded-full text-xs"
                  style={{
                    backgroundColor: 'rgba(50, 130, 184, 0.1)',
                    color: '#3282B8',
                    fontWeight: 500
                  }}
                >
                  예정
                </span>
              </div>
            </div>

            {/* 일정 카드 3 - 일지 작성 필요 */}
            <div className="border border-border rounded-lg p-5 hover:bg-muted/20 transition-colors">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex min-w-0 flex-1 gap-4">
                  <div className="shrink-0">
                    <p style={{ fontSize: '32px', fontWeight: 500, color: 'var(--foreground)' }}>10:00</p>
                    <p style={{ fontSize: '0.75rem', color: 'var(--muted-foreground)' }}>~ 11:30 (90분)</p>
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 style={{ fontSize: '1.125rem', fontWeight: 500, marginBottom: '0.5rem', color: 'var(--foreground)' }}>
                      초등부 창의수학 기초
                    </h3>
                    <p style={{ fontSize: '0.875rem', color: 'var(--muted-foreground)' }}>
                      박시우 외 6명
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigateToTab?.('reports')}
                  className="w-fit shrink-0 cursor-pointer self-start px-4 py-2 rounded-lg transition-opacity hover:opacity-90 sm:self-center"
                  style={{
                    backgroundColor: '#3a5b22',
                    color: 'white',
                    fontSize: '0.875rem',
                    fontWeight: 500
                  }}
                  aria-label="수업 일지 작성 화면으로 이동"
                >
                  일지 작성하기
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* AI 활동 내역 (우측 1/3) */}
        <div className="bg-white rounded-xl p-4 border border-border sm:p-6">
          <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="text-[clamp(1rem,2.5vw,1.25rem)]" style={{ fontWeight: 500, color: 'var(--foreground)' }}>
              AI 활동 내역
            </h2>
            <button style={{ fontSize: '0.875rem', color: '#3a5b22', fontWeight: 500 }} className="hover:underline">
              전체보기
            </button>
          </div>

          <div className="space-y-4">
            {/* 항목 1 - 강조 */}
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg p-4 border border-[#3a5b22]/20">
              <div className="flex items-start justify-between mb-2">
                <h3 style={{ fontSize: '0.9375rem', fontWeight: 500, color: 'var(--foreground)' }}>
                  수업 요약 완료 ✨
                </h3>
                <span style={{ fontSize: '0.75rem', color: 'var(--muted-foreground)' }}>10분 전</span>
              </div>
              <p style={{ fontSize: '0.8125rem', color: 'var(--muted-foreground)', marginBottom: '0.75rem', lineHeight: 1.5 }}>
                '초등부 창의수학 기초' 수업의 녹음본 분석이 완료되었습니다. 핵심 지도 내...
              </p>
              <button style={{ fontSize: '0.8125rem', color: '#3a5b22', fontWeight: 500 }} className="hover:underline">
                일지 확인하기 &gt;
              </button>
            </div>

            {/* 항목 2 */}
            <div className="border-l-2 border-muted pl-4">
              <div className="flex items-start justify-between mb-1">
                <h3 style={{ fontSize: '0.9375rem', fontWeight: 500, color: 'var(--foreground)' }}>
                  학부모 상담 초안 생성
                </h3>
                <span style={{ fontSize: '0.75rem', color: 'var(--muted-foreground)' }}>1시간 전</span>
              </div>
              <p style={{ fontSize: '0.8125rem', color: 'var(--muted-foreground)' }}>
                이준서 학생 월간 학습 리포트
              </p>
            </div>

            {/* 항목 3 */}
            <div className="border-l-2 border-muted pl-4">
              <div className="flex items-start justify-between mb-1">
                <h3 style={{ fontSize: '0.9375rem', fontWeight: 500, color: 'var(--foreground)' }}>
                  홍보용 블로그 글 초안
                </h3>
                <span style={{ fontSize: '0.75rem', color: 'var(--muted-foreground)' }}>어제</span>
              </div>
              <p style={{ fontSize: '0.8125rem', color: 'var(--muted-foreground)' }}>
                '여름방학 특강 안내' 콘텐츠 변환 완료
              </p>
            </div>
          </div>

          <button
            className="w-full mt-6 px-4 py-3 rounded-lg border-2 border-dashed hover:bg-muted/20 transition-colors"
            style={{ borderColor: '#3a5b22', color: '#3a5b22', fontWeight: 500 }}
          >
            새 AI 작업 요청하기
          </button>
        </div>
      </div>
    </div>
  );
}

import type { ClassRow } from './ClassManagementPage';

type ClassDetailProps = {
  classRow: ClassRow;
  onBack: () => void;
};

function DetailRow({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="flex flex-col gap-1 py-4 sm:flex-row sm:items-center sm:justify-between">
      <span className="text-sm" style={{ color: 'var(--muted-foreground)' }}>
        {label}
      </span>
      <span className="text-sm font-medium sm:text-right" style={{ color: 'var(--foreground)' }}>
        {value}
      </span>
    </div>
  );
}

export function ClassDetail({ classRow, onBack }: ClassDetailProps) {
  const initial = classRow.name.trim()[0] ?? '수';

  return (
    <div className="h-full min-w-0 overflow-auto rounded-[15px] bg-transparent p-4 sm:p-6 lg:p-8">
      <div className="mb-6">
        <button
          type="button"
          onClick={onBack}
          className="mb-4 flex items-center gap-2 rounded-lg px-4 py-2 transition-colors hover:bg-white/50"
        >
          <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          <span style={{ fontWeight: 500 }}>뒤로가기</span>
        </button>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-secondary">
            <span style={{ fontWeight: 500, fontSize: '1.5rem', color: '#ffffff' }}>{initial}</span>
          </div>
          <div>
            <h1 className="text-[clamp(1.25rem,3vw,2rem)]" style={{ fontWeight: 600, marginBottom: '0.5rem' }}>
              {classRow.name}
            </h1>
            <span
              className="inline-flex rounded-full px-2.5 py-1 text-xs"
              style={{
                backgroundColor:
                  classRow.status === '진행' ? 'rgba(58, 91, 34, 0.12)' : 'var(--muted)',
                color: classRow.status === '진행' ? '#3a5b22' : 'var(--foreground)',
                fontWeight: 500,
              }}
            >
              {classRow.status}
            </span>
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-border bg-white p-4 sm:p-6">
        <h2 className="mb-2" style={{ fontSize: '1.125rem', fontWeight: 500 }}>
          수업 정보
        </h2>
        <p className="mb-6 text-sm" style={{ color: 'var(--muted-foreground)' }}>
          반·시간표·강의실 기준 요약입니다. 목록에서 수정할 수 있습니다.
        </p>
        <div className="divide-y divide-border">
          <DetailRow label="과목" value={classRow.subject} />
          <DetailRow label="대상" value={classRow.target} />
          <DetailRow label="일정" value={classRow.schedule} />
          <DetailRow label="수강 인원" value={`${classRow.headcount}명`} />
          <DetailRow label="강의실" value={classRow.room} />
        </div>
      </div>
    </div>
  );
}

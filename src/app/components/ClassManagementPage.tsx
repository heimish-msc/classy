import { useState, type FormEvent } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';

export type ClassRow = {
  id: string;
  name: string;
  subject: string;
  target: string;
  schedule: string;
  headcount: number;
  room: string;
  status: '진행' | '휴강' | '개설 예정';
};

type ClassFormFields = Omit<ClassRow, 'id'>;

const STATUS_OPTIONS: ClassRow['status'][] = ['진행', '휴강', '개설 예정'];

const initialClasses: ClassRow[] = [
  {
    id: '1',
    name: '중등부 수학 심화 (기하)',
    subject: '수학',
    target: '중2~3',
    schedule: '화·목 16:00–18:00',
    headcount: 6,
    room: '제 2 강의실',
    status: '진행',
  },
  {
    id: '2',
    name: '고등부 모의고사 기출',
    subject: '수학',
    target: '고1~2',
    schedule: '월·수·금 19:00–21:00',
    headcount: 14,
    room: '대강의실 B',
    status: '진행',
  },
  {
    id: '3',
    name: '초등부 창의수학 기초',
    subject: '수학',
    target: '초4~6',
    schedule: '토 10:00–11:30',
    headcount: 8,
    room: '1호',
    status: '진행',
  },
];

function emptyForm(): ClassFormFields {
  return {
    name: '',
    subject: '',
    target: '',
    schedule: '',
    headcount: 0,
    room: '',
    status: '진행',
  };
}

function rowToForm(row: ClassRow): ClassFormFields {
  const { id: _id, ...rest } = row;
  return rest;
}

function newClassId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `class-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

const selectClassName =
  'flex h-9 w-full rounded-md border border-input bg-input-background px-3 py-1 text-base outline-none transition-[color,box-shadow] focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] md:text-sm';

type ClassManagementPageProps = {
  onSelectClass: (row: ClassRow) => void;
};

/**
 * 수업 관리 섹션 — Students 패널 구분선 아래에서 학생 관리와 동일 레벨로 전환됩니다.
 */
export function ClassManagementPage({ onSelectClass }: ClassManagementPageProps) {
  const [classes, setClasses] = useState<ClassRow[]>(initialClasses);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [formMode, setFormMode] = useState<'create' | 'edit'>('create');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<ClassFormFields>(() => emptyForm());

  const activeCount = classes.filter((c) => c.status === '진행').length;
  const totalStudents = classes.reduce((acc, c) => acc + c.headcount, 0);

  const openCreate = () => {
    setFormMode('create');
    setEditingId(null);
    setForm(emptyForm());
    setDialogOpen(true);
  };

  const openEdit = (row: ClassRow) => {
    setFormMode('edit');
    setEditingId(row.id);
    setForm(rowToForm(row));
    setDialogOpen(true);
  };

  const handleDialogOpenChange = (open: boolean) => {
    setDialogOpen(open);
    if (!open) {
      setEditingId(null);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const name = form.name.trim();
    if (!name) return;

    const headcount = Math.max(0, Math.floor(Number(form.headcount)) || 0);
    const payload: ClassFormFields = {
      ...form,
      name,
      subject: form.subject.trim(),
      target: form.target.trim(),
      schedule: form.schedule.trim(),
      room: form.room.trim(),
      headcount,
    };

    if (formMode === 'create') {
      setClasses((prev) => [...prev, { ...payload, id: newClassId() }]);
    } else if (editingId) {
      setClasses((prev) =>
        prev.map((c) => (c.id === editingId ? { ...payload, id: editingId } : c)),
      );
    }
    setDialogOpen(false);
    setEditingId(null);
  };

  const updateField = <K extends keyof ClassFormFields>(key: K, value: ClassFormFields[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <main id="class-management-page" className="min-w-0" aria-labelledby="class-management-heading">
      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-border bg-white p-4">
          <p className="text-sm" style={{ color: 'var(--muted-foreground)' }}>
            운영 중인 수업
          </p>
          <p className="mt-1 text-2xl font-medium tabular-nums" style={{ color: 'var(--foreground)' }}>
            {activeCount}개
          </p>
        </div>
        <div className="rounded-xl border border-border bg-white p-4">
          <p className="text-sm" style={{ color: 'var(--muted-foreground)' }}>
            등록 수업 전체
          </p>
          <p className="mt-1 text-2xl font-medium tabular-nums" style={{ color: 'var(--foreground)' }}>
            {classes.length}개
          </p>
        </div>
        <div className="rounded-xl border border-border bg-white p-4">
          <p className="text-sm" style={{ color: 'var(--muted-foreground)' }}>
            수강 인원 합계
          </p>
          <p className="mt-1 text-2xl font-medium tabular-nums" style={{ color: 'var(--foreground)' }}>
            {totalStudents}명
          </p>
        </div>
      </div>

      <div className="mb-6 flex flex-col gap-4 sm:mb-8 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0">
          <h1
            id="class-management-heading"
            className="text-[clamp(1.5rem,4vw,2rem)]"
            style={{ fontWeight: 600, marginBottom: '0.5rem' }}
          >
            수업 관리
          </h1>
          <p className="text-sm sm:text-base" style={{ color: 'var(--muted-foreground)' }}>
            반·시간표·강의실 기준으로 수업을 관리합니다
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="flex shrink-0 items-center justify-center gap-2 rounded-[15px] px-4 py-3 text-white shadow-sm transition-colors hover:bg-[#2f4d1c] sm:px-6"
          style={{ backgroundColor: '#3a5b22', fontWeight: 500 }}
        >
          <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          새 수업 등록
        </button>
      </div>

      <div className="overflow-x-auto rounded-xl border border-border bg-white shadow-sm">
        <table className="w-full min-w-[800px]">
          <thead style={{ backgroundColor: 'var(--muted)' }}>
            <tr>
              <th className="px-4 py-4 text-left sm:px-6" style={{ fontWeight: 500, fontSize: '0.875rem' }}>
                수업명
              </th>
              <th className="px-4 py-4 text-left sm:px-6" style={{ fontWeight: 500, fontSize: '0.875rem' }}>
                과목
              </th>
              <th className="px-4 py-4 text-left sm:px-6" style={{ fontWeight: 500, fontSize: '0.875rem' }}>
                대상
              </th>
              <th className="px-4 py-4 text-left sm:px-6" style={{ fontWeight: 500, fontSize: '0.875rem' }}>
                일정
              </th>
              <th className="px-4 py-4 text-left sm:px-6" style={{ fontWeight: 500, fontSize: '0.875rem' }}>
                인원
              </th>
              <th className="px-4 py-4 text-left sm:px-6" style={{ fontWeight: 500, fontSize: '0.875rem' }}>
                강의실
              </th>
              <th className="px-4 py-4 text-left sm:px-6" style={{ fontWeight: 500, fontSize: '0.875rem' }}>
                상태
              </th>
              <th className="px-4 py-4 text-right sm:px-6" style={{ fontWeight: 500, fontSize: '0.875rem' }}>
                관리
              </th>
            </tr>
          </thead>
          <tbody>
            {classes.map((row) => (
              <tr key={row.id} className="border-t border-border transition-colors hover:bg-muted/30">
                <td className="px-4 py-4 sm:px-6">
                  <button
                    type="button"
                    onClick={() => onSelectClass(row)}
                    className="max-w-full text-left font-medium underline-offset-2 transition-colors hover:text-[#3a5b22] hover:underline"
                    style={{ color: 'var(--foreground)' }}
                  >
                    {row.name}
                  </button>
                </td>
                <td className="px-4 py-4 text-sm sm:px-6">{row.subject}</td>
                <td className="px-4 py-4 text-sm sm:px-6">{row.target}</td>
                <td className="px-4 py-4 text-sm sm:px-6" style={{ color: 'var(--muted-foreground)' }}>
                  {row.schedule}
                </td>
                <td className="px-4 py-4 text-sm sm:px-6">{row.headcount}명</td>
                <td className="px-4 py-4 text-sm sm:px-6">{row.room}</td>
                <td className="px-4 py-4 sm:px-6">
                  <span
                    className="inline-flex rounded-full px-2.5 py-1 text-xs"
                    style={{
                      backgroundColor:
                        row.status === '진행' ? 'rgba(58, 91, 34, 0.12)' : 'var(--muted)',
                      color: row.status === '진행' ? '#3a5b22' : 'var(--foreground)',
                      fontWeight: 500,
                    }}
                  >
                    {row.status}
                  </span>
                </td>
                <td className="px-4 py-4 text-right sm:px-6">
                  <Button type="button" variant="outline" size="sm" onClick={() => openEdit(row)}>
                    수정
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Dialog open={dialogOpen} onOpenChange={handleDialogOpenChange}>
        <DialogContent className="sm:max-w-xl" onOpenAutoFocus={(e) => e.preventDefault()}>
          <DialogHeader>
            <DialogTitle>{formMode === 'create' ? '새 수업 등록' : '수업 수정'}</DialogTitle>
            <DialogDescription>
              수업명은 필수입니다. 저장 후 목록에 바로 반영됩니다.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="grid gap-4">
            <div className="grid gap-2">
              <Label htmlFor="class-name">수업명</Label>
              <Input
                id="class-name"
                value={form.name}
                onChange={(e) => updateField('name', e.target.value)}
                placeholder="예: 중등부 수학 심화"
                required
                autoComplete="off"
              />
            </div>
            <div className="grid gap-2 sm:grid-cols-2 sm:gap-4">
              <div className="grid gap-2">
                <Label htmlFor="class-subject">과목</Label>
                <Input
                  id="class-subject"
                  value={form.subject}
                  onChange={(e) => updateField('subject', e.target.value)}
                  placeholder="수학"
                  autoComplete="off"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="class-target">대상</Label>
                <Input
                  id="class-target"
                  value={form.target}
                  onChange={(e) => updateField('target', e.target.value)}
                  placeholder="중2~3"
                  autoComplete="off"
                />
              </div>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="class-schedule">일정</Label>
              <Input
                id="class-schedule"
                value={form.schedule}
                onChange={(e) => updateField('schedule', e.target.value)}
                placeholder="화·목 16:00–18:00"
                autoComplete="off"
              />
            </div>
            <div className="grid gap-2 sm:grid-cols-2 sm:gap-4">
              <div className="grid gap-2">
                <Label htmlFor="class-headcount">수강 인원</Label>
                <Input
                  id="class-headcount"
                  type="number"
                  min={0}
                  value={form.headcount === 0 ? '' : String(form.headcount)}
                  onChange={(e) => {
                    const v = e.target.value;
                    if (v === '') updateField('headcount', 0);
                    else updateField('headcount', Math.max(0, parseInt(v, 10) || 0));
                  }}
                  placeholder="0"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="class-room">강의실</Label>
                <Input
                  id="class-room"
                  value={form.room}
                  onChange={(e) => updateField('room', e.target.value)}
                  placeholder="제 1 강의실"
                  autoComplete="off"
                />
              </div>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="class-status">상태</Label>
              <select
                id="class-status"
                className={selectClassName}
                value={form.status}
                onChange={(e) => updateField('status', e.target.value as ClassRow['status'])}
              >
                {STATUS_OPTIONS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
            <DialogFooter className="gap-2 sm:gap-0">
              <Button type="button" variant="outline" onClick={() => handleDialogOpenChange(false)}>
                취소
              </Button>
              <Button type="submit">{formMode === 'create' ? '등록' : '저장'}</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </main>
  );
}

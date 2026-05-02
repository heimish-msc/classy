import { useMemo, useState, type FormEvent, type Dispatch, type SetStateAction } from 'react';
import { format } from 'date-fns';
import { ko } from 'date-fns/locale';
import type { CalendarLessonSlot, LessonKind } from '../types/calendarLesson';
import { Calendar } from './ui/calendar';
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

/** 데모: 날짜(yyyy-MM-dd)별 일정 — 실제 연동 시 API 데이터로 교체 */
const LESSONS_BY_DATE: Record<string, CalendarLessonSlot[]> = {
  '2026-05-02': [
    {
      start: '10:00',
      end: '11:30',
      title: '초등부 창의수학 기초',
      place: '박시우 외 6명',
      status: '완료',
      kind: 'schedule',
    },
    {
      start: '14:00',
      end: '15:30',
      title: '중등부 수학 심화 (기하학)',
      place: '김민지 외 4명 · 제 2 강의실',
      status: '진행 중',
      kind: 'schedule',
    },
    {
      start: '16:00',
      end: '18:00',
      title: '고등부 모의고사 기출 풀이',
      place: '이준서 외 12명 · 대강의실 B',
      status: '예정',
      kind: 'schedule',
    },
  ],
};

function sortByStart(a: CalendarLessonSlot, b: CalendarLessonSlot) {
  return a.start.localeCompare(b.start);
}

type CalendarScreenProps = {
  onBack: () => void;
  addedByDate: Record<string, CalendarLessonSlot[]>;
  onAddedByDateChange: Dispatch<SetStateAction<Record<string, CalendarLessonSlot[]>>>;
};

export function CalendarScreen({ onBack, addedByDate, onAddedByDateChange }: CalendarScreenProps) {
  const [selected, setSelected] = useState<Date | undefined>(new Date());

  const [addOpen, setAddOpen] = useState(false);
  const [formKind, setFormKind] = useState<LessonKind>('schedule');
  const [formTitle, setFormTitle] = useState('');
  const [formStart, setFormStart] = useState('09:00');
  const [formEnd, setFormEnd] = useState('10:00');
  const [formPlace, setFormPlace] = useState('');

  const dateKey = selected ? format(selected, 'yyyy-MM-dd') : '';

  const lessons = useMemo(() => {
    if (!dateKey) return [];
    const base = LESSONS_BY_DATE[dateKey] ?? [];
    const added = addedByDate[dateKey] ?? [];
    return [...base, ...added].sort(sortByStart);
  }, [dateKey, addedByDate]);

  const heading = selected
    ? format(selected, 'M월 d일 (EEE)', { locale: ko })
    : '날짜를 선택하세요';

  const openAddDialog = () => {
    setFormKind('schedule');
    setFormTitle('');
    setFormStart('09:00');
    setFormEnd('10:00');
    setFormPlace('');
    setAddOpen(true);
  };

  const handleSubmitAdd = (e: FormEvent) => {
    e.preventDefault();
    if (!selected || !dateKey || !formTitle.trim()) return;

    const next: CalendarLessonSlot = {
      id: `add-${Date.now()}`,
      start: formStart,
      end: formEnd,
      title: formTitle.trim(),
      place: formPlace.trim() || '장소 미정',
      status: '예정',
      kind: formKind,
    };

    onAddedByDateChange((prev) => ({
      ...prev,
      [dateKey]: [...(prev[dateKey] ?? []), next],
    }));
    setAddOpen(false);
  };

  return (
    <div className="h-full min-w-0 overflow-auto rounded-[15px] bg-transparent p-4 sm:p-6 lg:p-8">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <button
            type="button"
            onClick={onBack}
            className="mb-3 text-left text-sm hover:underline"
            style={{ color: '#3a5b22', fontWeight: 500 }}
          >
            ← Dashboard
          </button>
          <h1 className="text-[clamp(1.25rem,3vw,1.75rem)]" style={{ fontWeight: 600, color: 'var(--foreground)' }}>
            수업 캘린더
          </h1>
          <p style={{ color: 'var(--muted-foreground)', marginTop: '0.25rem', fontSize: '0.9375rem' }}>
            날짜를 선택하면 해당 일의 수업 일정을 확인할 수 있습니다
          </p>
        </div>
        <Button
          type="button"
          onClick={openAddDialog}
          disabled={!selected}
          className="shrink-0 border-0 text-white shadow-sm hover:opacity-95"
          style={{ backgroundColor: '#3a5b22' }}
        >
          + 일정 · 보강 추가
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
        <div className="flex justify-center lg:col-span-5">
          <div className="flex w-full max-w-lg flex-col items-center rounded-xl border border-border bg-white p-4 sm:p-5">
            <div className="flex w-full justify-center [&_.rdp]:mx-auto [&_.rdp-months]:justify-center">
              <Calendar
                mode="single"
                selected={selected}
                onSelect={setSelected}
                locale={ko}
                className="mx-auto w-fit max-w-full p-3"
              />
            </div>
          </div>
        </div>

        <div className="min-h-[200px] lg:col-span-7">
          <h2 className="mb-4 text-base font-medium" style={{ color: 'var(--foreground)' }}>
            {heading}
          </h2>
          {lessons.length === 0 ? (
            <div
              className="rounded-xl border border-dashed border-border bg-white/80 p-8 text-center"
              style={{ color: 'var(--muted-foreground)', fontSize: '0.9375rem' }}
            >
              선택한 날짜에 등록된 수업이 없습니다.
            </div>
          ) : (
            <ul className="space-y-3">
              {lessons.map((lesson, i) => (
                <li
                  key={lesson.id ?? `${lesson.start}-${lesson.title}-${i}`}
                  className="rounded-xl border border-border bg-white p-4 sm:p-5"
                >
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                    <div className="flex gap-4">
                      <div className="shrink-0">
                        <p style={{ fontSize: '1.5rem', fontWeight: 500, color: 'var(--foreground)' }}>
                          {lesson.start}
                        </p>
                        <p style={{ fontSize: '0.75rem', color: 'var(--muted-foreground)' }}>
                          ~ {lesson.end}
                        </p>
                      </div>
                      <div>
                        <div className="mb-1 flex flex-wrap items-center gap-2">
                          <h3 style={{ fontSize: '1rem', fontWeight: 500, color: 'var(--foreground)' }}>
                            {lesson.title}
                          </h3>
                          {lesson.kind === 'makeup' && (
                            <span
                              className="rounded-full px-2 py-0.5 text-xs"
                              style={{
                                backgroundColor: 'rgba(255, 152, 0, 0.15)',
                                color: '#E65100',
                                fontWeight: 500,
                              }}
                            >
                              보강
                            </span>
                          )}
                          {lesson.kind === 'schedule' && lesson.id?.startsWith('add-') && (
                            <span
                              className="rounded-full px-2 py-0.5 text-xs"
                              style={{
                                backgroundColor: 'rgba(58, 91, 34, 0.12)',
                                color: '#3a5b22',
                                fontWeight: 500,
                              }}
                            >
                              일정
                            </span>
                          )}
                        </div>
                        <p style={{ fontSize: '0.875rem', color: 'var(--muted-foreground)' }}>{lesson.place}</p>
                      </div>
                    </div>
                    {lesson.status && (
                      <span
                        className="w-fit shrink-0 rounded-full px-3 py-1 text-xs"
                        style={{
                          backgroundColor:
                            lesson.status === '진행 중'
                              ? '#3a5b22'
                              : lesson.status === '예정'
                                ? 'rgba(50, 130, 184, 0.1)'
                                : 'var(--muted)',
                          color:
                            lesson.status === '진행 중'
                              ? 'white'
                              : lesson.status === '예정'
                                ? '#3282B8'
                                : 'var(--foreground)',
                          fontWeight: 500,
                        }}
                      >
                        {lesson.status}
                      </span>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <Dialog open={addOpen} onOpenChange={setAddOpen}>
        <DialogContent className="sm:max-w-md">
          <form onSubmit={handleSubmitAdd}>
            <DialogHeader>
              <DialogTitle>일정 · 보강 추가</DialogTitle>
              <DialogDescription>
                {selected
                  ? `${format(selected, 'yyyy년 M월 d일', { locale: ko })}에 추가됩니다.`
                  : '캘린더에서 날짜를 먼저 선택해 주세요.'}
              </DialogDescription>
            </DialogHeader>

            <div className="grid gap-4 py-2">
              <div className="grid gap-2">
                <Label>유형</Label>
                <div className="flex gap-2">
                  <Button
                    type="button"
                    variant={formKind === 'schedule' ? 'default' : 'outline'}
                    className={formKind === 'schedule' ? 'border-0 text-white' : ''}
                    style={formKind === 'schedule' ? { backgroundColor: '#3a5b22' } : undefined}
                    onClick={() => setFormKind('schedule')}
                  >
                    일정
                  </Button>
                  <Button
                    type="button"
                    variant={formKind === 'makeup' ? 'default' : 'outline'}
                    className={formKind === 'makeup' ? 'border-0 text-white' : ''}
                    style={formKind === 'makeup' ? { backgroundColor: '#3a5b22' } : undefined}
                    onClick={() => setFormKind('makeup')}
                  >
                    보강수업
                  </Button>
                </div>
              </div>

              <div className="grid gap-2">
                <Label htmlFor="cal-lesson-title">제목</Label>
                <Input
                  id="cal-lesson-title"
                  value={formTitle}
                  onChange={(e) => setFormTitle(e.target.value)}
                  placeholder="예: 중등부 영어 문법 보강"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="grid gap-2">
                  <Label htmlFor="cal-start">시작</Label>
                  <Input
                    id="cal-start"
                    type="time"
                    value={formStart}
                    onChange={(e) => setFormStart(e.target.value)}
                    required
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="cal-end">종료</Label>
                  <Input
                    id="cal-end"
                    type="time"
                    value={formEnd}
                    onChange={(e) => setFormEnd(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="grid gap-2">
                <Label htmlFor="cal-place">장소 · 비고</Label>
                <Input
                  id="cal-place"
                  value={formPlace}
                  onChange={(e) => setFormPlace(e.target.value)}
                  placeholder="강의실, 학생명 등"
                />
              </div>
            </div>

            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setAddOpen(false)}>
                취소
              </Button>
              <Button
                type="submit"
                disabled={!selected || !formTitle.trim()}
                className="border-0 text-white"
                style={{ backgroundColor: '#3a5b22' }}
              >
                추가하기
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}

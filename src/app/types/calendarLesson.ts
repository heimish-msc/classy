export type LessonKind = 'schedule' | 'makeup';

export type CalendarLessonSlot = {
  id?: string;
  start: string;
  end: string;
  title: string;
  place: string;
  status?: '진행 중' | '예정' | '완료';
  kind?: LessonKind;
};

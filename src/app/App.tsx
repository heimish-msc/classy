import { useState, useEffect } from 'react';
import img23X1 from "../imports/Desktop1/4df93db4eecd269473b3a78352abe3f0dcb8c3fa.png";
import img83X1 from "../imports/Desktop1/bea9bcb3fa5a1190baa7222e96efc0486df5fc79.png";
import img73X1 from "../imports/Desktop1/98f5e29d641d558f9f3fab7dcd248684e7eb15a0.png";
import img63X1 from "../imports/Desktop1/0d9e81de60cd3b412025221df60d307c7756fef5.png";
import img33X1 from "../imports/Desktop1/09395b0ed8d3f327409fda43058a4580547bea2c.png";
import img43X1 from "../imports/Desktop1/bdc2a84e650bddb0af790f703a8d2854b88f0980.png";
import logo1 from "../imports/logo1.png";
import { DashboardHome } from './components/DashboardHome';
import { StudentsPanel, type StudentsSubView } from './components/StudentsPanel';
import { StudentDetail } from './components/StudentDetail';
import { ClassDetail } from './components/ClassDetail';
import type { ClassRow } from './components/ClassManagementPage';
import { ReportCreate } from './components/ReportCreate';
import { MarketingContent } from './components/MarketingContent';
import { LoginPage } from './components/LoginPage';
import { CalendarScreen } from './components/CalendarScreen';
import type { CalendarLessonSlot } from './types/calendarLesson';

const CALENDAR_ADDED_STORAGE_KEY = 'classy-calendar-added-v1';

function readCalendarAddedFromStorage(): Record<string, CalendarLessonSlot[]> {
  try {
    const raw = localStorage.getItem(CALENDAR_ADDED_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
      return parsed as Record<string, CalendarLessonSlot[]>;
    }
  } catch {
    /* ignore */
  }
  return {};
}

type Student = {
  name: string;
  grade: string;
  subject: string;
  parent: string;
};

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  type MainTab = 'home' | 'students' | 'reports' | 'marketing' | 'calendar';
  const [activeTab, setActiveTab] = useState<MainTab>('home');
  const [studentsSubView, setStudentsSubView] = useState<StudentsSubView>('student-list');
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [selectedClass, setSelectedClass] = useState<ClassRow | null>(null);
  const [calendarAddedByDate, setCalendarAddedByDate] = useState<
    Record<string, CalendarLessonSlot[]>
  >(() => readCalendarAddedFromStorage());

  useEffect(() => {
    try {
      localStorage.setItem(CALENDAR_ADDED_STORAGE_KEY, JSON.stringify(calendarAddedByDate));
    } catch {
      /* ignore quota / private mode */
    }
  }, [calendarAddedByDate]);

  const handleLogin = (email: string, password: string) => {
    console.log('Login:', email, password);
    setIsLoggedIn(true);
  };

  if (!isLoggedIn) {
    return <LoginPage onLogin={handleLogin} />;
  }

  /** 홈 슬라이스(img43)는 자체가 #F5F3EF 톤이라 밝기/채도 필터를 씌우지 않음 */
  const tabImageClass = (tab: string) =>
    activeTab === tab && !selectedStudent && !selectedClass && tab !== 'home'
      ? 'brightness-110 saturate-110'
      : '';

  const handleTabClick = (tab: MainTab) => {
    setActiveTab(tab);
    setSelectedStudent(null);
    setSelectedClass(null);
  };

  return (
    <div
      className="relative min-h-screen overflow-x-auto bg-white"
      data-name="Desktop - 1"
    >
      <div className="relative mx-auto min-h-[902px] min-w-[1280px]">
        {/* 전체 배경 */}
        <div
          className="absolute left-0 top-0 h-[902px] w-full"
          data-name="자산 2@3x 1"
        >
          <img
            alt=""
            className="pointer-events-none absolute inset-0 size-full max-w-none object-cover object-top"
            src={img23X1}
          />
        </div>

        {/* Reports Tab — Figma: 자산 8@3x 1 (이미지만; 라벨은 별도 레이어) */}
        <button
          type="button"
          onClick={() => handleTabClick('reports')}
          className="absolute left-[435px] top-[51px] z-30 h-[54px] w-[188px] cursor-pointer border-0 bg-transparent p-0 ring-0 outline-none focus-visible:ring-2 focus-visible:ring-white/50"
          data-name="자산 8@3x 1"
        >
          <img
            alt=""
            className={`pointer-events-none absolute inset-0 size-full max-w-none object-cover ${tabImageClass('reports')}`}
            src={img83X1}
          />
        </button>

        {/* Marketing Tab — Figma: 자산 7@3x 1 */}
        <button
          type="button"
          onClick={() => handleTabClick('marketing')}
          className="absolute left-[623px] top-[51px] z-30 h-[54px] w-[187px] cursor-pointer border-0 bg-transparent p-0 ring-0 outline-none focus-visible:ring-2 focus-visible:ring-white/50"
          data-name="자산 7@3x 1"
        >
          <img
            alt=""
            className={`pointer-events-none absolute inset-0 size-full max-w-none object-cover ${tabImageClass('marketing')}`}
            src={img73X1}
          />
        </button>

        {/* Students Tab — Figma: 자산 6@3x 1 */}
        <button
          type="button"
          onClick={() => handleTabClick('students')}
          className="absolute left-[248px] top-[51px] z-30 h-[54px] w-[187px] cursor-pointer border-0 bg-transparent p-0 font-['Noto_Sans_KR',sans-serif] ring-0 outline-none focus-visible:ring-2 focus-visible:ring-white/50"
          data-name="자산 6@3x 1"
        >
          <img
            alt=""
            className={`pointer-events-none absolute inset-0 size-full max-w-none object-cover ${tabImageClass('students')}`}
            src={img63X1}
          />
        </button>

        {/* 메인 패널 배경 — LoginPage와 동일하게 모서리 clip */}
        <div
          className="pointer-events-none absolute left-[27px] top-[101px] z-[1] h-[769px] w-[calc(100%-54px)] max-w-[1388px] overflow-hidden rounded-[15px]"
          data-name="자산 3@3x 1"
        >
          <img
            alt=""
            className="pointer-events-none absolute inset-0 size-full max-w-none object-cover"
            src={img33X1}
          />
        </div>

        {/* Home / Classy Tab — 자산 4@3x 1 (이미지 자체가 #F5F3EF, CSS 배경 없이 그대로) */}
        <button
          type="button"
          onClick={() => handleTabClick('home')}
          className="absolute left-[61px] top-[51px] z-30 h-[54px] w-[187px] cursor-pointer border-0 bg-transparent p-0 ring-0 outline-none focus-visible:ring-2 focus-visible:ring-white/50"
          data-name="자산 4@3x 1"
        >
          <img
            alt=""
            className="pointer-events-none absolute inset-0 size-full max-w-none object-cover"
            src={img43X1}
          />
        </button>

        {/* Logo — Figma: logo1 1 */}
        <button
          type="button"
          onClick={() => handleTabClick('home')}
          className="absolute left-[68px] top-[-5px] z-40 size-[166px] cursor-pointer border-0 bg-transparent p-0 shadow-none ring-0 outline-none focus-visible:ring-2 focus-visible:ring-white/50"
          data-name="logo1 1"
        >
          <img
            alt="Classy"
            className="pointer-events-none absolute inset-0 size-full max-w-none object-cover"
            src={logo1}
          />
        </button>

        {/* 탭 라벨 — Figma Desktop1.tsx와 동일(별도 절대 배치, text-white, 클릭은 탭 버튼으로 전달) */}
        <div className="pointer-events-none absolute left-[341.5px] top-[77.5px] z-[35] flex h-[31px] w-[127px] -translate-x-1/2 -translate-y-1/2 flex-col justify-center text-center font-['Iosevka_Charon_Mono:Regular',sans-serif] text-[18px] not-italic leading-[0] text-white">
          <p className="leading-[normal]">Students</p>
        </div>
        <div className="pointer-events-none absolute left-[528.5px] top-[77.5px] z-[35] flex h-[31px] w-[127px] -translate-x-1/2 -translate-y-1/2 flex-col justify-center text-center font-['Iosevka_Charon_Mono:Regular',sans-serif] text-[18px] not-italic leading-[0] text-white">
          <p className="leading-[normal]">Class Report</p>
        </div>
        <div className="pointer-events-none absolute left-[721.5px] top-[77.5px] z-[35] flex h-[31px] w-[127px] -translate-x-1/2 -translate-y-1/2 flex-col justify-center text-center font-['Iosevka_Charon_Mono:Regular',sans-serif] text-[18px] not-italic leading-[0] text-white">
          <p className="leading-[normal]">Marketing</p>
        </div>

        {/* 콘텐츠 영역 — z-30 탭바보다 위(라벨 z-35·로고 z-40은 유지) */}
        <div
          className={`absolute left-[27px] top-[101px] h-[769px] w-[calc(100%-54px)] max-w-[1388px] overflow-auto rounded-[15px] ${
            activeTab === 'students' ? 'z-[42]' : 'z-[32]'
          }`}
        >
          {selectedStudent ? (
            <StudentDetail
              student={selectedStudent}
              onBack={() => setSelectedStudent(null)}
            />
          ) : selectedClass ? (
            <ClassDetail classRow={selectedClass} onBack={() => setSelectedClass(null)} />
          ) : (
            <>
              {activeTab === 'home' && (
                <DashboardHome
                  onNavigateToTab={handleTabClick}
                  calendarAddedByDate={calendarAddedByDate}
                />
              )}
              {activeTab === 'students' && (
                <StudentsPanel
                  subView={studentsSubView}
                  onSubViewChange={setStudentsSubView}
                  onSelectStudent={(s) => {
                    setSelectedClass(null);
                    setSelectedStudent(s);
                  }}
                  onSelectClass={(c) => {
                    setSelectedStudent(null);
                    setSelectedClass(c);
                  }}
                />
              )}
              {activeTab === 'reports' && <ReportCreate />}
              {activeTab === 'marketing' && <MarketingContent />}
              {activeTab === 'calendar' && (
                <CalendarScreen
                  onBack={() => handleTabClick('home')}
                  addedByDate={calendarAddedByDate}
                  onAddedByDateChange={setCalendarAddedByDate}
                />
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
import { StudentList } from './StudentList';
import { ClassManagementPage, type ClassRow } from './ClassManagementPage';

export type StudentsSubView = 'student-list' | 'class-management';

type StudentOption = {
  name: string;
  grade: string;
  subject: string;
  parent: string;
};

type StudentsPanelProps = {
  subView: StudentsSubView;
  onSubViewChange: (view: StudentsSubView) => void;
  onSelectStudent: (student: StudentOption) => void;
  onSelectClass: (classRow: ClassRow) => void;
};

const navButtonClass =
  'rounded-lg px-4 py-2 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3a5b22]/40 sm:px-5 sm:text-base';

export function StudentsPanel({
  subView,
  onSubViewChange,
  onSelectStudent,
  onSelectClass,
}: StudentsPanelProps) {
  return (
    <div className="h-full min-w-0 overflow-auto rounded-[15px] bg-transparent p-4 sm:p-6 lg:p-8">
      <nav
        className="mb-6 flex flex-wrap gap-2 border-b border-border pb-4"
        aria-label="Students 하위 메뉴"
      >
        <button
          type="button"
          aria-current={subView === 'student-list' ? 'page' : undefined}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            onSubViewChange('student-list');
          }}
          className={navButtonClass}
          style={{
            fontWeight: 500,
            ...(subView === 'student-list'
              ? { backgroundColor: '#3a5b22', color: 'white' }
              : {
                  backgroundColor: 'transparent',
                  color: 'var(--foreground)',
                  border: '1px solid var(--border)',
                }),
          }}
        >
          학생 관리
        </button>
        <button
          type="button"
          aria-current={subView === 'class-management' ? 'page' : undefined}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            onSubViewChange('class-management');
          }}
          className={navButtonClass}
          style={{
            fontWeight: 500,
            ...(subView === 'class-management'
              ? { backgroundColor: '#3a5b22', color: 'white' }
              : {
                  backgroundColor: 'transparent',
                  color: 'var(--foreground)',
                  border: '1px solid var(--border)',
                }),
          }}
        >
          수업 관리
        </button>
      </nav>

      <div className="min-w-0">
        {subView === 'student-list' && <StudentList onSelectStudent={onSelectStudent} />}
        {subView === 'class-management' && <ClassManagementPage onSelectClass={onSelectClass} />}
      </div>
    </div>
  );
}

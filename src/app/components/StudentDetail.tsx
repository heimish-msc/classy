import { useState } from 'react';

interface StudentDetailProps {
  student: {
    name: string;
    grade: string;
    subject: string;
    parent: string;
  };
  onBack: () => void;
}

export function StudentDetail({ student, onBack }: StudentDetailProps) {
  const [activeTab, setActiveTab] = useState('records');
  const [isEditingInfo, setIsEditingInfo] = useState(false);
  const [editedInfo, setEditedInfo] = useState({
    ...student,
    schedule: '',
    startDate: ''
  });

  const studentInfo = editedInfo;

  const grades = ['초1', '초2', '초3', '초4', '초5', '초6', '중1', '중2', '중3', '고1', '고2', '고3'];
  const subjects = ['수학', '영어', '국어', '과학', '사회', '물리', '화학', '생물', '지구과학'];

  const handleSaveInfo = () => {
    setIsEditingInfo(false);
  };

  const handleCancelEdit = () => {
    setEditedInfo({
      ...student,
      schedule: '',
      startDate: ''
    });
    setIsEditingInfo(false);
  };

  const [lessonRecords, setLessonRecords] = useState([
    {
      date: '2024-05-02',
      content: '2차 함수의 그래프 그리기 및 최댓값/최솟값 구하기',
      homework: '교재 p.45-48 문제 풀이',
      nextPlan: '이차방정식 응용 문제',
      attitude: '적극적',
      understanding: '90%',
      homeworkRate: '100%',
      improvements: '도형 문제 해결 속도 향상',
      weaknesses: '복잡한 계산 실수 발생',
      nextGoal: '계산 정확도 높이기'
    },
    {
      date: '2024-04-30',
      content: '2차 함수의 기본 개념 및 표준형',
      homework: '교재 p.40-43 문제 풀이',
      nextPlan: '2차 함수 그래프 심화',
      attitude: '집중력 있음',
      understanding: '85%',
      homeworkRate: '100%',
      improvements: '개념 이해도 상승',
      weaknesses: '그래프 해석 연습 필요',
      nextGoal: '그래프 완벽 이해'
    }
  ]);

  const [assignments, setAssignments] = useState([
    { title: '교재 p.45-48 문제 풀이', dueDate: '2024-05-04', status: '진행중' },
    { title: '교재 p.40-43 문제 풀이', dueDate: '2024-05-02', status: '완료' },
    { title: '오답노트 정리', dueDate: '2024-04-28', status: '완료' }
  ]);

  const [attendance, setAttendance] = useState([
    { date: '2024-05-02', status: '출석', type: '정규', makeup: '' },
    { date: '2024-04-30', status: '출석', type: '정규', makeup: '' },
    { date: '2024-04-27', status: '결석', type: '정규', makeup: '2024-04-29 보강완료' },
    { date: '2024-04-25', status: '출석', type: '정규', makeup: '' }
  ]);

  const [isAddingRecord, setIsAddingRecord] = useState(false);
  const [isAddingAssignment, setIsAddingAssignment] = useState(false);
  const [isAddingAttendance, setIsAddingAttendance] = useState(false);

  const handleAddRecord = () => {
    const newRecord = {
      date: new Date().toISOString().split('T')[0],
      content: '',
      homework: '',
      nextPlan: '',
      attitude: '',
      understanding: '',
      homeworkRate: '',
      improvements: '',
      weaknesses: '',
      nextGoal: ''
    };
    setLessonRecords([newRecord, ...lessonRecords]);
    setIsAddingRecord(false);
  };

  const handleAddAssignment = () => {
    const newAssignment = {
      title: '새 과제',
      dueDate: new Date().toISOString().split('T')[0],
      status: '진행중'
    };
    setAssignments([newAssignment, ...assignments]);
    setIsAddingAssignment(false);
  };

  const handleAddAttendance = () => {
    const newAttendance = {
      date: new Date().toISOString().split('T')[0],
      status: '출석',
      type: '정규',
      makeup: ''
    };
    setAttendance([newAttendance, ...attendance]);
    setIsAddingAttendance(false);
  };

  return (
    <div className="h-full min-w-0 overflow-auto rounded-[15px] bg-transparent p-4 sm:p-6 lg:p-8">
      <div className="mb-6">
        <button
          onClick={onBack}
          className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-white/50 transition-colors mb-4"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          <span style={{ fontWeight: 500 }}>뒤로가기</span>
        </button>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-secondary">
            <span style={{ fontWeight: 500, fontSize: '1.5rem', color: '#ffffff' }}>
              {student.name[0]}
            </span>
          </div>
          <div>
            <h1 style={{ fontSize: '2rem', fontWeight: 600, marginBottom: '0.5rem' }}>
              {student.name}
            </h1>
            <div className="flex items-center gap-3">
              <span style={{ color: 'var(--muted-foreground)' }}>{student.grade}</span>
              <span style={{ color: 'var(--muted-foreground)' }}>·</span>
              <span
                className="px-3 py-1 rounded-full text-xs"
                style={{
                  backgroundColor: 'rgba(50, 130, 184, 0.1)',
                  color: 'var(--color-brand-teal)',
                  fontWeight: 500
                }}
              >
                {student.subject}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="bg-white rounded-xl p-4 border border-border sm:p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 style={{ fontSize: '1.25rem', fontWeight: 500 }}>학생 정보</h2>
            {!isEditingInfo ? (
              <button
                onClick={() => setIsEditingInfo(true)}
                className="p-2 rounded-lg hover:bg-muted transition-colors"
                title="수정"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
              </button>
            ) : (
              <div className="flex gap-2">
                <button
                  onClick={handleSaveInfo}
                  className="px-3 py-2 rounded-lg transition-colors"
                  style={{
                    backgroundColor: 'var(--color-brand-green)',
                    color: 'white',
                    fontWeight: 500,
                    fontSize: '0.875rem'
                  }}
                >
                  저장
                </button>
                <button
                  onClick={handleCancelEdit}
                  className="px-3 py-2 rounded-lg border border-border hover:bg-muted transition-colors"
                  style={{ fontSize: '0.875rem' }}
                >
                  취소
                </button>
              </div>
            )}
          </div>

          <div className="space-y-4">
            <div>
              <p style={{ fontSize: '0.875rem', color: 'var(--muted-foreground)', marginBottom: '0.5rem' }}>
                이름
              </p>
              {isEditingInfo ? (
                <input
                  type="text"
                  value={editedInfo.name}
                  onChange={(e) => setEditedInfo({ ...editedInfo, name: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-border bg-background"
                  style={{ fontWeight: 500 }}
                />
              ) : (
                <p style={{ fontWeight: 500 }}>{studentInfo.name}</p>
              )}
            </div>

            <div>
              <p style={{ fontSize: '0.875rem', color: 'var(--muted-foreground)', marginBottom: '0.5rem' }}>
                학년
              </p>
              {isEditingInfo ? (
                <select
                  value={editedInfo.grade}
                  onChange={(e) => setEditedInfo({ ...editedInfo, grade: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-border bg-background"
                >
                  {grades.map((grade) => (
                    <option key={grade} value={grade}>{grade}</option>
                  ))}
                </select>
              ) : (
                <p style={{ fontWeight: 500 }}>{studentInfo.grade}</p>
              )}
            </div>

            <div>
              <p style={{ fontSize: '0.875rem', color: 'var(--muted-foreground)', marginBottom: '0.5rem' }}>
                과목
              </p>
              {isEditingInfo ? (
                <select
                  value={editedInfo.subject}
                  onChange={(e) => setEditedInfo({ ...editedInfo, subject: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-border bg-background"
                >
                  {subjects.map((subject) => (
                    <option key={subject} value={subject}>{subject}</option>
                  ))}
                </select>
              ) : (
                <p style={{ fontWeight: 500 }}>{studentInfo.subject}</p>
              )}
            </div>

            <div>
              <p style={{ fontSize: '0.875rem', color: 'var(--muted-foreground)', marginBottom: '0.5rem' }}>
                학부모 연락처
              </p>
              {isEditingInfo ? (
                <input
                  type="tel"
                  value={editedInfo.parent}
                  onChange={(e) => setEditedInfo({ ...editedInfo, parent: e.target.value })}
                  placeholder="010-0000-0000"
                  className="w-full px-3 py-2 rounded-lg border border-border bg-background"
                />
              ) : (
                <p style={{ fontWeight: 500, color: studentInfo.parent ? 'inherit' : 'var(--muted-foreground)' }}>
                  {studentInfo.parent || '등록 안 됨'}
                </p>
              )}
            </div>

            <div>
              <p style={{ fontSize: '0.875rem', color: 'var(--muted-foreground)', marginBottom: '0.5rem' }}>
                수업 일정
              </p>
              {isEditingInfo ? (
                <input
                  type="text"
                  value={editedInfo.schedule}
                  onChange={(e) => setEditedInfo({ ...editedInfo, schedule: e.target.value })}
                  placeholder="예: 매주 월, 수 14:00-15:30"
                  className="w-full px-3 py-2 rounded-lg border border-border bg-background"
                />
              ) : (
                <p style={{ fontWeight: 500, color: studentInfo.schedule ? 'inherit' : 'var(--muted-foreground)' }}>
                  {studentInfo.schedule || '등록 안 됨'}
                </p>
              )}
            </div>

            <div>
              <p style={{ fontSize: '0.875rem', color: 'var(--muted-foreground)', marginBottom: '0.5rem' }}>
                수강 시작일
              </p>
              {isEditingInfo ? (
                <input
                  type="date"
                  value={editedInfo.startDate}
                  onChange={(e) => setEditedInfo({ ...editedInfo, startDate: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-border bg-background"
                />
              ) : (
                <p style={{ fontWeight: 500, color: studentInfo.startDate ? 'inherit' : 'var(--muted-foreground)' }}>
                  {studentInfo.startDate || '등록 안 됨'}
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-4 border border-border sm:p-6 lg:col-span-2">
          <div className="mb-6 flex flex-col gap-4 border-b border-border sm:flex-row sm:items-start sm:justify-between">
            <div className="flex min-w-0 flex-wrap gap-1 sm:gap-2">
              {[
                { id: 'records', label: '수업 기록' },
                { id: 'assignments', label: '과제' },
                { id: 'attendance', label: '출결/보강' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3 py-2 text-sm transition-all sm:px-6 sm:py-3 sm:text-base ${
                    activeTab === tab.id
                      ? 'border-b-2 border-primary font-medium'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            <button
              onClick={() => {
                if (activeTab === 'records') handleAddRecord();
                else if (activeTab === 'assignments') handleAddAssignment();
                else if (activeTab === 'attendance') handleAddAttendance();
              }}
              className="mb-1 flex shrink-0 items-center gap-2 self-start rounded-lg px-4 py-2 transition-opacity hover:opacity-80 sm:mb-3"
              style={{ backgroundColor: 'var(--color-brand-teal)', color: 'white', fontWeight: 500, fontSize: '0.875rem' }}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              {activeTab === 'records' && '수업 기록 추가'}
              {activeTab === 'assignments' && '과제 추가'}
              {activeTab === 'attendance' && '출결 기록 추가'}
            </button>
          </div>

          <div className="overflow-auto" style={{ maxHeight: 'min(600px, 65vh)' }}>
            {activeTab === 'records' && (
              <div className="space-y-6">
                {lessonRecords.map((record, index) => (
                  <div key={index} className="border border-border rounded-lg p-5">
                    <div className="flex items-center justify-between mb-4">
                      <h3 style={{ fontSize: '1.125rem', fontWeight: 500 }}>{record.date}</h3>
                      <span
                        className="px-3 py-1 rounded-full text-xs"
                        style={{
                          backgroundColor: 'rgba(76, 175, 80, 0.1)',
                          color: 'var(--color-brand-green)',
                          fontWeight: 500
                        }}
                      >
                        완료
                      </span>
                    </div>

                    <div className="space-y-3 mb-4">
                      <div>
                        <p style={{ fontSize: '0.875rem', color: 'var(--muted-foreground)', marginBottom: '0.25rem' }}>
                          수업 내용
                        </p>
                        <p>{record.content}</p>
                      </div>

                      <div>
                        <p style={{ fontSize: '0.875rem', color: 'var(--muted-foreground)', marginBottom: '0.25rem' }}>
                          숙제
                        </p>
                        <p>{record.homework}</p>
                      </div>

                      <div>
                        <p style={{ fontSize: '0.875rem', color: 'var(--muted-foreground)', marginBottom: '0.25rem' }}>
                          다음 수업 계획
                        </p>
                        <p>{record.nextPlan}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
                      <div className="bg-muted/30 rounded-lg p-3">
                        <p style={{ fontSize: '0.75rem', color: 'var(--muted-foreground)', marginBottom: '0.25rem' }}>
                          학습 태도
                        </p>
                        <p style={{ fontWeight: 500 }}>{record.attitude}</p>
                      </div>

                      <div className="bg-muted/30 rounded-lg p-3">
                        <p style={{ fontSize: '0.75rem', color: 'var(--muted-foreground)', marginBottom: '0.25rem' }}>
                          이해도
                        </p>
                        <p style={{ fontWeight: 500 }}>{record.understanding}</p>
                      </div>

                      <div className="bg-muted/30 rounded-lg p-3">
                        <p style={{ fontSize: '0.75rem', color: 'var(--muted-foreground)', marginBottom: '0.25rem' }}>
                          과제 수행률
                        </p>
                        <p style={{ fontWeight: 500 }}>{record.homeworkRate}</p>
                      </div>

                      <div className="bg-muted/30 rounded-lg p-3">
                        <p style={{ fontSize: '0.75rem', color: 'var(--muted-foreground)', marginBottom: '0.25rem' }}>
                          개선점
                        </p>
                        <p style={{ fontSize: '0.875rem' }}>{record.improvements}</p>
                      </div>

                      <div className="bg-muted/30 rounded-lg p-3">
                        <p style={{ fontSize: '0.75rem', color: 'var(--muted-foreground)', marginBottom: '0.25rem' }}>
                          보완점
                        </p>
                        <p style={{ fontSize: '0.875rem' }}>{record.weaknesses}</p>
                      </div>

                      <div className="bg-muted/30 rounded-lg p-3">
                        <p style={{ fontSize: '0.75rem', color: 'var(--muted-foreground)', marginBottom: '0.25rem' }}>
                          다음 목표
                        </p>
                        <p style={{ fontSize: '0.875rem' }}>{record.nextGoal}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'assignments' && (
              <div className="space-y-3">
                {assignments.map((assignment, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border border-border rounded-lg">
                    <div>
                      <p style={{ fontWeight: 500, marginBottom: '0.25rem' }}>{assignment.title}</p>
                      <p style={{ fontSize: '0.875rem', color: 'var(--muted-foreground)' }}>
                        마감일: {assignment.dueDate}
                      </p>
                    </div>
                    <span
                      className="px-3 py-1 rounded-full text-xs"
                      style={{
                        backgroundColor:
                          assignment.status === '완료'
                            ? 'rgba(76, 175, 80, 0.1)'
                            : 'rgba(255, 152, 0, 0.1)',
                        color:
                          assignment.status === '완료'
                            ? 'var(--color-brand-green)'
                            : 'var(--color-brand-orange)',
                        fontWeight: 500
                      }}
                    >
                      {assignment.status}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'attendance' && (
              <div className="space-y-3">
                {attendance.map((record, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border border-border rounded-lg">
                    <div>
                      <p style={{ fontWeight: 500, marginBottom: '0.25rem' }}>{record.date}</p>
                      <div className="flex items-center gap-2">
                        <p style={{ fontSize: '0.875rem', color: 'var(--muted-foreground)' }}>
                          {record.type}
                        </p>
                        {record.makeup && record.makeup.trim() && (
                          <>
                            <span style={{ color: 'var(--muted-foreground)' }}>·</span>
                            <p style={{ fontSize: '0.875rem', color: 'var(--color-brand-green)' }}>
                              {record.makeup}
                            </p>
                          </>
                        )}
                      </div>
                    </div>
                    <span
                      className="px-3 py-1 rounded-full text-xs"
                      style={{
                        backgroundColor:
                          record.status === '출석'
                            ? 'rgba(76, 175, 80, 0.1)'
                            : 'rgba(244, 67, 54, 0.1)',
                        color:
                          record.status === '출석'
                            ? 'var(--color-brand-green)'
                            : '#F44336',
                        fontWeight: 500
                      }}
                    >
                      {record.status}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

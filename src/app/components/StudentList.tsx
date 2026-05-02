import { useState } from 'react';

interface StudentListProps {
  onSelectStudent: (student: { name: string; grade: string; subject: string; parent: string }) => void;
}

export function StudentList({ onSelectStudent }: StudentListProps) {
  const [students, setStudents] = useState([
    { name: '김민준', grade: '중1', subject: '수학', lastLesson: '2024-05-01', parent: '010-1234-5678' },
    { name: '이서연', grade: '중2', subject: '영어', lastLesson: '2024-05-02', parent: '' },
    { name: '박지호', grade: '중3', subject: '과학', lastLesson: '2024-04-30', parent: '010-3456-7890' },
    { name: '최수아', grade: '고1', subject: '국어', lastLesson: '2024-05-01', parent: '' },
    { name: '정예준', grade: '중1', subject: '수학', lastLesson: '2024-05-02', parent: '010-5678-9012' },
    { name: '강하은', grade: '중2', subject: '영어', lastLesson: '2024-04-29', parent: '' }
  ]);

  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [editingData, setEditingData] = useState<{ name: string; grade: string; subject: string } | null>(null);
  const [isAddingNew, setIsAddingNew] = useState(false);
  const [newStudentData, setNewStudentData] = useState<{ name: string; grade: string; subject: string }>({
    name: '',
    grade: '중1',
    subject: '수학'
  });

  const grades = ['초1', '초2', '초3', '초4', '초5', '초6', '중1', '중2', '중3', '고1', '고2', '고3'];
  const subjects = ['수학', '영어', '국어', '과학', '사회', '물리', '화학', '생물', '지구과학'];

  const handleEdit = (index: number) => {
    setEditingIndex(index);
    setEditingData({
      name: students[index].name,
      grade: students[index].grade,
      subject: students[index].subject
    });
  };

  const handleSave = (index: number) => {
    if (editingData) {
      const updatedStudents = [...students];
      updatedStudents[index] = {
        ...updatedStudents[index],
        ...editingData
      };
      setStudents(updatedStudents);
    }
    setEditingIndex(null);
    setEditingData(null);
  };

  const handleCancel = () => {
    setEditingIndex(null);
    setEditingData(null);
  };

  const handleAddNew = () => {
    setIsAddingNew(true);
    setNewStudentData({ name: '', grade: '중1', subject: '수학' });
  };

  const handleSaveNew = () => {
    if (newStudentData.name.trim()) {
      const newStudent = {
        ...newStudentData,
        lastLesson: new Date().toISOString().split('T')[0],
        parent: ''
      };
      setStudents([newStudent, ...students]);
      setIsAddingNew(false);
      setNewStudentData({ name: '', grade: '중1', subject: '수학' });
    }
  };

  const handleCancelNew = () => {
    setIsAddingNew(false);
    setNewStudentData({ name: '', grade: '중1', subject: '수학' });
  };

  return (
    <div className="h-full min-w-0 bg-transparent">
      <div className="mb-6 flex flex-col gap-4 sm:mb-8 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0">
          <h1 className="text-[clamp(1.5rem,4vw,2rem)]" style={{ fontWeight: 600, marginBottom: '0.5rem' }}>학생 관리</h1>
          <p className="text-sm sm:text-base" style={{ color: 'var(--muted-foreground)' }}>총 {students.length}명의 학생을 관리하고 있습니다</p>
        </div>
        <button
          type="button"
          onClick={handleAddNew}
          className="flex shrink-0 items-center justify-center gap-2 rounded-[15px] border-2 border-[#3a5b22] bg-transparent px-4 py-2.5 text-[#3a5b22] shadow-sm transition-colors hover:bg-[#3a5b22]/10 sm:px-5"
          style={{ fontWeight: 500 }}
        >
          <svg className="h-5 w-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          새 학생 추가
        </button>
      </div>

      <div className="overflow-x-auto rounded-xl border border-border bg-white">
        <table className="w-full min-w-[520px]">
          <thead style={{ backgroundColor: 'var(--muted)' }}>
            <tr>
              <th className="px-6 py-4 text-left" style={{ fontWeight: 500, fontSize: '0.875rem' }}>
                이름
              </th>
              <th className="px-6 py-4 text-left" style={{ fontWeight: 500, fontSize: '0.875rem' }}>
                학년
              </th>
              <th className="px-6 py-4 text-left" style={{ fontWeight: 500, fontSize: '0.875rem' }}>
                과목
              </th>
              <th className="px-6 py-4 text-left" style={{ fontWeight: 500, fontSize: '0.875rem' }}>
                작업
              </th>
            </tr>
          </thead>
          <tbody>
            {isAddingNew && (
              <tr className="border-t border-border bg-blue-50/50">
                <td className="px-6 py-4">
                  <input
                    type="text"
                    value={newStudentData.name}
                    onChange={(e) => setNewStudentData({ ...newStudentData, name: e.target.value })}
                    placeholder="학생 이름 입력"
                    className="px-3 py-2 rounded-lg border border-border bg-white"
                    style={{ fontWeight: 500 }}
                    autoFocus
                  />
                </td>
                <td className="px-6 py-4">
                  <select
                    value={newStudentData.grade}
                    onChange={(e) => setNewStudentData({ ...newStudentData, grade: e.target.value })}
                    className="px-3 py-2 rounded-lg border border-border bg-white"
                  >
                    {grades.map((grade) => (
                      <option key={grade} value={grade}>{grade}</option>
                    ))}
                  </select>
                </td>
                <td className="px-6 py-4">
                  <select
                    value={newStudentData.subject}
                    onChange={(e) => setNewStudentData({ ...newStudentData, subject: e.target.value })}
                    className="px-3 py-2 rounded-lg border border-border bg-white"
                  >
                    {subjects.map((subject) => (
                      <option key={subject} value={subject}>{subject}</option>
                    ))}
                  </select>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={handleSaveNew}
                      className="px-3 py-2 rounded-lg transition-colors"
                      style={{
                        backgroundColor: 'var(--color-brand-green)',
                        color: 'white',
                        fontWeight: 500
                      }}
                      title="저장"
                    >
                      저장
                    </button>
                    <button
                      onClick={handleCancelNew}
                      className="px-3 py-2 rounded-lg border border-border hover:bg-muted transition-colors"
                      title="취소"
                    >
                      취소
                    </button>
                  </div>
                </td>
              </tr>
            )}
            {students.map((student, index) => (
              <tr key={index} className="border-t border-border hover:bg-muted/20 transition-colors">
                <td className="px-6 py-4">
                  {editingIndex === index ? (
                    <input
                      type="text"
                      value={editingData?.name || ''}
                      onChange={(e) => setEditingData({ ...editingData!, name: e.target.value })}
                      className="px-3 py-2 rounded-lg border border-border bg-background"
                      style={{ fontWeight: 500 }}
                    />
                  ) : (
                    <button
                      onClick={() => onSelectStudent(student)}
                      className="flex items-center gap-3 hover:opacity-70 transition-opacity"
                    >
                      <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center">
                        <span style={{ fontWeight: 500, fontSize: '0.875rem', color: '#ffffff' }}>
                          {student.name[0]}
                        </span>
                      </div>
                      <span style={{ fontWeight: 500 }}>{student.name}</span>
                    </button>
                  )}
                </td>
                <td className="px-6 py-4">
                  {editingIndex === index ? (
                    <select
                      value={editingData?.grade || ''}
                      onChange={(e) => setEditingData({ ...editingData!, grade: e.target.value })}
                      className="px-3 py-2 rounded-lg border border-border bg-background"
                    >
                      {grades.map((grade) => (
                        <option key={grade} value={grade}>{grade}</option>
                      ))}
                    </select>
                  ) : (
                    student.grade
                  )}
                </td>
                <td className="px-6 py-4">
                  {editingIndex === index ? (
                    <select
                      value={editingData?.subject || ''}
                      onChange={(e) => setEditingData({ ...editingData!, subject: e.target.value })}
                      className="px-3 py-2 rounded-lg border border-border bg-background"
                    >
                      {subjects.map((subject) => (
                        <option key={subject} value={subject}>{subject}</option>
                      ))}
                    </select>
                  ) : (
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
                  )}
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    {editingIndex === index ? (
                      <>
                        <button
                          onClick={() => handleSave(index)}
                          className="px-3 py-2 rounded-lg transition-colors"
                          style={{
                            backgroundColor: 'var(--color-brand-green)',
                            color: 'white',
                            fontWeight: 500
                          }}
                          title="저장"
                        >
                          저장
                        </button>
                        <button
                          onClick={handleCancel}
                          className="px-3 py-2 rounded-lg border border-border hover:bg-muted transition-colors"
                          title="취소"
                        >
                          취소
                        </button>
                      </>
                    ) : (
                      <button
                        onClick={() => handleEdit(index)}
                        className="p-2 rounded-lg hover:bg-muted transition-colors"
                        title="수정"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

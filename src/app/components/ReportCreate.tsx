import { useState } from 'react';
import { generateParentReportGemini, getGeminiApiKey } from '../../lib/geminiParentReport';

export function ReportCreate() {
  const [selectedStudent, setSelectedStudent] = useState('');
  const [lessonDate, setLessonDate] = useState(new Date().toISOString().split('T')[0]);
  const [lessonType, setLessonType] = useState('정규 수업');
  const [rawMemo, setRawMemo] = useState('');
  const [reportTone, setReportTone] = useState('부드럽게');
  const [generatedReport, setGeneratedReport] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [deliveryMethod, setDeliveryMethod] = useState('알림톡');
  const [reportInfo, setReportInfo] = useState<string | null>(null);

  const students = [
    { name: '김민준', parent: '010-1234-5678' },
    { name: '이서연', parent: '010-2345-6789' },
    { name: '박지호', parent: '010-3456-7890' }
  ];

  const toneTemplates = {
    '부드럽게': (memo: string) => {
      if (memo.includes('의지박약') || memo.includes('집중') || memo.includes('숙제 안')) {
        return `오늘 ${selectedStudent} 학생은 수업 중 집중이 다소 흐트러지는 모습이 있었지만, 핵심 개념은 이해하고 따라오려는 태도를 보였습니다. 과제 수행이 충분하지 않아 복습이 더 필요한 상황입니다. 다음 수업에서는 학습 루틴을 점검하고, 작은 목표부터 차근차근 완성할 수 있도록 지도하겠습니다. 가정에서도 하루 10~15분 정도 짧게 복습할 수 있도록 도와주시면 좋겠습니다.`;
      }
      return `오늘 ${selectedStudent} 학생은 수업에 긍정적인 태도로 임했습니다. 배운 내용을 차근차근 이해하려는 모습이 보였고, 질문도 적극적으로 했습니다. 앞으로도 이런 자세를 유지한다면 좋은 결과가 있을 것으로 기대됩니다. 가정에서도 꾸준히 격려해 주시면 감사하겠습니다.`;
    },
    '객관적으로': (memo: string) => {
      if (memo.includes('의지박약') || memo.includes('집중') || memo.includes('숙제 안')) {
        return `${selectedStudent} 학생의 오늘 수업 내용을 알려드립니다. 수업 집중도는 약 60% 수준이었으며, 과제 미제출이 확인되었습니다. 개념 이해도는 보통 수준입니다. 다음 수업에서는 학습 습관 개선을 위한 점검 시간을 가질 예정입니다. 가정에서 매일 짧은 복습 시간을 가질 수 있도록 지도 부탁드립니다.`;
      }
      return `${selectedStudent} 학생의 오늘 수업 내용을 알려드립니다. 수업 참여도와 이해도가 양호했으며, 과제도 성실히 수행했습니다. 다음 수업은 예정대로 진행하겠습니다.`;
    },
    '격려 중심': (memo: string) => {
      if (memo.includes('의지박약') || memo.includes('집중') || memo.includes('숙제 안')) {
        return `${selectedStudent} 학생이 오늘도 수업에 참여해주었습니다! 아직 학습 루틴이 완전히 자리잡지 않아 집중력이 조금 아쉬웠지만, 핵심 개념을 이해하려는 의지는 충분히 보였습니다. 작은 성취부터 차근차근 쌓아가면 분명 좋은 변화가 있을 거예요. 다음 시간에는 짧은 목표를 함께 세우고 하나씩 완성해보겠습니다. 가정에서도 많이 응원해 주세요!`;
      }
      return `${selectedStudent} 학생이 오늘 정말 잘해주었습니다! 배운 내용을 빠르게 이해했고, 적극적으로 질문하며 참여했습니다. 이런 자세라면 앞으로도 계속 발전할 거예요. 계속 응원하겠습니다!`;
    },
    '개선 요청 중심': (memo: string) => {
      if (memo.includes('의지박약') || memo.includes('집중') || memo.includes('숙제 안')) {
        return `${selectedStudent} 학생의 학습 상황을 공유드립니다. 오늘 수업에서 집중력 저하와 과제 미완성이 확인되었습니다. 학습 지속력이 아직 안정되지 않아 작은 목표부터 연습이 필요합니다. 가정에서 매일 정해진 시간에 짧게라도 복습하는 루틴을 만들어주시면 큰 도움이 될 것 같습니다. 다음 수업 전까지 과제 완성을 부탁드립니다.`;
      }
      return `${selectedStudent} 학생의 학습 상황을 공유드립니다. 전반적으로 양호하나, 심화 학습을 위해 가정에서의 복습이 필요합니다. 다음 수업까지 과제를 완성해주시기 바랍니다.`;
    }
  };

  const runLocalTemplate = () =>
    toneTemplates[reportTone as keyof typeof toneTemplates](rawMemo);

  const handleGenerate = async () => {
    if (!selectedStudent || !rawMemo.trim()) return;
    setIsGenerating(true);
    setReportInfo(null);
    setIsEditing(false);

    const key = getGeminiApiKey();
    const params = {
      studentName: selectedStudent,
      lessonDate,
      lessonType,
      rawMemo: rawMemo.trim(),
      reportTone,
    };

    const applyLocal = (message: string | null) => {
      setGeneratedReport(runLocalTemplate());
      if (message) setReportInfo(message);
    };

    if (!key) {
      await new Promise((r) => setTimeout(r, 300));
      applyLocal(
        'Gemini API 키가 없어 기본 템플릿으로 생성했습니다. .env에 GEMINI_API_KEY 또는 VITE_GEMINI_API_KEY를 설정하세요.',
      );
      setIsGenerating(false);
      return;
    }

    try {
      const text = await generateParentReportGemini(key, params);
      setGeneratedReport(text);
      setReportInfo(null);
    } catch (e) {
      const detail = e instanceof Error ? e.message : String(e);
      applyLocal(`Gemini 호출 실패 (${detail}). 기본 템플릿으로 대체했습니다.`);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedReport);
    alert('리포트가 클립보드에 복사되었습니다!');
  };

  const handleSend = () => {
    if (deliveryMethod === '알림톡') {
      alert('알림톡 전송이 예약되었습니다.');
    } else if (deliveryMethod === '개인 카카오톡') {
      navigator.clipboard.writeText(generatedReport);
      alert('카카오톡 메시지가 복사되었습니다.');
    } else {
      alert('문자 전송이 완료되었습니다.');
    }
  };

  const selectedStudentData = students.find(s => s.name === selectedStudent);

  return (
    <div className="h-full min-w-0 overflow-auto rounded-[15px] bg-transparent p-4 sm:p-6 lg:p-8">
      <div className="mb-6">
        <h1 className="text-[clamp(1.5rem,4vw,2rem)]" style={{ fontWeight: 600, marginBottom: '0.5rem' }}>AI 수업 리포트</h1>
        <p style={{ color: 'var(--muted-foreground)' }}>
          짧게 적어도 괜찮아요. AI가 학부모용 리포트로 자연스럽게 정리해드립니다.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        {/* 왼쪽 영역 */}
        <div className="space-y-5">
          {/* 수업 정보 카드 */}
          <div className="bg-white rounded-xl p-5 border border-border">
            <h2 style={{ fontSize: '1.125rem', fontWeight: 500, marginBottom: '1rem' }}>수업 정보</h2>
            <div className="space-y-3">
              <div>
                <label className="block mb-1.5" style={{ fontSize: '0.875rem', fontWeight: 500 }}>
                  학생 선택
                </label>
                <select
                  value={selectedStudent}
                  onChange={(e) => setSelectedStudent(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-lg border border-border bg-background"
                >
                  <option value="">학생을 선택하세요</option>
                  {students.map((student) => (
                    <option key={student.name} value={student.name}>
                      {student.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block mb-1.5" style={{ fontSize: '0.875rem', fontWeight: 500 }}>
                  수업 날짜
                </label>
                <input
                  type="date"
                  value={lessonDate}
                  onChange={(e) => setLessonDate(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-lg border border-border bg-background"
                />
              </div>

              <div>
                <label className="block mb-1.5" style={{ fontSize: '0.875rem', fontWeight: 500 }}>
                  수업 유형
                </label>
                <select
                  value={lessonType}
                  onChange={(e) => setLessonType(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-lg border border-border bg-background"
                >
                  <option>정규 수업</option>
                  <option>보강</option>
                  <option>테스트</option>
                </select>
              </div>
            </div>
          </div>

          {/* 자유 메모 카드 */}
          <div className="bg-white rounded-xl p-5 border border-border">
            <h2 style={{ fontSize: '1.125rem', fontWeight: 500, marginBottom: '0.5rem' }}>자유 메모</h2>
            <p style={{ fontSize: '0.875rem', color: 'var(--muted-foreground)', marginBottom: '1rem' }}>
              짧게 적어도 괜찮아요. AI가 학부모용 리포트로 자연스럽게 정리해드립니다.
            </p>
            <textarea
              value={rawMemo}
              onChange={(e) => setRawMemo(e.target.value)}
              placeholder="예: 의지박약, 숙제 안함, 집중력 부족, 계산 실수 많음, 개념은 이해함"
              className="w-full h-40 px-3 py-2.5 rounded-lg border border-border bg-background resize-none"
              style={{ lineHeight: 1.6 }}
            />
            <p style={{ fontSize: '0.75rem', color: 'var(--muted-foreground)', marginTop: '0.5rem' }}>
              부정적인 표현은 학부모에게 전달하기 적절한 표현으로 자동 변환됩니다.
            </p>
          </div>

          {/* 리포트 톤 선택 */}
          <div className="bg-white rounded-xl p-5 border border-border">
            <h2 style={{ fontSize: '1.125rem', fontWeight: 500, marginBottom: '1rem' }}>리포트 톤 선택</h2>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {['부드럽게', '객관적으로', '격려 중심', '개선 요청 중심'].map((tone) => (
                <button
                  key={tone}
                  onClick={() => setReportTone(tone)}
                  className={`px-4 py-2.5 rounded-lg border-2 transition-all ${
                    reportTone === tone
                      ? 'border-[#3a5b22] bg-[#3a5b22]/5'
                      : 'border-border hover:border-[#3a5b22]/30'
                  }`}
                  style={{ fontSize: '0.875rem', fontWeight: reportTone === tone ? 500 : 400 }}
                >
                  {tone}
                </button>
              ))}
            </div>
          </div>

          {/* AI 리포트 생성 버튼 */}
          <button
            onClick={handleGenerate}
            disabled={!selectedStudent || !rawMemo || isGenerating}
            className="w-full px-6 py-4 rounded-lg flex items-center justify-center gap-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            style={{
              backgroundColor: '#3a5b22',
              color: 'white',
              fontWeight: 500,
              fontSize: '1rem'
            }}
          >
            {isGenerating ? (
              <>
                <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                AI 리포트 생성 중...
              </>
            ) : (
              <>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                AI 리포트 생성
              </>
            )}
          </button>
        </div>

        {/* 오른쪽 영역 */}
        <div className="space-y-5">
          {/* 생성된 리포트 카드 */}
          <div className="bg-white rounded-xl p-5 border border-border">
            {reportInfo && (
              <p
                className="mb-3 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-900 dark:border-amber-900/50 dark:bg-amber-950/40 dark:text-amber-100"
                role="status"
              >
                {reportInfo}
              </p>
            )}
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <h2 style={{ fontSize: '1.125rem', fontWeight: 500 }}>생성된 리포트</h2>
                <span
                  className="px-2 py-0.5 rounded text-xs"
                  style={{
                    backgroundColor: '#3a5b22',
                    color: 'white',
                    fontWeight: 500
                  }}
                >
                  학부모 발송용
                </span>
              </div>
            </div>

            {generatedReport ? (
              <div className="space-y-3">
                {isEditing ? (
                  <textarea
                    value={generatedReport}
                    onChange={(e) => setGeneratedReport(e.target.value)}
                    className="w-full h-48 px-3 py-2.5 rounded-lg border border-border bg-background resize-none"
                    style={{ lineHeight: 1.7 }}
                  />
                ) : (
                  <div
                    onClick={() => setIsEditing(true)}
                    className="p-4 rounded-lg cursor-pointer hover:bg-muted/30 transition-colors"
                    style={{ backgroundColor: 'var(--muted)', lineHeight: 1.7, fontSize: '0.9375rem' }}
                  >
                    {generatedReport}
                  </div>
                )}

                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => {
                      setGeneratedReport('');
                      setReportInfo(null);
                    }}
                    className="px-4 py-2 rounded-lg border border-border hover:bg-muted transition-colors"
                    style={{ fontSize: '0.875rem' }}
                  >
                    다시 생성
                  </button>
                  <button
                    onClick={() => setIsEditing(!isEditing)}
                    className="px-4 py-2 rounded-lg border border-border hover:bg-muted transition-colors"
                    style={{ fontSize: '0.875rem' }}
                  >
                    {isEditing ? '수정 완료' : '직접 수정'}
                  </button>
                  <button
                    onClick={handleCopy}
                    className="px-4 py-2 rounded-lg border border-border hover:bg-muted transition-colors"
                    style={{ fontSize: '0.875rem' }}
                  >
                    복사하기
                  </button>
                </div>
              </div>
            ) : (
              <div className="h-48 flex items-center justify-center border-2 border-dashed rounded-lg" style={{ borderColor: 'var(--border)' }}>
                <div className="text-center">
                  <svg className="w-12 h-12 mx-auto mb-3" style={{ color: 'var(--muted-foreground)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  <p style={{ color: 'var(--muted-foreground)', fontSize: '0.875rem' }}>
                    메모를 작성하고 'AI 리포트 생성'을 클릭하세요
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* 전송 방식 선택 카드 */}
          {generatedReport && (
            <>
              <div className="bg-white rounded-xl p-5 border border-border">
                <h2 style={{ fontSize: '1.125rem', fontWeight: 500, marginBottom: '0.5rem' }}>전송 방식 선택</h2>
                <p style={{ fontSize: '0.875rem', color: 'var(--muted-foreground)', marginBottom: '1rem' }}>
                  학부모에게 어떤 방식으로 리포트를 보낼지 선택해주세요.
                </p>

                <div className="space-y-2">
                  {[
                    { id: '알림톡', title: '카카오톡 알림톡', desc: '학원/브랜드 이름으로 공식 알림톡을 발송합니다.', badge: '추천' },
                    { id: '개인 카카오톡', title: '개인 카카오톡', desc: '복사된 메시지를 개인 카카오톡으로 직접 전송합니다.', badge: '' },
                    { id: '문자', title: '문자 메시지', desc: '학부모 연락처로 SMS 메시지를 발송합니다.', badge: '' }
                  ].map((method) => (
                    <button
                      key={method.id}
                      onClick={() => setDeliveryMethod(method.id)}
                      className={`w-full p-4 rounded-lg border-2 text-left transition-all ${
                        deliveryMethod === method.id
                          ? 'border-[#3a5b22] bg-[#3a5b22]/5'
                          : 'border-border hover:border-[#3a5b22]/30'
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <p style={{ fontWeight: 500, fontSize: '0.9375rem' }}>{method.title}</p>
                            {method.badge && (
                              <span
                                className="px-2 py-0.5 rounded text-xs"
                                style={{
                                  backgroundColor: '#3a5b22',
                                  color: 'white',
                                  fontWeight: 500
                                }}
                              >
                                {method.badge}
                              </span>
                            )}
                          </div>
                          <p style={{ fontSize: '0.8125rem', color: 'var(--muted-foreground)' }}>
                            {method.desc}
                          </p>
                        </div>
                        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                          deliveryMethod === method.id ? 'border-[#3a5b22]' : 'border-border'
                        }`}>
                          {deliveryMethod === method.id && (
                            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#3a5b22' }} />
                          )}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* 전송 전 확인 카드 */}
              <div className="bg-white rounded-xl p-5 border border-border">
                <h2 style={{ fontSize: '1.125rem', fontWeight: 500, marginBottom: '1rem' }}>전송 전 확인</h2>
                <div className="space-y-2" style={{ fontSize: '0.875rem' }}>
                  <div className="flex justify-between">
                    <span style={{ color: 'var(--muted-foreground)' }}>학생</span>
                    <span style={{ fontWeight: 500 }}>{selectedStudent}</span>
                  </div>
                  <div className="flex justify-between">
                    <span style={{ color: 'var(--muted-foreground)' }}>수신자</span>
                    <span style={{ fontWeight: 500 }}>학부모</span>
                  </div>
                  <div className="flex justify-between">
                    <span style={{ color: 'var(--muted-foreground)' }}>연락처</span>
                    <span style={{ fontWeight: 500 }}>{selectedStudentData?.parent || '-'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span style={{ color: 'var(--muted-foreground)' }}>전송 방식</span>
                    <span style={{ fontWeight: 500 }}>{deliveryMethod}</span>
                  </div>
                </div>

                <button
                  onClick={handleSend}
                  className="w-full mt-4 px-6 py-3 rounded-lg transition-all hover:opacity-90"
                  style={{
                    backgroundColor: '#3a5b22',
                    color: 'white',
                    fontWeight: 500
                  }}
                >
                  {deliveryMethod === '알림톡' && '알림톡으로 전송'}
                  {deliveryMethod === '개인 카카오톡' && '카카오톡 메시지 복사'}
                  {deliveryMethod === '문자' && '문자로 전송'}
                </button>
                <p style={{ fontSize: '0.75rem', color: 'var(--muted-foreground)', marginTop: '0.5rem', textAlign: 'center' }}>
                  전송 전 리포트 내용을 다시 확인해주세요.
                </p>
              </div>
            </>
          )}

          {/* AI 변환 예시 카드 */}
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-5 border border-border">
            <h3 style={{ fontSize: '1rem', fontWeight: 500, marginBottom: '0.75rem' }}>💡 AI 변환 예시</h3>
            <ul className="space-y-2" style={{ fontSize: '0.8125rem', color: 'var(--foreground)' }}>
              <li className="flex gap-2">
                <span className="flex-shrink-0">•</span>
                <span><strong>의지박약</strong> → 학습 지속력이 아직 안정되지 않아 작은 목표부터 연습이 필요합니다.</span>
              </li>
              <li className="flex gap-2">
                <span className="flex-shrink-0">•</span>
                <span><strong>숙제 안함</strong> → 과제 수행이 충분하지 않아 가정에서의 복습 루틴이 필요합니다.</span>
              </li>
              <li className="flex gap-2">
                <span className="flex-shrink-0">•</span>
                <span><strong>집중 못함</strong> → 수업 중 집중이 다소 흐트러지는 모습이 있어 짧은 단위의 학습이 효과적입니다.</span>
              </li>
              <li className="flex gap-2">
                <span className="flex-shrink-0">•</span>
                <span><strong>잘함</strong> → 오늘 배운 내용을 안정적으로 이해하고 긍정적인 태도로 참여했습니다.</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

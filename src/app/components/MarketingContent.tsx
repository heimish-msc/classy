import { useState } from 'react';
import { generateMarketingContentGemini } from '../../lib/geminiMarketingContent';
import { getGeminiApiKey } from '../../lib/geminiParentReport';

const TONE_OPTIONS = ['전문적이고 신뢰감 있는', '친근하고 따뜻한', '역동적이고 열정적인'] as const;

function localTemplateBlog(topic: string, tone: string) {
  return `# ${topic}

## 우리 학원의 특별한 수업 방식

${topic}는 학생들의 학업 성취도를 높이는 핵심 요소입니다. 우리 학원에서는 최신 교육 기법과 개별 맞춤 지도를 통해 학생 한 명 한 명의 성장을 돕고 있습니다. (${tone} 톤)

### 체계적인 커리큘러

각 학생의 수준과 목표에 맞춘 개별 학습 계획을 수립하여, 효과적인 학습이 이루어질 수 있도록 지원합니다.

### 전문 강사진

풍부한 경험과 전문성을 갖춘 강사진이 학생들의 성장을 위해 최선을 다하고 있습니다.

[상담 문의: 010-1234-5678]`;
}

function localTemplateSns(topic: string, tone: string) {
  return `📢 ${topic}

✨ 우리 학원만의 특별한 장점
• 1:1 맞춤 수업
• 실시간 학부모 피드백
• 체계적인 성적 관리

🎯 지금 등록하시면
• 첫 달 수강료 20% 할인
• 무료 레벨테스트 제공

(${tone} 톤)
📞 상담 문의: 010-1234-5678`;
}

export function MarketingContent() {
  const [contentType, setContentType] = useState<'blog' | 'sns'>('blog');
  const [topic, setTopic] = useState('');
  const [tone, setTone] = useState<string>(TONE_OPTIONS[0]);
  const [generatedContent, setGeneratedContent] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [infoMessage, setInfoMessage] = useState<string | null>(null);

  const runLocal = (message: string | null) => {
    const text =
      contentType === 'blog'
        ? localTemplateBlog(topic, tone)
        : localTemplateSns(topic, tone);
    setGeneratedContent(text);
    if (message) setInfoMessage(message);
  };

  const handleGenerate = async () => {
    const t = topic.trim();
    if (!t) return;

    setIsGenerating(true);
    setInfoMessage(null);

    const key = getGeminiApiKey();
    const params = { contentType, topic: t, tone };

    if (!key) {
      runLocal(
        'Gemini API 키가 없어 기본 템플릿으로 생성했습니다. .env에 GEMINI_API_KEY 또는 VITE_GEMINI_API_KEY를 설정하세요.',
      );
      setIsGenerating(false);
      return;
    }

    try {
      const text = await generateMarketingContentGemini(key, params);
      setGeneratedContent(text);
      setInfoMessage(null);
    } catch (e) {
      const detail = e instanceof Error ? e.message : String(e);
      runLocal(`Gemini 호출 실패 (${detail}). 기본 템플릿으로 대체했습니다.`);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="h-full min-w-0 overflow-auto rounded-[15px] bg-transparent p-4 sm:p-6 lg:p-8">
      <div className="mb-8">
        <h1 className="text-[clamp(1.5rem,4vw,2rem)]" style={{ fontWeight: 600, marginBottom: '0.5rem' }}>마케팅 콘텐츠 생성</h1>
        <p style={{ color: 'var(--muted-foreground)' }}>
          AI가 SEO에 최적화된 블로그 포스팅과 SNS 홍보 문구를 자동으로 작성합니다
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <div className="space-y-6">
          <div className="bg-white rounded-xl p-6 border border-border">
            <h2 style={{ fontSize: '1.25rem', fontWeight: 500, marginBottom: '1rem' }}>콘텐츠 설정</h2>

            <div className="space-y-4">
              <div>
                <label className="block mb-2" style={{ fontSize: '0.875rem', fontWeight: 500 }}>
                  콘텐츠 유형
                </label>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => setContentType('blog')}
                    className={`px-4 py-3 rounded-lg border-2 transition-all ${
                      contentType === 'blog' ? 'border-primary bg-primary/5' : 'border-border'
                    }`}
                  >
                    <div className="flex items-center gap-2 justify-center">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                      <span style={{ fontWeight: 500 }}>블로그</span>
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => setContentType('sns')}
                    className={`px-4 py-3 rounded-lg border-2 transition-all ${
                      contentType === 'sns' ? 'border-primary bg-primary/5' : 'border-border'
                    }`}
                  >
                    <div className="flex items-center gap-2 justify-center">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                      </svg>
                      <span style={{ fontWeight: 500 }}>SNS</span>
                    </div>
                  </button>
                </div>
              </div>

              <div>
                <label className="block mb-2" style={{ fontSize: '0.875rem', fontWeight: 500 }}>
                  주제 / 키워드
                </label>
                <input
                  type="text"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  placeholder="예: 여름방학 특강, 중간고사 대비반, 신규 원생 모집"
                  className="w-full px-4 py-3 rounded-lg border border-border bg-background"
                />
              </div>

              <div>
                <label htmlFor="marketing-tone" className="block mb-2" style={{ fontSize: '0.875rem', fontWeight: 500 }}>
                  톤앤매너
                </label>
                <select
                  id="marketing-tone"
                  value={tone}
                  onChange={(e) => setTone(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg border border-border bg-background"
                >
                  {TONE_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <button
              type="button"
              onClick={handleGenerate}
              disabled={!topic.trim() || isGenerating}
              className="w-full mt-6 px-6 py-4 rounded-lg flex items-center justify-center gap-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              style={{
                backgroundColor: 'var(--secondary)',
                color: 'white',
                fontWeight: 500,
                fontSize: '1.125rem'
              }}
            >
              {isGenerating ? (
                <>
                  <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  콘텐츠 생성 중...
                </>
              ) : (
                <>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  콘텐츠 생성
                </>
              )}
            </button>
          </div>

          <div className="bg-gradient-to-br from-orange-50 to-yellow-50 rounded-xl p-6 border border-border">
            <h3 style={{ fontSize: '1rem', fontWeight: 500, marginBottom: '0.75rem' }}>🎨 콘텐츠 활용 팁</h3>
            <ul className="space-y-2" style={{ fontSize: '0.875rem', color: 'var(--foreground)' }}>
              <li className="flex gap-2">
                <span>•</span>
                <span>블로그는 SEO를 고려한 장문의 포스팅으로 생성됩니다</span>
              </li>
              <li className="flex gap-2">
                <span>•</span>
                <span>SNS는 짧고 임팩트 있는 문구로 제공됩니다</span>
              </li>
              <li className="flex gap-2">
                <span>•</span>
                <span>생성된 콘텐츠는 자유롭게 수정하여 사용하세요</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="bg-white rounded-xl p-4 border border-border sm:p-6">
          <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <h2 style={{ fontSize: '1.25rem', fontWeight: 500 }}>생성된 콘텐츠</h2>
            {generatedContent && (
              <button
                type="button"
                onClick={() => navigator.clipboard.writeText(generatedContent)}
                className="px-4 py-2 rounded-lg border border-border hover:bg-muted transition-colors flex items-center gap-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                복사
              </button>
            )}
          </div>

          {infoMessage && (
            <p
              className="mb-4 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-900 dark:border-amber-900/50 dark:bg-amber-950/40 dark:text-amber-100"
              role="status"
            >
              {infoMessage}
            </p>
          )}

          {generatedContent ? (
            <div
              className="p-6 rounded-lg whitespace-pre-wrap"
              style={{
                backgroundColor: 'var(--background)',
                lineHeight: 1.8,
                minHeight: 'min(500px, 50vh)'
              }}
            >
              {generatedContent}
            </div>
          ) : (
            <div className="h-96 flex items-center justify-center border-2 border-dashed rounded-lg" style={{ borderColor: 'var(--border)' }}>
              <div className="text-center">
                <svg className="w-16 h-16 mx-auto mb-4" style={{ color: 'var(--muted-foreground)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />
                </svg>
                <p style={{ color: 'var(--muted-foreground)' }}>
                  주제를 입력하고 '콘텐츠 생성' 버튼을 클릭하세요
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

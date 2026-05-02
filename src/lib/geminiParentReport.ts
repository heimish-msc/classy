import { generateGeminiText } from './geminiGenerate';

export type ParentReportParams = {
  studentName: string;
  lessonDate: string;
  lessonType: string;
  rawMemo: string;
  reportTone: string;
};

export function getGeminiApiKey(): string | undefined {
  const key =
    import.meta.env.VITE_GEMINI_API_KEY?.trim() || import.meta.env.GEMINI_API_KEY?.trim();
  return key || undefined;
}

function buildPrompt(p: ParentReportParams): string {
  return `당신은 학원·과외 선생님을 돕는 한국어 비서입니다. 아래 정보를 바탕으로 학부모에게 보내는 **수업 리포트 본문만** 작성하세요.

[수업 정보]
- 학생: ${p.studentName}
- 수업일: ${p.lessonDate}
- 수업 유형: ${p.lessonType}

[선생님 메모(원문)]
"""${p.rawMemo.replace(/"""/g, '"')}"""

[리포트 톤]
"${p.reportTone}"
- 부드럽게: 따뜻하고 완곡한 표현
- 객관적으로: 판단과 과장을 줄이고 사실 위주
- 격려 중심: 성장·노력을 강조
- 개선 요청 중심: 가정과의 협력·습관 개선을 분명히 요청

[출력 규칙]
- 학부모에게 보내는 존댓말, 2~6문단
- 마크다운·번호 매기기·제목 없이 일반 문단 텍스트만
- 거친 표현은 교육적으로 순화
- 메모에 없는 내용은 지어내지 말고, 해석·표현만 조정`;
}

export async function generateParentReportGemini(
  apiKey: string,
  params: ParentReportParams,
): Promise<string> {
  return generateGeminiText(apiKey, buildPrompt(params));
}

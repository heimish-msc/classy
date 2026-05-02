import { generateGeminiText } from './geminiGenerate';

export type MarketingContentParams = {
  contentType: 'blog' | 'sns';
  topic: string;
  tone: string;
};

function buildMarketingPrompt(p: MarketingContentParams): string {
  const topic = p.topic.trim();
  const common = `주제/키워드: "${topic}"
톤앤매너: "${p.tone}"
대상: 대한민국 학원·교육 업계 홍보 (학부모를 주 독자로 가정)`;

  if (p.contentType === 'blog') {
    return `당신은 교육 분야 마케팅 카피라이터입니다. 아래 조건에 맞춰 **블로그 포스팅 초안**을 한국어로 작성하세요.

${common}

[형식]
- 마크다운 사용: 제목은 # 한 줄, 소제목은 ## · ###
- 검색(SEO)을 고려해 주제 키워드를 자연스럽게 본문에 포함
- 분량: 본문 기준 약 600~1200자 내외
- 마지막에 상담 문의 문구 한 줄 (전화번호는 플레이스홀더로: 010-0000-0000)

[금지]
- 허위 과장·법적으로 문제 될 수 있는 수치 보장 금지
- 다른 학원 실명 비방 금지`;
  }

  return `당신은 교육 분야 SNS 마케터입니다. 아래 조건에 맞춰 **짧은 SNS 홍보 글**을 한국어로 작성하세요.

${common}

[형식]
- 인스타/카카오 채널에 올리기 좋은 길이 (약 400자 이내)
- 이모지는 3~6개만 적절히 사용
- 해시태그 5~8개를 마지막 줄에 #키워드 형식으로 추가
- 줄바꿈으로 가독성 있게

[금지]
- 허위 과장 금지`;
}

export async function generateMarketingContentGemini(
  apiKey: string,
  params: MarketingContentParams,
): Promise<string> {
  return generateGeminiText(apiKey, buildMarketingPrompt(params));
}

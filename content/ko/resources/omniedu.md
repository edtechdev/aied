---
title: "OmniEdu"
created: "2026-11-29T11:25:55-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "4B, 9B, 27B 규모의 공개 K–12 기초 모델로, 지시 혼합물과 데이터 파이프라인, 미세 조정 구성, 평가 도구 모음을 함께 공개했습니다."
url: https://github.com/haolpku/Omni-Edu
source_code: https://github.com/haolpku/Omni-Edu
author: "Hao Liang, Qihan Lin, Meiyi Qiang, Linzhuang Sun, Hengyi Feng, Mingrui Chen, Sizhe Qiu and Wentao Zhang"
resource_type: [developer tool, dataset or benchmark]
access: [free]
license: "Apache-2.0 for the code; model weights and third-party datasets keep their own licenses"
last_verified: "2026-11-29"
technology: [llm-training-and-fine-tuning, open-source, intelligent-tutoring, multimodal]
foundations: [curriculum-design]
pedagogy: [scaffolding]
methods: [benchmark, ai-ed-evaluation]
level: [k 12]
audience: [instructors, researchers, software developers]
confidence: high
connected_concepts: [llm-training-and-fine-tuning, open-source, curriculum-design, intelligent-tutoring, scaffolding, multimodal, benchmark]
connected_articles: [omniedu-open-educational-foundation-models-2026]
connected_videos: [omniedu-explained]
contributors: [editor]
translation_of: resources/omniedu
source_updated: "2026-11-29T02:30:00-05:00"
translation_note: "영어 페이지의 자동 번역이며, 아직 원어민의 검수를 받지 않았습니다."
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-29"
    agent: hermes-agent

---


*영어 페이지의 자동 번역이며, 아직 원어민의 검수를 받지 않았습니다.*

**OmniEdu**는 [[omniedu-open-educational-foundation-models-2026|OmniEdu 논문]]의 공개된 쪽입니다. Qwen 백본을 쓴 4B, 9B, 27B의 K–12 모델 세 개를, 그것을 만들어 낸 69,999개 예시의 지시 혼합물, 6단계 파이프라인, 미세 조정 구성, 평가 도구 모음과 함께 내놓았습니다. 논문은 모델이 어떤 점수를 받는지를 보고하고, 저장소는 연구실이나 교육청이 그 모델을 직접 호스팅하고 다시 학습시킬 수 있게 하는 부분입니다.

## 이것으로 할 수 있는 것

세 가지 규모를 모두 직접 실행할 수 있습니다. safetensors 기준 BF16 가중치는 8.46, 17.53, 50.96 GiB이고, FP8 빌드는 내려받기 용량을 37–44% 줄이며(5.14, 11.09, 28.30 GiB), 2026년 11월 Pro 릴리스는 로컬 추론용 GGUF 빌드를 더합니다. 저장소는 사고 모드를 끈 32,768 토큰 컨텍스트의 OpenAI 호환 엔드포인트를 위한 vLLM 레시피를 제공합니다. 학습에 사고 없는 템플릿을 썼기 때문입니다. `omniedu` Python 패키지는 채팅, 이미지 입력, 과제별 교수 지시, JSONL 배치 실행, 그리고 교육 및 일반 벤치마크 12개를 아우르는 평가 모음과 개방형 답안 채점을 감쌉니다. 지시 혼합물은 Hugging Face에서 `core_v6_full_system_prompted`로 불러오며, `data_preparation/`과 `training/`에는 전체 매개변수 [[llm-training-and-fine-tuning|LLM 훈련과 미세 조정]] 실행에 쓰인 파이프라인과 LLaMA-Factory 구성이 들어 있습니다.

## 누구를 위한 것인가

API 호출이 아니라 직접 들여다볼 수 있는 재현 가능한 K–12 기준선을 원하는 교수자와 연구자, 자기가 호스팅한 가중치 위에 [[intelligent-tutoring|지능형 튜터링]]이나 [[scaffolding|스캐폴딩]] 계층을 만드는 개발자, 그리고 감독 설계를 연구하는 집단입니다. 혼합물의 모든 예시가 과목이나 출처가 아니라 능력으로 라벨링되어 있기 때문입니다.

## 참고사항과 유의점

코드는 Apache-2.0이고, 가중치와 모든 제3자 데이터셋 및 벤치마크는 각자의 라이선스를 유지하므로 상업적 배포에는 별도의 검토가 필요합니다. FP8 내려받기 용량이 작다고 해서 서빙 메모리가 줄어드는 것은 아닙니다. Transformers는 로드할 때 블록 단위 FP8 가중치의 압축을 풀 수 있어서 저장소가 그 형식에 vLLM을 가리키는 것이며, 비전 타워는 양자화되지 않은 채 남습니다. 저자들은 [[benchmark|벤치마크]] 점수가 교실 [[learning-gains|학습 이득]]을 입증하지 않으며 결과물은 중대한 사용 전에 교육자의 검토가 필요하다고 밝힙니다. 그들 자신의 결과도 고르지 않습니다. 독점 모델이 여전히 스캐폴드 승률에서 앞서고, 지식 상태 진단은 54% 근처에서 멈춥니다.

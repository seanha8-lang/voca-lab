# 보카랩 한국어 해설 음성 선택 가이드

2026년 12월 13일 검토 기준으로 **이번 작업에서 유료 합성 비용은 0원**입니다. 다섯 업체에 음성 생성 요청을 보내거나 계정을 연결하지 않았습니다.

기존 V2.3(`a47f436`)의 [재생 코드](../js/audio.js)는 한국어 문장을 브라우저의 `speechSynthesis`에 전달했습니다. 영어는 문장에 맞는 녹음 파일을 먼저 찾았습니다. 이 방식은 정적 호스팅에서 그대로 쓸 수 있지만 기기별로 한국어 음질이 다릅니다. 브라우저 설정에 따라 합성이 외부에서 처리될 수 있습니다.

## 화자를 고를 때

우선 한국어 전용 화자와 다국어 화자를 같은 원고로 비교하는 편이 좋습니다. 영어 단어와 예문은 별도 구간으로 유지합니다. 한국어의 연음·받침, 영어 바로 뒤에 붙는 조사, 문장 끝 억양과 한영 전환 시 음량 차이를 들어 보세요. 아래는 기능과 청취 시 확인할 항목입니다. 다섯 서비스를 직접 합성·청취해 발음 정확도를 측정하거나 순위를 매기지 않았습니다.

| 후보 | 한국어 발음과 말투 | 한영 혼용 처리 | 계정과 상업적 이용 시 확인 사항 |
| --- | --- | --- | --- |
| [OpenAI](https://developers.openai.com/api/docs/guides/text-to-speech) | 말투를 지시할 수 있는 모델에서 차분한 강의체와 호흡을 조절합니다. 숫자와 한국어 종결어미를 점검합니다. | 안내 문구는 한국어로 주고, 따옴표 속 영어가 번역되거나 빠지지 않았는지 대조합니다. | API 프로젝트와 결제 설정이 필요합니다. [서비스 계약](https://openai.com/policies/services-agreement/)과 합성 음성 고지 요건을 확인합니다. 기존 Speech API 모델의 [종료 일정](https://developers.openai.com/api/docs/deprecations)을 확인한 뒤 신규 모델을 고릅니다. |
| [ElevenLabs](https://elevenlabs.io/docs/overview/models) | 한국어를 구사하는 화자로 짧은 설명과 긴 해설 사이의 음색 일관성을 확인합니다. | 다국어 모델이 짧은 혼용문에서 언어를 잘못 감지할 수 있습니다. Multilingual v2는 언어 지정 옵션을 지원하지 않아 분리가 중요합니다. | API 계정과 화자 ID가 필요합니다. [상업 이용이 허용된 플랜](https://elevenlabs.io/pricing)에서 생성하고 화자별 조건과 베타 기능의 사용 제한을 확인합니다. 무료 생성물을 상업 배포에 쓰지 않습니다. |
| [Google Cloud Text-to-Speech](https://cloud.google.com/text-to-speech/docs/list-voices-and-types) | `ko-KR` 여성 화자를 비교합니다. [SSML](https://cloud.google.com/text-to-speech/docs/ssml)을 지원하는 모델에서는 쉼을 지정할 수 있습니다. | 한국어와 영어에 각 언어의 화자를 지정합니다. SSML 지원 범위는 모델별로 다릅니다. | 결제 프로젝트에서 API를 켜고 서비스 계정 권한을 제한합니다. [서비스별 조건](https://cloud.google.com/terms/service-terms)에서 생성 파일의 앱 내 재생·배포 범위를 확인합니다. |
| [Azure AI Speech](https://learn.microsoft.com/azure/ai-services/speech-service/language-support?tabs=tts) | 한국어 신경망 음성의 속도와 쉼을 맞춥니다. 고유명사와 줄임말을 점검합니다. | [SSML](https://learn.microsoft.com/azure/ai-services/speech-service/speech-synthesis-markup-voice)로 화자를 바꾸거나 언어별 파일을 따로 만듭니다. 스타일과 지원 언어는 화자별로 다릅니다. | 구독, Speech 리소스와 리전이 필요합니다. [제품 약관](https://www.microsoft.com/licensing/terms/productoffering/MicrosoftAzure/MCA)에서 유료 등급의 상업 이용 권한과 사용자 지정 음성의 추가 조건을 확인합니다. |
| [NAVER CLOVA Voice](https://www.ncloud.com/product/aiService/clovaVoice) | 한국어 중심 화자에서 조사와 어미가 자연스럽게 이어지는지 확인합니다. 말투 조절 범위는 화자별로 확인합니다. | [화자별 지원 언어](https://api.ncloud-docs.com/docs/ai-naver-clovavoice-ttspremium)를 확인하고 영어는 기존 예문 음원과 연결합니다. | NAVER Cloud 계정과 애플리케이션 등록이 필요합니다. 유료 교육 앱에서의 재생, 원본 MP3 공개 및 장기 보관 허용 여부를 확인합니다. CLOVA Dubbing의 조건과 구분합니다. |

## 승인 전에 계산할 금액

이 환경에서는 업체별 실시간 가격표와 약관 페이지의 직접 열람이 제한됐습니다. 아래는 **예산 검토용 가정**입니다. 현재 요금과 배포 권한은 계약·지역·화자에 따라 달라져 실제 도입 전에 다시 확인해야 합니다. 기존 영어 파일을 그대로 사용하고 한국어만 한 번씩 생성하는 조건입니다.

- 화자 비교는 120자·25초 원고를 세 번 읽는 경우로 총 360자·75초입니다.
- 510개 학습 항목은 각 200자·40초로 가정하면 총 102,000자·340분입니다. 2,148개 상황을 모두 따로 만들면 429,600자·1,432분입니다.
- 구독 기본료, 최소 결제, 무료 제공량, 부가세, 재시도, 저장·전송 비용은 제외했습니다. 문자 수와 시간은 실제 발주 분량에 따라 달라집니다.

| 후보 및 요금표 | 계산에 쓴 가정 | 샘플 3개 | 학습 항목 510개 | 전체 상황 2,148개 |
| --- | --- | ---: | ---: | ---: |
| [OpenAI](https://developers.openai.com/api/docs/pricing) 기존 gpt-4o-mini-tts | 오디오 분당 약 $0.015 | $0.019 | $5.10 | $21.48 |
| [ElevenLabs](https://elevenlabs.io/pricing/api) Multilingual v2 | 1,000자당 $0.08 | $0.029 | $8.16 | $34.37 |
| [Google Cloud](https://cloud.google.com/text-to-speech/pricing) Neural2 | 100만 자당 $16을 가정 | $0.006 | $1.63 | $6.87 |
| [Azure](https://azure.microsoft.com/pricing/details/cognitive-services/speech-services/) Neural | 100만 자당 $15를 가정 | $0.005 | $1.53 | $6.44 |
| [CLOVA Voice](https://www.ncloud.com/product/aiService/clovaVoice) | 1,000자당 계약 단가를 P원으로 두고 비례 계산 | 0.36 × P원 | 102 × P원 | 429.6 × P원 |

OpenAI와 ElevenLabs의 계산에는 [LiteLLM 공개 단가표](https://github.com/BerriAI/litellm/blob/main/model_prices_and_context_window.json)를 참고했습니다. OpenAI의 표는 기존 모델의 음성 출력 추정치이며 실제 토큰 과금과 후속 모델 가격은 달라집니다. [공식 SDK](https://github.com/openai/openai-python/blob/main/src/openai/resources/audio/speech.py)는 기존 모델의 2027년 1월 6일 종료 예정일을 안내합니다. Google과 Azure는 단가를 바꾸어 비교하기 위한 예시입니다. CLOVA Voice는 계약 단가와 과금 단위를 확인하기 전까지 금액을 확정할 수 없습니다.

## 정적 웹 앱 적용 방법

1. 같은 대본으로 화자를 고르고, 선택한 화자의 상업용 앱 사용과 공개 파일 재배포 조건을 확인합니다. GitHub Pages에서는 원본 파일의 직접 다운로드도 가능합니다.
2. 단가·예상 총액·재생성 한도와 전송할 원고를 제시하고 사용자가 승인한 뒤에만 결제 수단을 연결하고 합성합니다.
3. 생성 작업은 비공개 빌드 환경에서 실행합니다. API 키와 서비스 계정 정보는 해당 환경의 비밀 저장소에만 둡니다. 학습자의 답안·녹음·기록은 보내지 않습니다.
4. 검수된 고정 문구는 언어, 문장, 화자와 합성 설정별로 파일을 재사용합니다. 정적 앱에는 배포가 허용된 음원과 대응표만 포함합니다. 문장이 바뀌면 기존 음원을 건너뛰고 해당 언어의 브라우저 음성으로 읽습니다.

기술 사양은 각 업체의 공개 코드에서도 확인할 수 있습니다. [OpenAI 음성 SDK](https://github.com/openai/openai-python/blob/main/src/openai/resources/audio/speech.py) · [ElevenLabs 언어 옵션](https://github.com/elevenlabs/elevenlabs-python/blob/main/src/elevenlabs/text_to_speech/client.py) · [Google 음성 API 명세](https://github.com/googleapis/googleapis/blob/master/google/cloud/texttospeech/v1/cloud_tts.proto) · [Azure 음성 합성 예제](https://github.com/Azure-Samples/cognitive-services-speech-sdk/blob/master/samples/python/console/speech_synthesis_sample.py)

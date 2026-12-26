# 배포찌 (baepojji)

개발자 취준생 햄스터 배포찌의 인스타 릴스 제작 저장소.

- `videos/` 완성 영상 (1080x1920, 30fps)
- `covers/` 릴스 커버와 프로필
- `studio/` 제작 코드. `scene.js`는 캐릭터와 공통 화면, `scene2.js`는 취준기 EP.1, `snd*.py`는 소리

## 만들기
`studio/`에서 `npm install` 후
1. `python3 snd2.py` : 소리
2. `python3 film2.py test 0:1.0` : 장면 번호:초 확인용 이미지
3. `python3 film2.py go 0 1 2 3 4 5 6` : 장면별 영상 (`p0.mp4` ...)
4. `./build.sh 이름`은 위 과정과 합치기를 한 번에 한다. 맨 앞 3프레임은 커버

Chrome, ffmpeg, Python(playwright, numpy) 필요. 글꼴은 Jua, JetBrains Mono.

## 취준기 회차
1. 신입인데 경력 3년 (완성)
2. 강의 12개 결제, 완강 0개
3. 포트폴리오가 또 투두리스트
4. 서류 30곳 광탈
5. 코테 시간 초과
6. "이 기술 왜 쓰셨어요?"
7. 최종 탈락 메일
8. 합격, 명찰이 "신입"으로

형식: 공감 상황 → 원인 → 해결 → 다음 편 예고, 25초 안팎. 상황을 웃음거리로 삼고 취준생을 놀리지 않는다.

별다궁(아기 물범 다궁이)은 [byeoldagung/](byeoldagung/) 폴더에 따로 있다.

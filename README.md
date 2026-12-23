# 🎨 My Arcade — 내 작품 포트폴리오

코딩을 배우며 만든 브라우저 게임과 3D 작품 모음입니다.
설치 없이 HTML 파일을 브라우저로 열면 바로 실행됩니다.

## 🗂️ 작품

| 작품 | 파일 | 설명 |
|---|---|---|
| 🧱 벽돌깨기 | [`my-arcade/game.html`](my-arcade/game.html) | 공을 튕겨 벽돌을 모두 깨는 아케이드 게임 (효과음 켜기/끄기 지원) |
| 🏠 우리 집 3D 구경하기 | [`my-arcade/home-3d.html`](my-arcade/home-3d.html) | 거실·주방·안방 등 방을 골라 3D로 돌려 보며 구경 |
| 🌲 마법 숲의 수호자 | [`3d실습/world.html`](3d실습/world.html) | Three.js로 만든 3D 미니 RPG |

## 🎮 조작법

**벽돌깨기**
- ← / → 방향키, 마우스, 터치: 패들 이동
- 스페이스바 또는 클릭: 공 발사
- P: 일시정지 · M: 효과음 켜기/끄기

**우리 집 3D 구경하기**
- 드래그: 회전 · 휠: 확대/축소 · 우클릭 드래그: 이동

**마법 숲의 수호자**
- WASD: 이동 · Shift: 달리기 · Space: 점프
- 마우스: 시점 회전 (방향키 / Q·E로도 가능)
- 클릭 또는 J: 공격 · Esc: 일시정지

## 🚀 실행 방법

1. 이 저장소를 내려받습니다.
   ```bash
   git clone https://github.com/nestezup/my-arcade.git
   ```
2. `index.html`을 브라우저로 열면 포트폴리오 메인 화면이 나옵니다.
3. 작품 카드를 눌러 각 게임으로 이동합니다.

> 마법 숲의 수호자는 Three.js를 CDN에서 불러오므로 인터넷 연결이 필요합니다.

## 📁 폴더 구조

```
.
├── index.html      # 포트폴리오 메인 페이지
├── style.css       # 메인 페이지 스타일
├── script.js       # 방명록 기능 (브라우저 localStorage에 저장)
├── my-arcade/      # 벽돌깨기, 우리 집 3D
├── 3d실습/         # 마법 숲 미니 RPG
└── first-test/     # 첫 연습 페이지
```

## 🛠️ 사용 기술

HTML · CSS · JavaScript · Canvas · Three.js

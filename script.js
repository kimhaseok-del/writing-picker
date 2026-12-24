// 소설 소재 목록 (10개)
const topics = [
  "매일 밤 같은 시각, 아무도 살지 않는 옆집에서 피아노 소리가 들린다.",
  "기억을 사고파는 가게에서 일하게 된 주인공이 자신의 기억을 발견한다.",
  "10년 전 타임캡슐을 열었더니, 내가 쓴 적 없는 편지가 들어 있다.",
  "비가 올 때만 문을 여는 작은 서점과 그곳의 수상한 주인.",
  "세상에서 마지막으로 남은 우체부가 전하는 단 한 통의 편지.",
  "거짓말을 하면 머리카락 색이 바뀌는 마을에 이사 온 소녀.",
  "지하철 막차에서 매번 마주치는 낯선 사람이 오늘은 말을 걸어왔다.",
  "할머니의 낡은 요리책 마지막 장에 적힌 암호 같은 레시피.",
  "꿈속에서 만난 친구가 현실의 전학생으로 나타났다.",
  "100년 동안 멈춰 있던 시계탑이 어느 날 다시 움직이기 시작한다."
];

const topicEl = document.getElementById("topic");
const buttonEl = document.getElementById("pick-button");

let lastIndex = -1;

function pickTopic() {
  // 직전과 같은 소재가 연달아 나오지 않도록 다시 뽑기
  let index;
  do {
    index = Math.floor(Math.random() * topics.length);
  } while (index === lastIndex);
  lastIndex = index;

  topicEl.textContent = topics[index];
  topicEl.classList.remove("placeholder");

  // 애니메이션을 매번 다시 재생
  topicEl.classList.remove("show");
  void topicEl.offsetWidth;
  topicEl.classList.add("show");

  buttonEl.textContent = "새로운 소재 뽑기";
}

buttonEl.addEventListener("click", pickTopic);

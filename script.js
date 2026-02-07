const lines = [
  "用专业能力解决真实商业问题",
  "用终身成长方法打造长期复利",
  "用 AI 实践提升个人与团队生产力"
];

let line = 0;
let index = 0;
const typewriter = document.getElementById("typewriter");

function tick() {
  const current = lines[line];
  typewriter.textContent = current.slice(0, index++);
  if (index > current.length) {
    setTimeout(() => {
      index = 0;
      line = (line + 1) % lines.length;
    }, 1100);
  }
}
setInterval(tick, 80);

const moodResult = document.getElementById("moodResult");
document.querySelectorAll(".mood button").forEach((btn) => {
  btn.addEventListener("click", () => {
    moodResult.textContent = `已收到你的反馈：${btn.dataset.mood}`;
  });
});

const form = document.getElementById("contactForm");
const formMsg = document.getElementById("formMsg");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  formMsg.textContent = "提交成功，我们会尽快与你联系。";
  form.reset();
});

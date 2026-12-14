const $ = (sel) => document.querySelector(sel);
const SCENARIOS = window.SCENARIOS;
const state = { order: [], index: 0, score: 0, streak: 0, best: 0 };

function shuffle(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function start() {
  state.order = shuffle(SCENARIOS);
  state.index = 0;
  state.score = 0;
  state.streak = 0;
  $("#intro").hidden = true;
  $("#done").hidden = true;
  $("#game").hidden = false;
  show();
}

function show() {
  const scenario = state.order[state.index];
  $("#progress").textContent = `${state.index + 1} / ${state.order.length}`;
  $("#streak").textContent = `Streak ${state.streak}`;
  $("#channel").textContent = scenario.channel;
  $("#sender").textContent = scenario.sender;
  $("#subject").textContent = scenario.subject;
  $("#body").textContent = scenario.body;
  $("#link").textContent = scenario.link || "";
  $("#link").hidden = !scenario.link;
  $("#feedback").hidden = true;
  $("#choices").hidden = false;
  document.querySelectorAll(".choice").forEach((button) => {
    button.disabled = false;
  });
}

function answer(choice) {
  const scenario = state.order[state.index];
  const correct = choice === scenario.answer;
  if (correct) {
    state.score += 1;
    state.streak += 1;
  } else {
    state.streak = 0;
  }

  document.querySelectorAll(".choice").forEach((button) => {
    button.disabled = true;
  });
  $("#choices").hidden = true;

  const verdict = $("#verdict");
  verdict.className = `verdict ${correct ? "good" : "bad"}`;
  verdict.textContent = correct
    ? `Correct — that one is ${scenario.answer}.`
    : `Missed — it is ${scenario.answer}.`;
  $("#flags").innerHTML = scenario.flags.map((flag) => `<li>${flag}</li>`).join("");
  $("#feedback").hidden = false;
  $("#next").focus();
}

function next() {
  state.index += 1;
  if (state.index >= state.order.length) {
    finish();
  } else {
    show();
  }
}

function rank(score) {
  if (score >= 11) return "Scam-proof. Send this to your family.";
  if (score >= 9) return "Sharp eye. A few clever fakes still get through.";
  if (score >= 6) return "Getting there — the tells are learnable.";
  return "Easy target. Two minutes of practice helps.";
}

function finish() {
  $("#game").hidden = true;
  $("#done").hidden = false;
  const total = state.order.length;
  $("#score").innerHTML = `${state.score}<span>/${total}</span>`;
  $("#rank").textContent = rank(state.score);
  state.best = Math.max(state.best, state.score);
  drawCard();
}

function drawCard() {
  const canvas = $("#card");
  const ctx = canvas.getContext("2d");
  const total = state.order.length;

  const bg = ctx.createLinearGradient(0, 0, 1200, 630);
  bg.addColorStop(0, "#0c0c0f");
  bg.addColorStop(1, "#1a1013");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 1200, 630);

  ctx.fillStyle = "#ff4d5e";
  ctx.beginPath();
  ctx.arc(1120, -30, 240, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#8df05a";
  ctx.beginPath();
  ctx.arc(-40, 680, 220, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#f5f1e8";
  ctx.font = "800 26px ui-sans-serif, system-ui, sans-serif";
  ctx.fillText("SCAM OR NOT?", 64, 86);

  ctx.font = "900 132px ui-sans-serif, system-ui, sans-serif";
  ctx.fillText(`${state.score}/${total}`, 60, 250);

  ctx.fillStyle = "#8df05a";
  ctx.font = "800 34px ui-sans-serif, system-ui, sans-serif";
  ctx.fillText(rank(state.score), 64, 314);

  ctx.fillStyle = "#c9c5bb";
  ctx.font = "600 26px ui-sans-serif, system-ui, sans-serif";
  ctx.fillText("Can you spot the AI-era scams?", 64, 400);

  ctx.fillStyle = "#8df05a";
  ctx.font = "800 28px ui-sans-serif, system-ui, sans-serif";
  ctx.fillText("aikyaam.github.io/scam-game", 64, 520);

  ctx.fillStyle = "#6f6c66";
  ctx.font = "600 18px ui-sans-serif, system-ui, sans-serif";
  ctx.fillText("built for poidh bounty #1586", 64, 560);
}

async function share() {
  const canvas = $("#card");
  const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
  const text = `I scored ${state.score}/${state.order.length} on Scam or Not? Can you spot the AI-era scams?`;
  const url = location.origin + location.pathname;
  const file = new File([blob], "scam-or-not.png", { type: "image/png" });

  if (navigator.canShare?.({ files: [file] })) {
    await navigator.share({ files: [file], title: "Scam or Not?", text });
  } else if (navigator.share) {
    await navigator.share({ title: "Scam or Not?", text, url });
  } else {
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "scam-or-not.png";
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  }
}

$("#start").addEventListener("click", start);
$("#again").addEventListener("click", start);
$("#next").addEventListener("click", next);
$("#share").addEventListener("click", share);
document.querySelectorAll(".choice").forEach((button) => {
  button.addEventListener("click", () => answer(button.dataset.answer));
});

if (new URLSearchParams(location.search).get("play") === "1") start();

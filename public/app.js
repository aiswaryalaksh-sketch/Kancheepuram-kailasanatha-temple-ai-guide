const keyStatusBadge = document.getElementById("keyStatusBadge");
const aiNoticeBanner = document.getElementById("aiNoticeBanner");
const responseHeading = document.getElementById("responseHeading");
const responseBody = document.getElementById("responseBody");
const personaSelect = document.getElementById("personaSelect");
const langSelect = document.getElementById("langSelect");
const externalAiToggle = document.getElementById("externalAiToggle");
const questionInput = document.getElementById("questionInput");
const askForm = document.getElementById("askForm");

async function loadSystemStatus() {
  try {
    const res = await fetch("/api/status");
    const data = await res.json();
    keyStatusBadge.textContent = data.aiKeyConfigured
      ? "AI Key Active"
      : "Key not set · Local Mode";
  } catch (err) {
    keyStatusBadge.textContent = "Local Mode";
  }
}

async function submitQuestion(questionText) {
  const question = questionText.trim();
  if (!question) return;

  responseHeading.textContent = "Consulting temple records...";
  responseBody.textContent = "";

  try {
    const res = await fetch("/api/ask", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        question,
        persona: personaSelect.value,
        lang: langSelect.value,
        useExternalAi: externalAiToggle.checked
      })
    });

    const data = await res.json();
    if (!res.ok) {
      responseHeading.textContent = "Notice";
      responseBody.textContent = data.error || "Unable to fetch answer.";
      return;
    }

    responseHeading.textContent = data.heading;
    responseBody.textContent = data.answer;

    if (data.aiNotice) {
      aiNoticeBanner.textContent = data.aiNotice;
      aiNoticeBanner.classList.remove("hidden");
    } else {
      aiNoticeBanner.classList.add("hidden");
    }
  } catch (err) {
    responseHeading.textContent = "Connection Error";
    responseBody.textContent = "Could not reach the local guide server.";
  }
}

document.querySelectorAll(".topic-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const q = btn.getAttribute("data-q");
    questionInput.value = q;
    submitQuestion(q);
  });
});

askForm.addEventListener("submit", (e) => {
  e.preventDefault();
  submitQuestion(questionInput.value);
});

loadSystemStatus();

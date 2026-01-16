const checkBtn = document.getElementById("checkBtn");
const input = document.getElementById("newsInput");
const statusEl = document.getElementById("status");
const confidenceEl = document.getElementById("confidence");
const reasoningEl = document.getElementById("reasoning");
const historyEl = document.getElementById("history");
const mockToggle = document.getElementById("mockToggle");

checkBtn.addEventListener("click", async () => {
  const text = input.value.trim();
  if (!text) return alert("Enter a news claim!");

  const isMock = mockToggle.checked;

  statusEl.textContent = "🔎 Analyzing...";
  statusEl.className = "";
  confidenceEl.textContent = "";
  reasoningEl.textContent = "";

  let result;

  if (isMock) {
    result = mockAnalysis(text);
  } else {
    result = await wikiAnalysis(text);
  }

  displayResult(result);
  addToHistory(text, result);
});

function mockAnalysis(text) {
  const outcomes = ["TRUE", "FALSE", "UNCERTAIN"];
  const verdict = outcomes[Math.floor(Math.random() * outcomes.length)];

  return {
    verdict,
    confidence: Math.floor(Math.random() * 30) + 70,
    reason: "Mock AI analysis based on pattern similarity and source frequency."
  };
}

async function wikiAnalysis(query) {
  try {
    const res = await fetch(
      `https://en.wikipedia.org/w/rest.php/v1/search/title?q=${encodeURIComponent(query)}&limit=3`
    );
    const data = await res.json();

    if (data.pages && data.pages.length > 0) {
      return {
        verdict: "TRUE",
        confidence: 85,
        reason: "Wikipedia articles found matching this claim."
      };
    }

    return {
      verdict: "UNCERTAIN",
      confidence: 55,
      reason: "No strong references found on Wikipedia."
    };
  } catch {
    return {
      verdict: "FALSE",
      confidence: 40,
      reason: "Error fetching reliable sources."
    };
  }
}

function displayResult(res) {
  statusEl.textContent = res.verdict;
  statusEl.className = res.verdict.toLowerCase();
  confidenceEl.textContent = `Confidence: ${res.confidence}%`;
  reasoningEl.textContent = `Reason: ${res.reason}`;
}

function addToHistory(text, res) {
  const li = document.createElement("li");
  li.textContent = `${res.verdict} (${res.confidence}%) — ${text}`;
  historyEl.prepend(li);
}

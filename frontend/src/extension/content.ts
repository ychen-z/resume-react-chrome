function extractTokens(text: string): string[] {
  return Array.from(
    new Set(
      text
        .toLowerCase()
        .split(/[^a-zA-Z\u4e00-\u9fa5\+\.#]/)
        .filter((w) => w && w.length >= 2 && w.length <= 30)
    )
  ).slice(0, 20);
}

function collectStructured() {
  const text = document.body ? document.body.innerText || "" : "";
  const tokens = extractTokens(text);
  const title = document.title || "页面";
  const isJob =
    /岗位|职位|要求|职责|任职|招聘|JD/.test(text) || /job|position|requirement/.test(text.toLowerCase());
  if (isJob) {
    return {
      kind: "job",
      job: {
        title,
        hardSkills: tokens.slice(0, 10).map((t) => ({ name: t, required: false, weight: 1 })),
        softSkills: [],
        fitCriteria: [],
      },
      candidate: null,
    };
  }
  return {
    kind: "candidate",
    candidate: {
      name: title,
      skills: tokens.slice(0, 10).map((t) => ({ name: t })),
    },
    job: null,
  };
}

function send() {
  const payload = collectStructured();
  const c: any = (window as any).chrome;
  if (c && c.runtime && c.runtime.sendMessage) {
    c.runtime.sendMessage({ type: "JOB_FIT_REQUEST", payload }, (resp: any) => {});
  }
}
if (
  document.readyState === "complete" ||
  document.readyState === "interactive"
) {
  send();
} else {
  window.addEventListener("DOMContentLoaded", send);
}

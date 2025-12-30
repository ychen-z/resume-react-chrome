const chromeObj: any = (globalThis as any).chrome;

function encodeUtf8ToBase64(s: string) {
  try {
    return btoa(unescape(encodeURIComponent(s)));
  } catch {
    return btoa(s);
  }
}

async function getLocal(key: string) {
  return new Promise<any>((resolve) => {
    if (!chromeObj?.storage?.local) return resolve(null);
    chromeObj.storage.local.get([key], (items: any) => resolve(items[key]));
  });
}

async function setLocal(key: string, value: any) {
  return new Promise<void>((resolve) => {
    if (!chromeObj?.storage?.local) return resolve();
    chromeObj.storage.local.set({ [key]: value }, () => resolve());
  });
}

chromeObj.runtime.onMessage.addListener(
  (message: any, sender: any, sendResponse: (resp: any) => void) => {
    if (message && message.type === "JOB_FIT_REQUEST") {
      (async () => {
        const payload = message.payload || {};
        if (payload.kind === "job" && payload.job) {
          await setLocal("job", payload.job);
        }
        if (payload.kind === "candidate" && payload.candidate) {
          await setLocal("candidate", payload.candidate);
        }
        const job =
          payload.kind === "job" && payload.job ? payload.job : await getLocal("job");
        const candidate =
          payload.kind === "candidate" && payload.candidate
            ? payload.candidate
            : await getLocal("candidate");
        const weights = { hardSkillsWeight: 1, softSkillsWeight: 1, fitWeight: 1 };
        let result: any = null;
        try {
          const res = await fetch("http://localhost:8010/score", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ candidate, job, weights }),
          });
          result = await res.json();
        } catch (e) {
          result = null;
        }
        const resultParam =
          result != null ? encodeUtf8ToBase64(JSON.stringify(result)) : "";
        const url =
          "http://localhost:8001/score" +
          (resultParam ? `?result=${encodeURIComponent(resultParam)}` : "");
        if (chromeObj?.tabs?.create) {
          chromeObj.tabs.create({ url });
        }
        sendResponse({ ok: true });
      })();
      return true;
    }
    return false;
  }
);

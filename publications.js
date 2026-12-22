// The downloadable file is also the source for individual citations.
async function addCitations() {
  const ja = document.documentElement.lang === "ja";
  const response = await fetch(document.querySelector("#bibliography").href);
  if (!response.ok) return;

  const bib = await response.text();
  for (const entry of bib.trim().split(/\r?\n(?=@)/)) {
    const key = entry.match(/^@\w+\{([^,]+),/)?.[1];
    const paper = key && document.getElementById(key);
    if (!paper || !paper.matches("article")) continue;

    const panel = document.createElement("details");
    const heading = document.createElement("summary");
    heading.textContent = "BibTeX";
    heading.setAttribute("aria-describedby", key + "-title");
    const citation = document.createElement("pre");
    citation.textContent = entry.trim();
    const copy = document.createElement("button");
    copy.type = "button";
    copy.setAttribute("aria-describedby", key + "-title");
    copy.textContent = ja ? "BibTeXをコピー" : "Copy BibTeX";
    const status = document.createElement("span");
    status.setAttribute("role", "status");
    copy.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(citation.textContent);
        status.textContent = ja ? "コピーしました" : "Copied";
      } catch {
        const selection = window.getSelection();
        selection.selectAllChildren(citation);
        status.textContent = ja ? "選択したテキストをコピーしてください" : "Copy the selected text manually.";
      }
    });
    panel.append(heading, citation, copy, status);
    paper.append(panel);
  }
}

addCitations().catch(() => {
  // Keep the static publication list and download link usable offline.
});

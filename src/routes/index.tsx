import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import { Qs, ESSAYS } from "@/lib/cyber-revision-data";
import "@/styles/cyber-revision.css";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Cyber Revision · Lectures 1–4 Practice Set" },
      {
        name: "description",
        content:
          "Interactive revision: MCQs, true/false, fill-in, matching and essay questions covering computers & networks, encryption basics, CIA triad, and classical ciphers.",
      },
      { property: "og:title", content: "Cyber Revision · Lectures 1–4" },
      {
        property: "og:description",
        content:
          "Practice set with worked explanations and model essay answers for the first four cybersecurity lectures.",
      },
    ],
  }),
  component: CyberRevisionPage,
});

function CyberRevisionPage() {
  useEffect(() => {
    // Imperative render — ported verbatim from the original standalone HTML.
    let nCorrect = 0,
      nWrong = 0,
      nAnswered = 0,
      streak = 0;
    const TOTAL = Qs.length;
    const matchStates: Record<number, { leftSel: number | null; matched: Record<number, number> }> = {};

    const typeLabel: Record<string, string> = {
      mcq: "MCQ",
      tf: "True / False",
      fill: "Fill Blank",
      match: "Matching",
    };
    const typeClass: Record<string, string> = {
      mcq: "tag-mcq",
      tf: "tag-tf",
      fill: "tag-fill",
      match: "tag-match",
    };
    const diffClass: Record<string, string> = {
      easy: "diff-easy",
      medium: "diff-medium",
      hard: "diff-hard",
    };

    function shuffle<T>(a: T[]): T[] {
      for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
      }
      return a;
    }

    function showFB(qi: number, ok: boolean, trap: string | undefined, explain: string) {
      const card = document.getElementById(`card-${qi}`);
      if (!card || card.classList.contains("answered")) return;
      card.classList.add("answered", ok ? "answered-correct" : "answered-wrong");
      nAnswered++;
      if (ok) {
        nCorrect++;
        streak++;
      } else {
        nWrong++;
        streak = 0;
      }
      const fb = document.getElementById(`fb-${qi}`);
      if (fb) {
        fb.innerHTML = `
          <div class="fb ${ok ? "fb-ok" : "fb-bad"}">
            <span class="fb-icon">${ok ? "✓" : "✗"}</span>
            <div>
              <strong>${ok ? "Correct" : "Not quite"}</strong>
              ${explain}
              ${trap ? `<div class="note-reveal">${trap}</div>` : ""}
            </div>
          </div>`;
      }
      updateUI();
      if (nAnswered === TOTAL) setTimeout(showResult, 1200);
    }

    function buildMCQ(q: any, qi: number) {
      const w = document.createElement("div");
      w.className = "options";
      const ltrs = ["A", "B", "C", "D"];
      q.opts.forEach((o: string, i: number) => {
        const btn = document.createElement("button");
        btn.className = "opt";
        btn.innerHTML = `<span class="opt-ltr">${ltrs[i]}</span><span>${o}</span>`;
        btn.onclick = () => {
          w.querySelectorAll<HTMLButtonElement>(".opt").forEach((b) => (b.disabled = true));
          const ok = i === q.ans;
          btn.classList.add(ok ? "correct-ans" : "wrong-ans");
          if (!ok) w.querySelectorAll(".opt")[q.ans]?.classList.add("correct-ans");
          showFB(qi, ok, q.trap, q.explain);
        };
        w.appendChild(btn);
      });
      return w;
    }

    function buildTF(q: any, qi: number) {
      const w = document.createElement("div");
      w.className = "tf-row";
      ["TRUE", "FALSE"].forEach((lbl) => {
        const btn = document.createElement("button");
        btn.className = `tf-btn tf-${lbl === "TRUE" ? "t" : "f"}`;
        btn.textContent = lbl;
        const chosen = lbl === "TRUE";
        btn.onclick = () => {
          w.querySelectorAll<HTMLButtonElement>(".tf-btn").forEach((b) => (b.disabled = true));
          const ok = chosen === q.ans;
          btn.classList.add(ok ? "correct-ans" : "wrong-ans");
          if (!ok) w.querySelectorAll(".tf-btn")[q.ans ? 0 : 1]?.classList.add("correct-ans");
          showFB(qi, ok, q.trap, q.explain);
        };
        w.appendChild(btn);
      });
      return w;
    }

    function buildFill(q: any, qi: number) {
      const w = document.createElement("div");
      const row = document.createElement("div");
      row.className = "fill-row";
      const inp = document.createElement("input");
      inp.className = "fill-inp";
      inp.type = "text";
      inp.placeholder = "Your answer…";
      const btn = document.createElement("button");
      btn.className = "go-btn";
      btn.textContent = "Submit";
      const check = () => {
        const val = inp.value.trim().toLowerCase();
        const accepted = q.blanks.map((b: string) => b.toLowerCase());
        const ok = accepted.some((a: string) => val === a || val === a.replace(/\s+/g, " "));
        inp.classList.add(ok ? "correct-ans" : "wrong-ans");
        inp.disabled = true;
        btn.disabled = true;
        showFB(qi, ok, q.trap, q.explain);
      };
      inp.addEventListener("keydown", (e) => {
        if (e.key === "Enter") check();
      });
      btn.onclick = check;
      row.appendChild(inp);
      row.appendChild(btn);
      w.appendChild(row);
      return w;
    }

    function buildMatch(q: any, qi: number) {
      const state = { leftSel: null as number | null, matched: {} as Record<number, number> };
      matchStates[qi] = state;
      const w = document.createElement("div");
      w.innerHTML = `<div class="match-instructions">Tip: click a term on the LEFT, then click its match on the RIGHT.</div>`;
      const cols = document.createElement("div");
      cols.className = "match-cols";
      const lCol = document.createElement("div");
      const rCol = document.createElement("div");
      lCol.innerHTML = '<div class="match-col-hdr">Term / Concept</div>';
      rCol.innerHTML = '<div class="match-col-hdr">Characteristic</div>';
      const rOrder = shuffle([...Array(q.pairs.length).keys()]);
      q.pairs.forEach((p: any, i: number) => {
        const el = document.createElement("div");
        el.className = "m-item";
        el.innerHTML = `<span class="m-dot"></span>${p.L}`;
        el.id = `match-left-${qi}-${i}`;
        el.onclick = () => {
          if (state.matched[i] !== undefined) return;
          if (state.leftSel !== null) {
            document.querySelector(`#match-left-${qi}-${state.leftSel}`)?.classList.remove("sel");
          }
          state.leftSel = i;
          el.classList.add("sel");
        };
        lCol.appendChild(el);
      });
      rOrder.forEach((ri) => {
        const el = document.createElement("div");
        el.className = "m-item";
        el.innerHTML = `<span class="m-dot"></span>${q.pairs[ri].R}`;
        el.onclick = () => {
          if (state.leftSel === null) return;
          if (Object.values(state.matched).includes(ri)) return;
          const li = state.leftSel;
          const ok = li === ri;
          const lEl = document.querySelector(`#match-left-${qi}-${li}`);
          if (ok) {
            state.matched[li] = ri;
            const num = Object.keys(state.matched).length;
            [lEl, el].forEach((e) => {
              if (!e) return;
              e.classList.remove("sel");
              e.classList.add("done");
              (e as HTMLElement).innerHTML += `<span class="m-badge">${num}</span>`;
            });
            if (Object.keys(state.matched).length === q.pairs.length) {
              document
                .querySelectorAll<HTMLElement>(`[id^="match-left-${qi}"]`)
                .forEach((e) => (e.onclick = null));
              showFB(qi, true, q.trap, q.explain);
            }
          } else {
            [lEl, el].forEach((e) => {
              if (!e) return;
              e.classList.add("shake");
              setTimeout(() => e.classList.remove("shake"), 350);
              (e as HTMLElement).style.borderColor = "var(--bad)";
              setTimeout(() => ((e as HTMLElement).style.borderColor = ""), 500);
            });
            lEl?.classList.remove("sel");
          }
          state.leftSel = null;
        };
        rCol.appendChild(el);
      });
      cols.appendChild(lCol);
      cols.appendChild(rCol);
      w.appendChild(cols);
      return w;
    }

    function makeCard(q: any, i: number) {
      const card = document.createElement("div");
      card.className = "q-card";
      card.id = `card-${i}`;
      card.dataset.trap = "TRAP";
      card.innerHTML = `
        <div class="q-meta">
          <span class="q-num">Q${i + 1}</span>
          <span class="type-tag ${typeClass[q.type] || "tag-mcq"}">${typeLabel[q.type] || "MCQ"}</span>
          <span class="diff-dot ${diffClass[q.diff]}"></span>
          <span class="diff-label">${q.diff}</span>
        </div>
        <div class="q-text">${q.text}</div>
        <div id="body-${i}"></div>
        <div id="fb-${i}"></div>
      `;
      const body = card.querySelector(`#body-${i}`)!;
      if (q.type === "mcq") body.appendChild(buildMCQ(q, i));
      if (q.type === "tf") body.appendChild(buildTF(q, i));
      if (q.type === "fill") body.appendChild(buildFill(q, i));
      if (q.type === "match") body.appendChild(buildMatch(q, i));
      return card;
    }

    function renderEssays() {
      const e = document.getElementById("essayContainer");
      if (!e) return;
      e.innerHTML = "";
      ESSAYS.forEach((es: any, i: number) => {
        const card = document.createElement("div");
        card.className = "essay-card";
        card.innerHTML = `
          <div class="essay-topic">${i + 1}. ${es.topic}</div>
          <div class="essay-q">${es.q}</div>
          <button class="essay-toggle" data-i="${i}">Show model answer</button>
          <div class="essay-model" id="model-${i}">${es.model}</div>`;
        e.appendChild(card);
      });
      e.querySelectorAll<HTMLButtonElement>(".essay-toggle").forEach((btn) => {
        btn.onclick = () => {
          const i = btn.dataset.i;
          const m = document.getElementById("model-" + i);
          if (!m) return;
          m.classList.toggle("show");
          btn.textContent = m.classList.contains("show") ? "Hide model answer" : "Show model answer";
        };
      });
    }

    function init() {
      const c = document.getElementById("qContainer");
      if (!c) return;
      c.innerHTML = "";
      let lastSec: string | null = null;
      Qs.forEach((q: any, i: number) => {
        if (q.sec !== lastSec) {
          lastSec = q.sec;
          const d = document.createElement("div");
          d.className = "section-divider";
          d.innerHTML = "<span>" + q.sec + "</span>";
          c.appendChild(d);
        }
        c.appendChild(makeCard(q, i));
      });
      renderEssays();
    }

    function updateUI() {
      const set = (id: string, v: string | number) => {
        const el = document.getElementById(id);
        if (el) el.textContent = String(v);
      };
      set("sv-score", nCorrect);
      set("sv-cor", nCorrect);
      set("sv-wrong", nWrong);
      set("sv-streak", streak);
      set("pb-txt", `${nAnswered} / ${TOTAL}`);
      const fill = document.getElementById("pb-fill");
      if (fill) fill.style.width = `${(nAnswered / TOTAL) * 100}%`;
    }

    function showResult() {
      const qc = document.getElementById("qContainer");
      if (qc) qc.style.display = "none";
      const rs = document.getElementById("result");
      if (rs) rs.style.display = "block";
      const pct = Math.round((nCorrect / TOTAL) * 100);
      document.getElementById("rRing")?.style.setProperty("--deg", `${pct * 3.6}deg`);
      const set = (id: string, v: string | number) => {
        const el = document.getElementById(id);
        if (el) el.textContent = String(v);
      };
      set("rPct", `${pct}%`);
      set("rCor", nCorrect);
      set("rWrg", nWrong);
      set("rTot", TOTAL);
      let title: string, sub: string;
      if (pct >= 85) {
        title = "Excellent";
        sub = "You have a strong grasp of lectures 1–4.";
      } else if (pct >= 65) {
        title = "Solid Work";
        sub = "Most concepts are clear — review the missed areas.";
      } else if (pct >= 45) {
        title = "Keep Going";
        sub = "Revisit the lecture notes for the topics you missed.";
      } else {
        title = "Needs Revision";
        sub = "Re-read the lecture notes and try again.";
      }
      set("rTitle", title);
      set("rSub", sub);
    }

    function restart() {
      nCorrect = 0;
      nWrong = 0;
      nAnswered = 0;
      streak = 0;
      for (const k in matchStates) delete matchStates[k];
      updateUI();
      const rs = document.getElementById("result");
      if (rs) rs.style.display = "none";
      const qc = document.getElementById("qContainer");
      if (qc) qc.style.display = "";
      init();
    }

    init();
    updateUI();
    const pbTxt = document.getElementById("pb-txt");
    if (pbTxt) pbTxt.textContent = `0 / ${TOTAL}`;

    const restartBtn = document.getElementById("restartBtn");
    restartBtn?.addEventListener("click", restart);

    return () => {
      restartBtn?.removeEventListener("click", restart);
    };
  }, []);

  return (
    <div className="cyber-revision-root">
      <div className="container">
        <header>
          <div className="brand-row">
            <div className="brand-mark" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2 4 5v6c0 5 3.4 9.4 8 11 4.6-1.6 8-6 8-11V5l-8-3Z" />
                <path d="m9 12 2 2 4-4" />
              </svg>
            </div>
            <div className="brand-chip">Cybersecurity · Revision Suite</div>
          </div>
          <h1>General Cyber <span className="accent">Revision</span></h1>
          <div className="sub-row">
            <span className="sub-chip chip-a">Computers &amp; Networks</span>
            <span className="sub-chip chip-b">Encryption Basics</span>
            <span className="sub-chip chip-c">CIA Triad</span>
            <span className="sub-chip chip-a">Classical Ciphers</span>
          </div>
          <div className="info-banner">
            <strong>Overview —</strong> a structured practice set spanning multiple-choice,
            true/false, fill-in, and matching questions across the first four lectures:
            computer &amp; network fundamentals, encryption basics, the CIA triad, and
            classical ciphers (ROT13 and Playfair). Each item is paired with a worked
            explanation, followed by written-response prompts with model answers.
          </div>
        </header>

        <div className="scorebar">
          <div className="sb-box">
            <div className="sb-val red" id="sv-score">0</div>
            <div className="sb-lbl">Score</div>
          </div>
          <div className="sb-box">
            <div className="sb-val green" id="sv-cor">0</div>
            <div className="sb-lbl">Correct</div>
          </div>
          <div className="sb-box">
            <div className="sb-val yellow" id="sv-wrong">0</div>
            <div className="sb-lbl">Wrong</div>
          </div>
          <div className="sb-box">
            <div className="sb-val cyan" id="sv-streak">0</div>
            <div className="sb-lbl">Streak</div>
          </div>
          <div className="sb-box progress-bar">
            <div className="pb-lbl">
              <span>Progress</span>
              <span id="pb-txt">0 / 0</span>
            </div>
            <div className="pb-track">
              <div className="pb-fill" id="pb-fill" style={{ width: "0%" }}></div>
            </div>
          </div>
        </div>

        <div id="qContainer"></div>

        <div id="result">
          <div className="result-ring" id="rRing">
            <div className="result-inner">
              <div className="result-pct" id="rPct">0%</div>
              <div className="result-lbl">Final Score</div>
            </div>
          </div>
          <div className="result-title" id="rTitle"></div>
          <div className="result-sub" id="rSub"></div>
          <div className="r-grid">
            <div className="r-box">
              <div className="r-box-val g" id="rCor">0</div>
              <div className="r-box-lbl">Correct</div>
            </div>
            <div className="r-box">
              <div className="r-box-val r" id="rWrg">0</div>
              <div className="r-box-lbl">Wrong</div>
            </div>
            <div className="r-box">
              <div className="r-box-val y" id="rTot">0</div>
              <div className="r-box-lbl">Total</div>
            </div>
          </div>
          <button className="restart" id="restartBtn" type="button">
            ↺ Try Again
          </button>
        </div>

        <div className="section-divider essay-head">
          <span>✍ Essay Questions · Lectures 1–4</span>
        </div>
        <div id="essayContainer"></div>

        <footer className="credit">General Cyber Revision · writ made by halla mohamed</footer>
      </div>
    </div>
  );
}

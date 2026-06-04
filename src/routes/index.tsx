/* eslint-disable @typescript-eslint/no-explicit-any */
import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import jsPDF from "jspdf";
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

const STORAGE_KEY = "cyber-revision-v3";

type Answer = { correct: boolean; user: any };
type SavedState = {
  answers: Record<number, Answer>;
  bookmarks: number[];
  sections: string[];
};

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

function stripHtml(s: string) {
  return (s || "").replace(/<[^>]+>/g, "");
}

function CyberRevisionPage() {
  const allSections = useMemo(
    () => Array.from(new Set(Qs.map((q: any) => q.sec))) as string[],
    [],
  );

  const [hydrated, setHydrated] = useState(false);
  const [selectedSections, setSelectedSections] = useState<Set<string>>(
    () => new Set(allSections),
  );
  const [answers, setAnswers] = useState<Record<number, Answer>>({});
  const [bookmarks, setBookmarks] = useState<Set<number>>(new Set());
  const [filterMode, setFilterMode] = useState<"all" | "wrong" | "bookmarks" | "unanswered">("all");

  // Hydrate from localStorage
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const s: SavedState = JSON.parse(raw);
        if (s.answers) setAnswers(s.answers);
        if (s.bookmarks) setBookmarks(new Set(s.bookmarks));
        if (s.sections?.length) setSelectedSections(new Set(s.sections));
      }
    } catch {
      /* ignore */
    }
    setHydrated(true);
  }, []);

  // Persist
  useEffect(() => {
    if (!hydrated) return;
    const data: SavedState = {
      answers,
      bookmarks: [...bookmarks],
      sections: [...selectedSections],
    };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      /* ignore */
    }
  }, [answers, bookmarks, selectedSections, hydrated]);

  const recordAnswer = useCallback((i: number, correct: boolean, user: any) => {
    setAnswers((prev) => (prev[i] ? prev : { ...prev, [i]: { correct, user } }));
  }, []);

  const toggleBookmark = (i: number) =>
    setBookmarks((prev) => {
      const n = new Set(prev);
      if (n.has(i)) n.delete(i);
      else n.add(i);
      return n;
    });

  const toggleSection = (sec: string) =>
    setSelectedSections((prev) => {
      const n = new Set(prev);
      if (n.has(sec)) n.delete(sec);
      else n.add(sec);
      return n;
    });

  const selectAllSections = () => setSelectedSections(new Set(allSections));
  const clearAllSections = () => setSelectedSections(new Set());

  const resetProgress = () => {
    if (confirm("Reset all progress (answers and bookmarks)?")) {
      setAnswers({});
      setBookmarks(new Set());
    }
  };

  // Filtered indices
  const visible = useMemo(() => {
    return Qs.map((_q: any, i: number) => i).filter((i: number) => {
      const q: any = Qs[i];
      if (!selectedSections.has(q.sec)) return false;
      if (filterMode === "wrong") return answers[i] && !answers[i].correct;
      if (filterMode === "bookmarks") return bookmarks.has(i);
      if (filterMode === "unanswered") return !answers[i];
      return true;
    });
  }, [selectedSections, answers, bookmarks, filterMode]);

  const stats = useMemo(() => {
    const list = Object.values(answers);
    const correct = list.filter((a) => a.correct).length;
    const wrong = list.length - correct;
    return { correct, wrong, total: Qs.length, answered: list.length };
  }, [answers]);

  const wrongCount = stats.wrong;
  const bookmarkCount = bookmarks.size;

  /* ── EXPORTS ── */
  const exportCSV = () => {
    const rows: string[][] = [
      ["#", "Section", "Type", "Difficulty", "Question", "Result", "Bookmarked"],
    ];
    Qs.forEach((q: any, i: number) => {
      const a = answers[i];
      rows.push([
        String(i + 1),
        q.sec,
        q.type,
        q.diff,
        stripHtml(q.text),
        a ? (a.correct ? "Correct" : "Wrong") : "—",
        bookmarks.has(i) ? "Yes" : "No",
      ]);
    });
    const csv = rows
      .map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(","))
      .join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "cyber-revision-results.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  const exportPDF = () => {
    const doc = new jsPDF();
    doc.setFontSize(16);
    doc.text("General Cyber Revision — Results", 14, 18);
    doc.setFontSize(10);
    doc.text(
      `Prepared by Halla Mohamed  ·  Score: ${stats.correct}/${stats.total}  ·  Wrong: ${stats.wrong}  ·  Bookmarked: ${bookmarkCount}`,
      14,
      26,
    );
    let y = 36;
    Qs.forEach((q: any, i: number) => {
      const a = answers[i];
      const status = a ? (a.correct ? "[OK]" : "[X]") : "[ ]";
      const flag = bookmarks.has(i) ? " *" : "";
      const text = stripHtml(q.text);
      const line = `${status}${flag} Q${i + 1} [${q.sec}] ${text}`;
      const wrapped = doc.splitTextToSize(line, 180);
      if (y + wrapped.length * 5 > 285) {
        doc.addPage();
        y = 18;
      }
      doc.text(wrapped, 14, y);
      y += wrapped.length * 5 + 2;
    });
    doc.save("cyber-revision-results.pdf");
  };

  // Group visible by section for divider rendering
  const grouped = useMemo(() => {
    const out: { sec: string; indices: number[] }[] = [];
    let last: string | null = null;
    visible.forEach((i) => {
      const sec = (Qs[i] as any).sec;
      if (sec !== last) {
        out.push({ sec, indices: [] });
        last = sec;
      }
      out[out.length - 1].indices.push(i);
    });
    return out;
  }, [visible]);

  const allDone = stats.answered === Qs.length && Qs.length > 0;
  const pct = Math.round((stats.correct / Qs.length) * 100);

  return (
    <div className="cyber-revision-root">
      <div className="container">
        <header>
          <div className="brand-row">
            <div className="brand-mark" aria-hidden="true">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 2 4 5v6c0 5 3.4 9.4 8 11 4.6-1.6 8-6 8-11V5l-8-3Z" />
                <path d="m9 12 2 2 4-4" />
              </svg>
            </div>
            <div className="brand-chip">Cybersecurity · Revision Suite</div>
          </div>
          <h1>
            General Cyber <span className="accent">Revision</span>
          </h1>
          <div className="sub-row">
            <span className="sub-chip chip-a">Computers &amp; Networks</span>
            <span className="sub-chip chip-b">Encryption Basics</span>
            <span className="sub-chip chip-c">CIA Triad</span>
            <span className="sub-chip chip-a">Classical Ciphers</span>
          </div>
          <div className="info-banner">
            <strong>Overview —</strong> a structured practice set spanning multiple-choice,
            true/false, fill-in, and matching questions across the first four lectures.
            Progress and bookmarks are saved automatically; results can be exported.
          </div>
        </header>

        {/* Scorebar */}
        <div className="scorebar">
          <div className="sb-box">
            <div className="sb-val red">{stats.correct}</div>
            <div className="sb-lbl">Score</div>
          </div>
          <div className="sb-box">
            <div className="sb-val green">{stats.correct}</div>
            <div className="sb-lbl">Correct</div>
          </div>
          <div className="sb-box">
            <div className="sb-val yellow">{stats.wrong}</div>
            <div className="sb-lbl">Wrong</div>
          </div>
          <div className="sb-box">
            <div className="sb-val cyan">{bookmarkCount}</div>
            <div className="sb-lbl">Bookmarks</div>
          </div>
          <div className="sb-box progress-bar">
            <div className="pb-lbl">
              <span>Progress</span>
              <span>
                {stats.answered} / {Qs.length}
              </span>
            </div>
            <div className="pb-track">
              <div
                className="pb-fill"
                style={{ width: `${(stats.answered / Qs.length) * 100}%` }}
              />
            </div>
          </div>
        </div>

        {/* Toolbar */}
        <div className="toolbar">
          <div className="toolbar-row">
            <span className="toolbar-label">Sections</span>
            {allSections.map((sec) => (
              <button
                key={sec}
                type="button"
                className={`chip-btn ${selectedSections.has(sec) ? "active" : ""}`}
                onClick={() => toggleSection(sec)}
              >
                {sec}
              </button>
            ))}
            <button type="button" className="chip-btn" onClick={selectAllSections}>
              All
            </button>
            <button type="button" className="chip-btn" onClick={clearAllSections}>
              None
            </button>
          </div>
          <div className="toolbar-row">
            <span className="toolbar-label">View</span>
            <button
              type="button"
              className={`chip-btn ${filterMode === "all" ? "active" : ""}`}
              onClick={() => setFilterMode("all")}
            >
              All ({Qs.length})
            </button>
            <button
              type="button"
              className={`chip-btn ${filterMode === "unanswered" ? "active" : ""}`}
              onClick={() => setFilterMode("unanswered")}
            >
              Unanswered ({Qs.length - stats.answered})
            </button>
            <button
              type="button"
              className={`chip-btn ${filterMode === "wrong" ? "active" : ""}`}
              onClick={() => setFilterMode("wrong")}
              disabled={wrongCount === 0}
            >
              Review Wrong ({wrongCount})
            </button>
            <button
              type="button"
              className={`chip-btn ${filterMode === "bookmarks" ? "active" : ""}`}
              onClick={() => setFilterMode("bookmarks")}
              disabled={bookmarkCount === 0}
            >
              ★ Bookmarks ({bookmarkCount})
            </button>
          </div>
          <div className="toolbar-row">
            <span className="toolbar-label">Export</span>
            <button type="button" className="chip-btn" onClick={exportPDF}>
              Download PDF
            </button>
            <button type="button" className="chip-btn" onClick={exportCSV}>
              Download CSV
            </button>
            <button type="button" className="chip-btn danger" onClick={resetProgress}>
              Reset Progress
            </button>
          </div>
        </div>

        {/* Final result banner when everything answered */}
        {allDone && filterMode === "all" && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="info-banner"
            style={{ borderColor: "var(--good)" }}
          >
            <strong>All done — {pct}%</strong> ({stats.correct}/{Qs.length} correct).
            {wrongCount > 0 && (
              <>
                {" "}
                <button
                  type="button"
                  className="chip-btn active"
                  style={{ marginLeft: 8 }}
                  onClick={() => setFilterMode("wrong")}
                >
                  Review {wrongCount} wrong →
                </button>
              </>
            )}
          </motion.div>
        )}

        {/* Questions */}
        <div id="qContainer">
          {grouped.length === 0 && (
            <div className="empty-state">
              No questions match this filter. Try selecting more sections or switching view.
            </div>
          )}
          {grouped.map((g) => (
            <div key={g.sec}>
              <div className="section-divider">
                <span>{g.sec}</span>
              </div>
              <AnimatePresence mode="popLayout">
                {g.indices.map((i) => (
                  <motion.div
                    key={i}
                    layout
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25, ease: "easeOut" }}
                  >
                    <QuestionCard
                      q={Qs[i] as any}
                      index={i}
                      answer={answers[i]}
                      bookmarked={bookmarks.has(i)}
                      onAnswer={recordAnswer}
                      onToggleBookmark={toggleBookmark}
                    />
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          ))}
        </div>

        {/* Essays */}
        <div className="section-divider essay-head">
          <span>Written Response · Lectures 1–4</span>
        </div>
        <div id="essayContainer">
          {ESSAYS.map((es: any, i: number) => (
            <EssayCard key={i} essay={es} index={i} />
          ))}
        </div>

        <footer className="credit">General Cyber Revision — prepared by Halla Mohamed</footer>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────── */
/* Question Card                                                */
/* ─────────────────────────────────────────────────────────── */
function QuestionCard({
  q,
  index,
  answer,
  bookmarked,
  onAnswer,
  onToggleBookmark,
}: {
  q: any;
  index: number;
  answer: Answer | undefined;
  bookmarked: boolean;
  onAnswer: (i: number, correct: boolean, user: any) => void;
  onToggleBookmark: (i: number) => void;
}) {
  const cardClass = `q-card ${
    answer ? (answer.correct ? "answered answered-correct" : "answered answered-wrong") : ""
  }`;

  return (
    <div className={cardClass} id={`card-${index}`}>
      <button
        type="button"
        className={`bookmark-btn ${bookmarked ? "active" : ""}`}
        onClick={() => onToggleBookmark(index)}
        aria-label={bookmarked ? "Remove bookmark" : "Bookmark question"}
        title={bookmarked ? "Remove bookmark" : "Bookmark question"}
      >
        {bookmarked ? "★" : "☆"}
      </button>
      <div className="q-meta">
        <span className="q-num">Q{index + 1}</span>
        <span className={`type-tag ${typeClass[q.type] || "tag-mcq"}`}>
          {typeLabel[q.type] || "MCQ"}
        </span>
        <span className={`diff-dot ${diffClass[q.diff]}`}></span>
        <span className="diff-label">{q.diff}</span>
      </div>
      <div className="q-text" dangerouslySetInnerHTML={{ __html: q.text }} />
      <div>
        {q.type === "mcq" && (
          <MCQBody q={q} index={index} answer={answer} onAnswer={onAnswer} />
        )}
        {q.type === "tf" && (
          <TFBody q={q} index={index} answer={answer} onAnswer={onAnswer} />
        )}
        {q.type === "fill" && (
          <FillBody q={q} index={index} answer={answer} onAnswer={onAnswer} />
        )}
        {q.type === "match" && (
          <MatchBody q={q} index={index} answer={answer} onAnswer={onAnswer} />
        )}
      </div>
      <AnimatePresence>
        {answer && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
          >
            <div className={`fb ${answer.correct ? "fb-ok" : "fb-bad"}`}>
              <span className="fb-icon">{answer.correct ? "✓" : "✗"}</span>
              <div>
                <strong>{answer.correct ? "Correct" : "Not quite"}</strong>
                <span dangerouslySetInnerHTML={{ __html: " " + q.explain }} />
                {q.trap && <div className="note-reveal">{q.trap}</div>}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ── MCQ ── */
function MCQBody({
  q,
  index,
  answer,
  onAnswer,
}: {
  q: any;
  index: number;
  answer: Answer | undefined;
  onAnswer: (i: number, correct: boolean, user: any) => void;
}) {
  const ltrs = ["A", "B", "C", "D"];
  const chosen = answer?.user as number | undefined;
  return (
    <div className="options">
      {q.opts.map((o: string, i: number) => {
        const isCorrect = i === q.ans;
        const isChosen = chosen === i;
        let cls = "opt";
        if (answer) {
          if (isCorrect) cls += " correct-ans";
          else if (isChosen) cls += " wrong-ans";
        }
        return (
          <button
            key={i}
            type="button"
            className={cls}
            disabled={!!answer}
            onClick={() => onAnswer(index, isCorrect, i)}
          >
            <span className="opt-ltr">{ltrs[i]}</span>
            <span dangerouslySetInnerHTML={{ __html: o }} />
          </button>
        );
      })}
    </div>
  );
}

/* ── TF ── */
function TFBody({
  q,
  index,
  answer,
  onAnswer,
}: {
  q: any;
  index: number;
  answer: Answer | undefined;
  onAnswer: (i: number, correct: boolean, user: any) => void;
}) {
  const chosen = answer?.user as boolean | undefined;
  const items: { label: string; val: boolean; cls: string }[] = [
    { label: "TRUE", val: true, cls: "tf-t" },
    { label: "FALSE", val: false, cls: "tf-f" },
  ];
  return (
    <div className="tf-row">
      {items.map((it) => {
        const isCorrect = it.val === q.ans;
        const isChosen = chosen === it.val;
        let cls = `tf-btn ${it.cls}`;
        if (answer) {
          if (isCorrect) cls += " correct-ans";
          else if (isChosen) cls += " wrong-ans";
        }
        return (
          <button
            key={it.label}
            type="button"
            className={cls}
            disabled={!!answer}
            onClick={() => onAnswer(index, isCorrect, it.val)}
          >
            {it.label}
          </button>
        );
      })}
    </div>
  );
}

/* ── FILL ── */
function FillBody({
  q,
  index,
  answer,
  onAnswer,
}: {
  q: any;
  index: number;
  answer: Answer | undefined;
  onAnswer: (i: number, correct: boolean, user: any) => void;
}) {
  const [val, setVal] = useState<string>(answer?.user ?? "");
  const submit = () => {
    if (answer) return;
    const v = val.trim().toLowerCase();
    const ok = q.blanks.some(
      (b: string) => v === b.toLowerCase() || v === b.toLowerCase().replace(/\s+/g, " "),
    );
    onAnswer(index, ok, val);
  };
  const cls = `fill-inp ${answer ? (answer.correct ? "correct-ans" : "wrong-ans") : ""}`;
  return (
    <div className="fill-row">
      <input
        className={cls}
        type="text"
        placeholder="Your answer…"
        value={val}
        disabled={!!answer}
        onChange={(e) => setVal(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && submit()}
      />
      <button type="button" className="go-btn" disabled={!!answer} onClick={submit}>
        Submit
      </button>
    </div>
  );
}

/* ── MATCH ── */
function MatchBody({
  q,
  index,
  answer,
  onAnswer,
}: {
  q: any;
  index: number;
  answer: Answer | undefined;
  onAnswer: (i: number, correct: boolean, user: any) => void;
}) {
  const [rOrder] = useState<number[]>(() => {
    const a = [...Array(q.pairs.length).keys()];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  });
  const [leftSel, setLeftSel] = useState<number | null>(null);
  const [matched, setMatched] = useState<Record<number, number>>({});
  const [shake, setShake] = useState<{ l?: number; r?: number }>({});

  const clickLeft = (li: number) => {
    if (answer || matched[li] !== undefined) return;
    setLeftSel(li);
  };
  const clickRight = (ri: number) => {
    if (answer || leftSel === null) return;
    if (Object.values(matched).includes(ri)) return;
    const li = leftSel;
    if (li === ri) {
      const next = { ...matched, [li]: ri };
      setMatched(next);
      setLeftSel(null);
      if (Object.keys(next).length === q.pairs.length) {
        onAnswer(index, true, next);
      }
    } else {
      setShake({ l: li, r: ri });
      setTimeout(() => setShake({}), 360);
      setLeftSel(null);
    }
  };

  return (
    <div>
      <div className="match-instructions">
        Tip: click a term on the LEFT, then click its match on the RIGHT.
      </div>
      <div className="match-cols">
        <div>
          <div className="match-col-hdr">Term / Concept</div>
          {q.pairs.map((p: any, i: number) => {
            const done = matched[i] !== undefined || !!answer;
            let cls = "m-item";
            if (matched[i] !== undefined || answer) cls += " done";
            else if (leftSel === i) cls += " sel";
            if (shake.l === i) cls += " shake";
            const num =
              matched[i] !== undefined
                ? Object.keys(matched).indexOf(String(i)) + 1
                : null;
            return (
              <div
                key={i}
                className={cls}
                onClick={() => clickLeft(i)}
                style={{ cursor: done ? "default" : "pointer" }}
              >
                <span className="m-dot"></span>
                <span dangerouslySetInnerHTML={{ __html: p.L }} />
                {num !== null && <span className="m-badge">{num}</span>}
              </div>
            );
          })}
        </div>
        <div>
          <div className="match-col-hdr">Characteristic</div>
          {rOrder.map((ri) => {
            const taken = Object.values(matched).includes(ri);
            let cls = "m-item";
            if (taken || answer) cls += " done";
            if (shake.r === ri) cls += " shake";
            return (
              <div
                key={ri}
                className={cls}
                onClick={() => clickRight(ri)}
                style={{ cursor: taken || answer ? "default" : "pointer" }}
              >
                <span className="m-dot"></span>
                <span dangerouslySetInnerHTML={{ __html: q.pairs[ri].R }} />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ── Essay ── */
function EssayCard({ essay, index }: { essay: any; index: number }) {
  const [show, setShow] = useState(false);
  return (
    <div className="essay-card">
      <div className="essay-topic">
        {index + 1}. {essay.topic}
      </div>
      <div className="essay-q" dangerouslySetInnerHTML={{ __html: essay.q }} />
      <button type="button" className="essay-toggle" onClick={() => setShow((s) => !s)}>
        {show ? "Hide model answer" : "Show model answer"}
      </button>
      <div
        className={`essay-model ${show ? "show" : ""}`}
        dangerouslySetInnerHTML={{ __html: essay.model }}
      />
    </div>
  );
}

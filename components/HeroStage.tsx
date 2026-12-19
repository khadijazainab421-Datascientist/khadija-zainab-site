/**
 * Hero window: three "issues" take turns in one window, one each for
 * cybersecurity, data cleaning and machine learning. CSS only; with
 * reduced motion the first scene stays still.
 */
export function HeroStage() {
  const row = { display: "grid", gridTemplateColumns: "1fr 1fr", fontFamily: "var(--f-mono)", fontSize: ".85rem", borderBottom: "1px solid var(--rule)", padding: ".45rem 0" } as const;
  return (
    <div className="stage" aria-hidden>
      <div className="window">
        <div className="window__bar"><span className="window__dots"><i /><i /><i /></span>the_in_between.py</div>
        {/* Scene 1: phishing */}
        <div className="stage__scene">
          <p className="kicker kicker--red" style={{ margin: 0 }}>Issue 03 / Cyber security</p>
          <p style={{ fontFamily: "var(--f-mono)", fontSize: ".85rem", margin: ".9rem 0 .3rem" }}>
            <b>From:</b> <span style={{ color: "var(--red-ink)" }}>alerts@northwind-help.co</span>
          </p>
          <p style={{ fontWeight: 900, fontSize: "1.45rem", letterSpacing: "-0.03em", margin: "0 0 .6rem", lineHeight: 1.1 }}>URGENT: Account closes TODAY</p>
          <p style={{ fontFamily: "var(--f-serif)", fontStyle: "italic", fontSize: "1.1rem", margin: 0, lineHeight: 1.4 }}>
            Dear Costumer, verify your login and the 6-digit code we just sent you.
          </p>
          <div style={{ display: "flex", gap: ".6rem", alignItems: "center", marginTop: "1.1rem" }}>
            <span style={{ background: "var(--blue)", color: "var(--paper)", fontWeight: 800, padding: ".6rem 1rem", borderRadius: 4 }}>Log in to verify</span>
            <span className="num-badge">5</span>
          </div>
          <div style={{ marginTop: "1.3rem", display: "grid", gap: ".35rem" }}>
            {[["P(phishing)", "0.99", "var(--red)"], ["TF-IDF terms", "urgent · verify · code", "var(--ink)"]].map(([k, v, c]) => (
              <div key={k} style={{ display: "flex", justifyContent: "space-between", fontFamily: "var(--f-mono)", fontSize: ".8rem", borderTop: "1.5px solid var(--ink)", paddingTop: ".35rem" }}>
                <span>{k}</span><b style={{ color: c }}>{v}</b>
              </div>
            ))}
          </div>
        </div>
        {/* Scene 2: clean data */}
        <div className="stage__scene">
          <p className="kicker kicker--blue" style={{ margin: 0 }}>Issue 02 / Data science</p>
          <p className="display" style={{ fontSize: "2.3rem", margin: ".8rem 0 1rem" }}>Clean data <em className="plain">beats</em> clever <strong>models.</strong></p>
          {[["12/01/26", "2026-01-12"], ["Jan 12", "2026-01-12"], ["lahore · LHR", "Lahore"], ["??", "Karachi"]].map(([a, b], i) => (
            <div key={i} style={row}>
              <span style={{ color: a === "??" ? "var(--red-ink)" : "var(--muted)", textDecoration: "line-through" }}>{a}</span>
              <span><span style={{ color: "var(--red)" }}>→</span> {b}</span>
            </div>
          ))}
        </div>
        {/* Scene 3: model check */}
        <div className="stage__scene">
          <p className="kicker" style={{ margin: 0 }}>Project log / Churn model</p>
          <div style={{ display: "flex", alignItems: "end", gap: ".8rem", height: "9.5rem", marginTop: "1rem", borderBottom: "3px solid var(--ink)" }}>
            {[["0–12", 47.4], ["13–24", 28.7], ["25–48", 20.4], ["49–72", 9.5]].map(([k, v], i) => (
              <div key={k as string} style={{ flex: 1, display: "grid", gap: ".3rem", alignContent: "end", height: "100%" }}>
                <span style={{ fontFamily: "var(--f-mono)", fontSize: ".75rem", textAlign: "center" }}>{v}%</span>
                <span className="grow-y" style={{ display: "block", height: `${(v as number) * 2.6}px`, background: i === 0 ? "var(--red)" : "var(--ink)", borderRadius: "4px 4px 0 0" }} />
              </div>
            ))}
          </div>
          <p style={{ fontFamily: "var(--f-mono)", fontSize: ".72rem", margin: ".4rem 0 0", color: "var(--muted)" }}>CHURN RATE BY TENURE (MONTHS)</p>
          <p style={{ fontFamily: "var(--f-serif)", fontStyle: "italic", fontSize: "1.1rem", margin: ".8rem 0 0" }}>
            Accuracy 79.91% against a 73.5% &ldquo;nobody leaves&rdquo; baseline.
          </p>
        </div>
      </div>
      <span className="stage__tag stage__tag--a">Data scientist</span>
      <span className="stage__tag stage__tag--b">Security-minded</span>
    </div>
  );
}

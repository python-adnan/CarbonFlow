import { useEffect, useMemo, useRef, useState } from "react";

type IconName =
  | "arrow"
  | "bolt"
  | "check"
  | "chevron"
  | "clock"
  | "document"
  | "grid"
  | "layers"
  | "menu"
  | "money"
  | "plus"
  | "search"
  | "shield"
  | "upload"
  | "warning"
  | "x";

function Icon({ name, size = 18 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, React.ReactNode> = {
    arrow: <><path d="M5 12h14" /><path d="m14 7 5 5-5 5" /></>,
    bolt: <path d="m13 2-9 11h7l-1 9 9-12h-7z" />,
    check: <path d="m5 12 4 4L19 6" />,
    chevron: <path d="m9 18 6-6-6-6" />,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    document: <><path d="M6 2h8l4 4v16H6z" /><path d="M14 2v5h5M9 12h6M9 16h6" /></>,
    grid: <><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></>,
    layers: <><path d="m12 2 9 5-9 5-9-5z" /><path d="m3 12 9 5 9-5M3 17l9 5 9-5" /></>,
    menu: <><path d="M4 7h16M4 12h16M4 17h16" /></>,
    money: <><path d="M4 5h16v14H4z" /><path d="M8 12h.01M16 12h.01" /><circle cx="12" cy="12" r="2.5" /></>,
    plus: <><path d="M12 5v14M5 12h14" /></>,
    search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
    shield: <><path d="M12 2 4 5v6c0 5 3.4 9 8 11 4.6-2 8-6 8-11V5z" /><path d="m9 12 2 2 4-5" /></>,
    upload: <><path d="M12 16V3m0 0L7 8m5-5 5 5" /><path d="M4 15v5h16v-5" /></>,
    warning: <><path d="M12 3 2 21h20z" /><path d="M12 9v5M12 18h.01" /></>,
    x: <><path d="m6 6 12 12M18 6 6 18" /></>,
  };
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      {paths[name]}
    </svg>
  );
}

function Mark({ inverse = false }: { inverse?: boolean }) {
  return (
    <span className={`mark ${inverse ? "mark--inverse" : ""}`} aria-hidden="true">
      <i />
      <i />
      <i />
    </span>
  );
}

function Logo({ inverse = false }: { inverse?: boolean }) {
  return (
    <span className="logo">
      <Mark inverse={inverse} />
      <strong>CarbonFlow</strong>
    </span>
  );
}

const references = [
  ["Mercury", "Quiet monetary hierarchy", "Progressive financial disclosure", "Open balance sheet", "Avoid startup-banking pastiche"],
  ["Linear", "Optical precision", "Low-noise navigation", "Context over chrome", "Avoid dark-product sameness"],
  ["Stripe", "Complex data made legible", "Layered detail on demand", "Annotated transaction flow", "Avoid decorative gradients"],
  ["Attio", "Records feel spatial", "Fast contextual inspection", "Split workspace", "Avoid CRM language"],
  ["Ramp", "Money tied to action", "Recommendations show consequence", "Exposure-to-action cue", "Avoid alarm-heavy savings claims"],
  ["Watershed", "Mature climate restraint", "Evidence before advocacy", "Editorial data story", "Avoid broad ESG abstraction"],
  ["Carbonfuture", "Traceability builds trust", "Lifecycle clarity", "Evidence lineage", "Avoid marketplace cues"],
  ["Vercel Geist", "Systematic precision", "Predictable interaction states", "Compact controls", "Avoid monochrome severity"],
  ["Resend", "Distinctive typographic voice", "Concise product language", "One clear action", "Avoid developer-only tone"],
  ["Denovers", "Impact and finance coexist", "Readable at a glance", "Organic data geometry", "Avoid aesthetic-only charts"],
];

function Landing({ onEnter }: { onEnter: () => void }) {
  const [menu, setMenu] = useState(false);
  return (
    <main className="landing">
      <header className="site-header">
        <a href="#top" aria-label="CarbonFlow home"><Logo /></a>
        <nav className={menu ? "site-nav site-nav--open" : "site-nav"} aria-label="Main navigation">
          <a href="#system">How it works</a>
          <a href="#product">Product</a>
          <a href="#principles">Research</a>
        </nav>
        <button className="text-button desktop-action" onClick={onEnter}>Open demonstration <Icon name="arrow" /></button>
        <button className="icon-button mobile-menu" onClick={() => setMenu(!menu)} aria-label="Toggle menu"><Icon name={menu ? "x" : "menu"} /></button>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="folio">Carbon revenue operations / 01</p>
          <h1>Impact only counts<br />when it <em>delivers.</em></h1>
          <p className="hero-intro">CarbonFlow turns project evidence into commercial clarity—so teams can find blockers, protect commitments and move revenue forward.</p>
          <button className="primary-button" onClick={onEnter}>Explore the recovery engine <Icon name="arrow" /></button>
          <p className="prototype-note"><span /> Interactive prototype · EcoHarvest Energy</p>
        </div>

        <div className="hero-ledger" aria-label="Evidence to revenue visualization">
          <div className="ledger-head">
            <span>Revenue pipeline</span>
            <span>FY 2026 forecast</span>
          </div>
          <div className="ledger-value">
            <small>Projected gross sales</small>
            <strong>$150,000</strong>
            <span>10,000 tCO₂e × $15</span>
          </div>
          <div className="flow-field">
            <svg viewBox="0 0 680 250" role="img" aria-label="Eight thousand evidence-complete credits and two thousand credits exposed by missing evidence">
              <defs>
                <pattern id="hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                  <line x1="0" y1="0" x2="0" y2="8" stroke="currentColor" strokeWidth="2" />
                </pattern>
              </defs>
              <path className="flow-base" d="M20 126C115 126 114 42 220 42S330 153 430 153s119-61 230-61" />
              <path className="flow-live" d="M20 126C115 126 114 42 220 42S330 153 430 153s119-61 230-61" />
              <path className="flow-gap" d="M430 153c45 0 75-14 108-30" />
              <circle cx="430" cy="153" r="10" />
              <circle cx="430" cy="153" r="24" className="pulse-ring" />
            </svg>
            <div className="flow-label flow-label--start"><b>8,000</b><span>evidence complete</span></div>
            <button className="gap-note" onClick={onEnter}>
              <span className="status-dot" />
              <small>Evidence gap</small>
              <b>$30,000 exposed</b>
              <span>Calibration certificate <Icon name="arrow" size={15} /></span>
            </button>
            <div className="flow-label flow-label--end"><b>9,000</b><span>buyer commitment</span></div>
          </div>
          <div className="ledger-foot">
            <span><i className="line live" /> Evidence complete</span>
            <span><i className="line gap" /> Constrained</span>
            <b>1,000 credit shortfall</b>
          </div>
        </div>
      </section>

      <section className="thesis" id="system">
        <p className="vertical-label">THE COMMERCIAL PROBLEM</p>
        <div>
          <p className="section-index">02 / Evidence has a balance-sheet consequence</p>
          <h2>A missing document is not an admin problem. <em>It is a delivery risk.</em></h2>
        </div>
        <div className="thesis-aside">
          <span className="huge-number">$30k</span>
          <p>Projected sales associated with one unresolved calibration certificate.</p>
        </div>
      </section>

      <section className="system-section" id="product">
        <div className="section-heading">
          <p className="section-index">03 / One operational system</p>
          <h2>From source evidence<br />to financial outlook.</h2>
          <p>Every signal keeps its commercial context. Teams see what is missing, what it affects and what to do next.</p>
        </div>
        <div className="system-map">
          {[
            ["01", "Ingest", "Monitoring reports, spreadsheets and buyer contracts"],
            ["02", "Interpret", "Extract values with source-level confidence"],
            ["03", "Diagnose", "Connect evidence gaps to forecast delivery"],
            ["04", "Act", "Assign owners and dispatch authorized workflows"],
            ["05", "Recalculate", "Update readiness and modeled exposure"],
          ].map(([n, title, copy], i) => (
            <div className="system-row" key={title}>
              <span>{n}</span>
              <div className="system-node"><i />{i < 4 && <b />}</div>
              <h3>{title}</h3>
              <p>{copy}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="product-preview">
        <div className="preview-copy">
          <p className="section-index light">04 / The command center</p>
          <h2>Know what stands<br />between impact<br />and revenue.</h2>
          <p>Not another sustainability dashboard. A working financial view of project readiness, buyer obligations and evidence risk.</p>
          <button className="inverse-button" onClick={onEnter}>Enter workspace <Icon name="arrow" /></button>
        </div>
        <div className="mini-command">
          <div className="mini-top"><Logo inverse /><span>EcoHarvest Energy</span></div>
          <div className="mini-title"><small>Revenue overview</small><b>$150,000</b></div>
          <div className="mini-bars">
            <div><span>Forecast volume</span><b>10,000</b><i style={{ width: "100%" }} /></div>
            <div><span>Evidence complete</span><b>8,000</b><i style={{ width: "80%" }} /></div>
            <div className="at-risk"><span>Contracted</span><b>9,000</b><i style={{ width: "90%" }} /></div>
          </div>
          <div className="mini-alert"><Icon name="warning" /><span>Calibration certificate missing</span><b>$30,000</b></div>
        </div>
      </section>

      <section className="research" id="principles">
        <div className="research-head">
          <div>
            <p className="section-index">05 / Design provenance</p>
            <h2>Researched, then reduced.</h2>
          </div>
          <p>Ten references informed the system. No single visual language was copied.</p>
        </div>
        <details>
          <summary>Open the reference ledger <Icon name="plus" /></summary>
          <div className="reference-table">
            <div className="reference-row reference-header"><span>Reference</span><span>Visual principle</span><span>Usability principle</span><span>Pattern adopted</span><span>Deliberately avoided</span></div>
            {references.map((row) => <div className="reference-row" key={row[0]}>{row.map((cell) => <span key={cell}>{cell}</span>)}</div>)}
          </div>
        </details>
      </section>

      <footer className="footer">
        <Logo inverse />
        <h2>Find the blockers.<br /><em>Protect the pipeline.</em></h2>
        <button className="inverse-button" onClick={onEnter}>Open demonstration <Icon name="arrow" /></button>
        <div className="footer-line"><span>Carbon revenue operations</span><span>Interactive concept / 2026</span></div>
      </footer>
    </main>
  );
}

const navGroups = [
  { label: "Command", items: [["Overview", "grid"], ["Recovery engine", "bolt"]] },
  { label: "Operations", items: [["Projects", "layers"], ["Evidence", "shield"], ["Documents", "document"], ["Actions", "check"]] },
  { label: "Commercial", items: [["Commitments", "money"], ["Forecasts", "grid"], ["Reports", "document"]] },
] as const;

function AppShell({ onExit }: { onExit: () => void }) {
  const [active, setActive] = useState("Overview");
  const [navOpen, setNavOpen] = useState(false);
  const [recovered, setRecovered] = useState(false);
  const [notice, setNotice] = useState("");

  const select = (item: string) => {
    setActive(item);
    setNavOpen(false);
  };

  return (
    <div className="app-shell">
      <aside className={navOpen ? "sidebar sidebar--open" : "sidebar"}>
        <div className="sidebar-top">
          <button className="logo-button" onClick={onExit} aria-label="Back to landing page"><Logo /></button>
          <button className="icon-button close-nav" onClick={() => setNavOpen(false)} aria-label="Close navigation"><Icon name="x" /></button>
        </div>
        <div className="workspace-switcher">
          <span>EH</span><div><b>EcoHarvest Energy</b><small>Demonstration workspace</small></div><Icon name="chevron" size={15} />
        </div>
        <nav className="app-nav">
          {navGroups.map((group) => (
            <div className="nav-group" key={group.label}>
              <small>{group.label}</small>
              {group.items.map(([item, icon]) => (
                <button key={item} className={active === item ? "active" : ""} onClick={() => select(item)}>
                  <Icon name={icon as IconName} /><span>{item}</span>
                  {item === "Evidence" && !recovered && <b>1</b>}
                </button>
              ))}
            </div>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <button onClick={() => setNotice("Workspace settings are simulated in this prototype.")}><span className="avatar">AM</span><div><b>Amara Mensah</b><small>Operations lead</small></div></button>
        </div>
      </aside>

      <div className="app-stage">
        <header className="app-topbar">
          <button className="icon-button open-nav" onClick={() => setNavOpen(true)} aria-label="Open navigation"><Icon name="menu" /></button>
          <div className="breadcrumbs"><span>EcoHarvest Energy</span><Icon name="chevron" size={12} /><b>{active}</b></div>
          <div className="topbar-actions">
            <button className="search-button"><Icon name="search" /><span>Search</span><kbd>⌘ K</kbd></button>
            <button className="icon-button" aria-label="Notifications"><Icon name="clock" /><i /></button>
            <span className="avatar">AM</span>
          </div>
        </header>
        {notice && <div className="toast" role="status"><Icon name="check" />{notice}<button onClick={() => setNotice("")}><Icon name="x" size={15} /></button></div>}
        <div className="app-content">
          {active === "Overview" && <Overview recovered={recovered} setActive={select} />}
          {active === "Recovery engine" && <RecoveryEngine recovered={recovered} onRecover={() => { setRecovered(true); setNotice("Evidence accepted. Financial outlook recalculated."); }} />}
          {active === "Documents" && <Documents />}
          {!["Overview", "Recovery engine", "Documents"].includes(active) && <OperationalModule name={active} recovered={recovered} onNavigate={select} />}
        </div>
      </div>
    </div>
  );
}

function Overview({ recovered, setActive }: { recovered: boolean; setActive: (s: string) => void }) {
  const complete = recovered ? 10000 : 8000;
  const exposure = recovered ? 0 : 30000;
  return (
    <div className="overview">
      <div className="page-heading">
        <div><p>Monday, 16 March</p><h1>Revenue overview</h1></div>
        <div className="assumption"><span>Model assumptions</span><b>$15.00 / credit</b><button aria-label="More assumptions">•••</button></div>
      </div>

      <section className="financial-header">
        <div className="gross">
          <span>Projected gross credit sales</span>
          <strong>$150,000</strong>
          <small>10,000 forecast credits</small>
        </div>
        <div className="metric-line">
          <div><span>Buyer commitments</span><b>9,000</b><small>credits</small></div>
          <div className={recovered ? "" : "risk-metric"}><span>Evidence-linked exposure</span><b>${exposure.toLocaleString()}</b><small>{recovered ? "No unresolved exposure" : "20% of gross forecast"}</small></div>
          <div><span>Current readiness</span><b>{recovered ? "100" : "80"}%</b><small>{recovered ? "Ready for review" : "1 priority blocker"}</small></div>
        </div>
      </section>

      <section className="outlook-grid">
        <div className="availability">
          <div className="panel-heading"><div><span>Delivery outlook</span><h2>Credit availability</h2></div><button>Forecast <Icon name="chevron" size={13} /></button></div>
          <div className="availability-chart">
            <div className="scale"><span>10k</span><span>7.5k</span><span>5k</span><span>2.5k</span><span>0</span></div>
            <div className="plot">
              {[58, 64, 72, 80, 84, 92].map((h, i) => <div className="month" key={i}><div className="bar"><i style={{ height: `${h}%` }} /><b style={{ height: `${Math.min(h + 10, 100)}%` }} /></div><span>{["Apr", "May", "Jun", "Jul", "Aug", "Sep"][i]}</span></div>)}
              <div className="commitment-line" style={{ bottom: "calc(90% - 3px)" }}><span>9k contracted</span></div>
            </div>
          </div>
          <div className="chart-legend"><span><i className="solid" /> Evidence complete</span><span><i className="outline" /> Forecast</span><span><i className="dash" /> Commitment</span></div>
        </div>
        <div className="readiness">
          <div className="panel-heading"><div><span>Portfolio readiness</span><h2>{recovered ? "No constrained volume" : "2,000 credits constrained"}</h2></div></div>
          <div className="readiness-ring" style={{ "--progress": recovered ? "100%" : "80%" } as React.CSSProperties}>
            <div><strong>{complete.toLocaleString()}</strong><span>evidence-complete</span></div>
          </div>
          <div className="readiness-note">
            <span>Forecast volume</span><b>10,000</b>
            <span>Modeled shortfall</span><b className={recovered ? "" : "danger-text"}>{recovered ? "0" : "1,000"}</b>
          </div>
        </div>
      </section>

      <section className="blockers">
        <div className="blockers-head">
          <div><span>Needs attention</span><h2>{recovered ? "Revenue blockers resolved" : "One issue could affect delivery"}</h2></div>
          <button onClick={() => setActive("Recovery engine")}>Open recovery engine <Icon name="arrow" /></button>
        </div>
        {!recovered ? (
          <button className="blocker-row" onClick={() => setActive("Recovery engine")}>
            <span className="severity"><Icon name="warning" /></span>
            <div><b>Calibration certificate missing</b><small>Methane Recovery · Monitoring batch MR–024</small></div>
            <div><span>Forecast credits</span><b>2,000</b></div>
            <div><span>Projected sales</span><b>$30,000</b></div>
            <div><span>Contract impact</span><b>1,000 short</b></div>
            <Icon name="chevron" />
          </button>
        ) : (
          <div className="resolved-row"><span><Icon name="check" /></span><div><b>MR–024 evidence accepted</b><small>The modeled evidence constraint has been removed.</small></div><button onClick={() => setActive("Recovery engine")}>View audit trail</button></div>
        )}
      </section>
      <p className="model-disclaimer">Forecasts are modeled estimates, not issued credits or independently verified results.</p>
    </div>
  );
}

const recoverySteps = [
  { title: "Finding identified", label: "Investigate", detail: "Calibration certificate is absent from batch MR–024.", action: "Assess impact" },
  { title: "Commercial impact", label: "Quantify", detail: "2,000 forecast credits connect to $30,000 in projected sales.", action: "Create action" },
  { title: "Corrective action", label: "Assign", detail: "Request assigned to Samuel Okafor, field operations.", action: "Notify owner" },
  { title: "Automation dispatched", label: "Notify", detail: "Authorized Make.com workflow dispatched. Demonstration only.", action: "Upload evidence" },
  { title: "Evidence uploaded", label: "Review", detail: "Calibration_Certificate_2026.pdf uploaded and source checked.", action: "Accept evidence" },
  { title: "Outlook recalculated", label: "Resolved", detail: "Evidence-complete volume is now 10,000 credits.", action: "Complete" },
];

function RecoveryEngine({ recovered, onRecover }: { recovered: boolean; onRecover: () => void }) {
  const [step, setStep] = useState(recovered ? 5 : 0);
  const [reviewConfirmed, setReviewConfirmed] = useState(recovered);
  const current = recoverySteps[step];
  const advance = () => {
    if (step === 4) setReviewConfirmed(true);
    if (step < 5) setStep(step + 1);
    if (step === 4) onRecover();
  };
  const complete = recovered || step === 5;
  return (
    <div className="recovery-page">
      <div className="page-heading recovery-heading">
        <div><p>Signature workflow</p><h1>Revenue recovery engine</h1></div>
        <span className={complete ? "state state--complete" : "state"}><i />{complete ? "Resolved" : "1 active finding"}</span>
      </div>
      <div className="recovery-summary">
        <div><span>Project</span><b>Methane Recovery</b></div>
        <div><span>Batch</span><b>MR–024</b></div>
        <div><span>Forecast volume</span><b>10,000 credits</b></div>
        <div><span>Assumed price</span><b>$15.00</b></div>
      </div>

      <section className="recovery-canvas">
        <div className="recovery-rail">
          <div className="rail-top">
            <div><span>Commercial pathway</span><h2>Evidence → delivery</h2></div>
            <span className="demo-label">Simulated workflow</span>
          </div>
          <div className="pathway">
            <div className="pathway-line" />
            {recoverySteps.map((item, i) => (
              <button key={item.title} onClick={() => setStep(i)} className={`${i === step ? "current" : ""} ${i < step || complete ? "done" : ""}`}>
                <span className="path-dot">{i < step || complete ? <Icon name="check" size={13} /> : String(i + 1).padStart(2, "0")}</span>
                <small>{item.label}</small>
                <b>{item.title}</b>
              </button>
            ))}
          </div>

          <div className="impact-ribbon">
            <div className="impact-label"><span>MR–024 / commercial exposure</span><small>{complete ? "Constraint removed" : "Missing calibration certificate"}</small></div>
            <div className="impact-bar">
              <span className={complete ? "safe-fill full" : "safe-fill"} />
              <span className={complete ? "risk-fill empty" : "risk-fill"} />
              <i style={{ left: complete ? "90%" : "80%" }}><b>{complete ? "10k complete" : "8k complete"}</b></i>
              <i className="commit-pin" style={{ left: "90%" }}><b>9k committed</b></i>
            </div>
            <div className="impact-values">
              <span>0</span><span>Forecast volume 10,000</span>
            </div>
          </div>
        </div>

        <aside className="impact-inspector">
          <div className="inspector-head">
            <span>{String(step + 1).padStart(2, "0")} / 06</span>
            <button aria-label="Close inspector"><Icon name="x" /></button>
          </div>
          <p className="inspector-kicker">{current.label}</p>
          <h2>{current.title}</h2>
          <p>{current.detail}</p>

          {step === 0 && <div className="source-file"><Icon name="document" /><div><b>MR–024 monitoring report</b><span>Section 4.2 · Instrument calibration</span></div><span>Missing</span></div>}
          {step === 1 && <div className="impact-math"><div><span>Affected volume</span><b>2,000</b></div><i>×</i><div><span>Assumed price</span><b>$15</b></div><i>=</i><div className="math-result"><span>Projected sales</span><b>$30,000</b></div></div>}
          {step === 2 && <div className="action-form"><label>Owner <button>Samuel Okafor <Icon name="chevron" size={13} /></button></label><label>Due date <button>20 March 2026 <Icon name="chevron" size={13} /></button></label><label>Priority <button>Delivery critical <Icon name="chevron" size={13} /></button></label></div>}
          {step === 3 && <div className="automation-log"><div><span className="make-mark">M</span><div><b>Evidence request</b><small>Make.com · Workflow CF–18</small></div></div>{["Pending", "Dispatched", "Acknowledged"].map((s, i) => <p key={s} className={i < 2 ? "done" : ""}><i />{s}<span>{i === 0 ? "10:42:08" : i === 1 ? "10:42:11" : "Awaiting"}</span></p>)}</div>}
          {step === 4 && <div className="review-file"><div><Icon name="document" /><div><b>Calibration_Certificate_2026.pdf</b><span>PDF · 1.4 MB · uploaded by Samuel O.</span></div></div><label><input type="checkbox" checked={reviewConfirmed} onChange={(e) => setReviewConfirmed(e.target.checked)} /><span><Icon name="check" size={14} /></span>I have reviewed the source and am authorized to accept it.</label></div>}
          {step === 5 && <div className="recalc"><div><span>Evidence-linked exposure</span><b><s>$30,000</s> $0</b></div><div><span>Modeled shortfall</span><b><s>1,000</s> 0</b></div><div><span>Evidence complete</span><b><s>8,000</s> 10,000</b></div></div>}

          {step < 5 ? <button className="inspector-action" onClick={advance} disabled={step === 4 && !reviewConfirmed}>{current.action}<Icon name="arrow" /></button> : <div className="completion-note"><Icon name="check" /><span>Outlook updated</span><small>Not issued or independently verified credits.</small></div>}
        </aside>
      </section>
    </div>
  );
}

function Documents() {
  const inputRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState("MR-024_Monitoring_Report.pdf");
  const [processing, setProcessing] = useState(false);
  const [confidence, setConfidence] = useState(94);
  const upload = (name?: string) => {
    if (name) setFile(name);
    setProcessing(true);
    window.setTimeout(() => setProcessing(false), 1400);
  };
  return (
    <div className="documents-page">
      <div className="page-heading">
        <div><p>Document intelligence</p><h1>Extraction review</h1></div>
        <button className="app-primary" onClick={() => inputRef.current?.click()}><Icon name="upload" />Upload documents</button>
        <input ref={inputRef} type="file" accept=".pdf,.csv" hidden onChange={(e) => e.target.files?.[0] && upload(e.target.files[0].name)} />
      </div>
      <div className="document-toolbar">
        <div><Icon name="document" /><div><b>{file}</b><span>Monitoring report · 12 pages</span></div></div>
        <span className={processing ? "processing" : "ready"}><i />{processing ? "Extracting source values…" : "Ready for review"}</span>
      </div>
      <div className="document-workspace">
        <div className="pdf-viewer">
          <div className="pdf-tools"><span>Page 4 / 12</span><span>− &nbsp; 100% &nbsp; +</span></div>
          <article>
            <p className="pdf-brand">ECOHARVEST ENERGY</p>
            <h2>Monthly Monitoring Report</h2>
            <p className="pdf-meta">Methane Recovery Project · Reporting period February 2026</p>
            <h3>4. Monitoring equipment</h3>
            <p>Flow meter FM–03 remained operational throughout the reporting period. Recorded methane capture data was reconciled against daily operating logs.</p>
            <div className="highlight-source"><span>4.2</span><p>The most recent calibration event for <mark>Flow meter FM–03</mark> was recorded on <mark>18 January 2026</mark>. Certificate reference <mark>CAL–FM03–260118</mark>.</p><b>3 fields</b></div>
            <h3>5. Captured methane volume</h3>
            <table><tbody><tr><th>Instrument</th><th>Operating hours</th><th>Measured volume</th></tr><tr><td>FM–03</td><td>684</td><td>148,240 m³</td></tr></tbody></table>
          </article>
        </div>
        <aside className="extraction-panel">
          <div className="extraction-head"><div><span>Extracted values</span><h2>3 fields need review</h2></div><span>{confidence}% avg. confidence</span></div>
          {[
            ["Instrument ID", "FM–03", "99%", "High"],
            ["Calibration date", "18 Jan 2026", `${confidence}%`, confidence < 85 ? "Review" : "High"],
            ["Certificate reference", "CAL–FM03–260118", "82%", "Review"],
          ].map(([label, value, score, state], i) => (
            <label className="extracted-field" key={label}>
              <span>{label}<b className={state === "Review" ? "review" : ""}>{score} · {state}</b></span>
              <input value={value} onChange={(e) => i === 1 && setConfidence(Math.max(80, Math.min(99, e.target.value.length * 8)))} />
              <small>Source: page 4, section 4.2</small>
            </label>
          ))}
          <div className="extraction-warning"><Icon name="warning" /><p><b>Certificate file not found</b>The report references a certificate that is not in this workspace.</p></div>
          <button className="inspector-action" onClick={() => upload()}>Confirm extracted values <Icon name="check" /></button>
          <p className="panel-disclaimer">Confirmation records your review. It does not verify the underlying environmental claim.</p>
        </aside>
      </div>
    </div>
  );
}

function OperationalModule({ name, recovered, onNavigate }: { name: string; recovered: boolean; onNavigate: (s: string) => void }) {
  const content: Record<string, { title: string; intro: string; rows: string[][] }> = {
    Projects: { title: "Project portfolio", intro: "Operational readiness, evidence and commercial outlook in one view.", rows: [["Methane Recovery", "EcoHarvest Energy", recovered ? "100% ready" : "80% ready", "$150,000"], ["Clean Cooking Program", "Coast Region", "92% ready", "$284,400"], ["Biochar Facility", "North Plant", "76% ready", "$96,000"]] },
    Evidence: { title: "Evidence register", intro: "Requirements prioritized by their modeled commercial consequence.", rows: [["Calibration certificate", "MR–024", recovered ? "Accepted" : "Missing", recovered ? "$0" : "$30,000"], ["Metering logs", "MR–023", "Accepted", "$0"], ["Site photographs", "MR–024", "Awaiting review", "$0"]] },
    Actions: { title: "Corrective actions", intro: "Resolution work tied directly to delivery risk.", rows: [["Obtain calibration certificate", "Samuel Okafor", recovered ? "Completed" : "Due 20 Mar", recovered ? "Resolved" : "$30,000"], ["Review February logs", "Amara Mensah", "Due 22 Mar", "$0"]] },
    Commitments: { title: "Buyer commitments", intro: "Contract obligations set against forecast evidence-complete supply.", rows: [["Northstar Climate", "9,000 credits", "$15.00", "30 Sep 2026"], ["Uncommitted forecast", "1,000 credits", "—", "—"]] },
    Forecasts: { title: "Financial forecasts", intro: "Modeled credit availability and payment outlook.", rows: [["Methane Recovery", "10,000 credits", "$150,000", recovered ? "No constraint" : "$30,000 exposed"], ["Clean Cooking Program", "18,000 credits", "$284,400", "$0 exposed"]] },
    Reports: { title: "Reporting packages", intro: "Controlled outputs for commercial and review workflows.", rows: [["MR–024 evidence package", "Draft", "Amara Mensah", "Updated today"], ["Q1 delivery outlook", "Ready", "Financial team", "14 Mar 2026"]] },
  };
  const data = content[name] || content.Projects;
  return (
    <div className="module-page">
      <div className="page-heading"><div><p>Workspace / {name}</p><h1>{data.title}</h1></div><button className="app-primary" onClick={() => onNavigate(name === "Evidence" || name === "Actions" ? "Recovery engine" : "Documents")}><Icon name="plus" />{name === "Evidence" ? "Resolve finding" : name === "Actions" ? "Create action" : "Add record"}</button></div>
      <p className="module-intro">{data.intro}</p>
      <div className="data-table">
        <div className="data-row data-head"><span>Record</span><span>Context</span><span>Status / price</span><span>Commercial value</span><span /></div>
        {data.rows.map((row, i) => <button className="data-row" key={row[0]} onClick={() => onNavigate(i === 0 && ["Evidence", "Actions"].includes(name) ? "Recovery engine" : "Projects")}>{row.map((cell) => <span key={cell}>{cell}</span>)}<Icon name="chevron" size={16} /></button>)}
      </div>
      <div className="module-empty"><div><Icon name={name === "Reports" ? "document" : "layers"} /></div><b>Context stays connected</b><p>Open a record to inspect its monitoring batches, evidence, actions and financial outlook.</p></div>
    </div>
  );
}

export default function App() {
  const [view, setView] = useState<"landing" | "app">("landing");
  useEffect(() => window.scrollTo({ top: 0, behavior: "instant" }), [view]);
  return view === "landing" ? <Landing onEnter={() => setView("app")} /> : <AppShell onExit={() => setView("landing")} />;
}

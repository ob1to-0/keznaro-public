import { useEffect, useState } from "react";
import { PageHeader } from "./components/PageHeader";
import { SkeletonGrid } from "./components/SkeletonGrid";
import {
  LIFECYCLE_STAGES,
  PLATFORM_LOCALES,
  ROLE_WORKSPACES,
  UI_COPY,
  type Locale,
} from "./data/showcaseData";

type Theme = "dark" | "light";

function BrandMark() {
  return (
    <svg className="brand-mark" viewBox="0 0 48 48" aria-hidden="true">
      <rect width="48" height="48" rx="11" fill="#181328" />
      <path d="M24 7 41 24 24 41 7 24z" fill="none" stroke="#d8c5ff" strokeWidth="3" />
      <path d="m24 15 9 9-9 9-9-9z" fill="#d8c5ff" />
    </svg>
  );
}

export function App() {
  const [locale, setLocale] = useState<Locale>("en");
  const [theme, setTheme] = useState<Theme>("dark");
  const [stageId, setStageId] = useState<string>(LIFECYCLE_STAGES[0].id);
  const [roleId, setRoleId] = useState<string>(ROLE_WORKSPACES[0].id);
  const [discloseName, setDiscloseName] = useState<boolean>(false);
  const [skeletonCount, setSkeletonCount] = useState<number>(3);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.lang = locale;
  }, [theme, locale]);

  const copy = UI_COPY[locale];
  const activeStage = LIFECYCLE_STAGES.find((s) => s.id === stageId) ?? LIFECYCLE_STAGES[0];
  const activeRole = ROLE_WORKSPACES.find((r) => r.id === roleId) ?? ROLE_WORKSPACES[0];

  const simulatedVerification = {
    valid: true,
    verificationCode: "KZN-7F3A-92C1-4D8E",
    currentPublication: true,
    recipientNameDisclosed: discloseName,
    recipientName: discloseName ? (locale === "ru" ? "Алиса Смирнова (демо)" : "Alice Rivera (Demo)") : null,
    teamName: locale === "ru" ? "Команда «Северная звезда»" : "Team North Star",
    championshipTitle: locale === "ru" ? "Международный кейс-чемпионат Keznaro" : "Keznaro Global Case Cup",
    stageTitle: locale === "ru" ? "Финальный этап" : "Final Stage",
    rank: 1,
    score: "94.50",
    publicationHash: "8f4c...e91b",
  };

  return (
    <div className="shell">
      <header className="topbar-wrap">
        <nav className="topbar" aria-label="Primary">
          <a className="brand" href="#top">
            <BrandMark />
            <span className="brand-wordmark">keznaro.</span>
          </a>

          <div className="topbar-links">
            <a href="#lifecycle">{copy.navLifecycle}</a>
            <a href="#workspaces">{copy.navWorkspaces}</a>
            <a href="#verification">{copy.navVerify}</a>
            <a href="#primitives">{copy.navUi}</a>
          </div>

          <div className="topbar-controls">
            <div className="segmented" role="group" aria-label="Language">
              <button
                type="button"
                className={locale === "en" ? "is-active" : ""}
                onClick={() => setLocale("en")}
                aria-pressed={locale === "en"}
              >
                EN
              </button>
              <button
                type="button"
                className={locale === "ru" ? "is-active" : ""}
                onClick={() => setLocale("ru")}
                aria-pressed={locale === "ru"}
              >
                RU
              </button>
            </div>

            <button
              type="button"
              className="ghost-btn"
              onClick={() => setTheme((prev) => (prev === "dark" ? "light" : "dark"))}
            >
              {theme === "dark" ? copy.switchThemeLight : copy.switchThemeDark}
            </button>

            <a className="pill-cta" href="https://keznaro.com" target="_blank" rel="noreferrer">
              {copy.openLive} ↗
            </a>
          </div>
        </nav>
      </header>

      <main id="top" className="content">
        <section className="hero">
          <span className="eyebrow-pill">{copy.badge}</span>
          <h1 className="hero-title">{copy.heroTitle}</h1>
          <p className="hero-lead">{copy.heroLead}</p>

          <div className="hero-actions">
            <a className="primary-btn" href="https://keznaro.com" target="_blank" rel="noreferrer">
              {copy.ctaPrimary} →
            </a>
            <a className="secondary-btn" href="#lifecycle">
              {copy.ctaSecondary}
            </a>
          </div>

          <div className="locale-strip" aria-label={copy.localesLabel}>
            <span className="locale-strip-title">{copy.localesLabel}</span>
            <div className="locale-chips">
              {PLATFORM_LOCALES.map((loc) => (
                <span key={loc.code} className="locale-chip" title={loc.code}>
                  {loc.label}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section id="lifecycle" className="section">
          <div className="section-head">
            <p className="eyebrow">{copy.lifecycleEyebrow}</p>
            <h2>{copy.lifecycleTitle}</h2>
            <p className="muted">{copy.lifecycleDesc}</p>
          </div>

          <div className="lifecycle-grid">
            <div className="stage-list" role="tablist" aria-label={copy.lifecycleTitle}>
              {LIFECYCLE_STAGES.map((stage) => {
                const selected = stage.id === activeStage.id;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    className={`stage-tab ${selected ? "is-active" : ""}`}
                    onClick={() => setStageId(stage.id)}
                  >
                    <span className="stage-num">{stage.step}</span>
                    <span className="stage-title">{stage.title[locale]}</span>
                  </button>
                );
              })}
            </div>

            <article className="panel stage-detail" role="tabpanel">
              <div className="panel-top">
                <span className="status-pill">{activeStage.statusBadge[locale]}</span>
                <span className="step-tag">
                  {activeStage.step} / 0{LIFECYCLE_STAGES.length}
                </span>
              </div>
              <h3>{activeStage.title[locale]}</h3>
              <p className="muted">{activeStage.summary[locale]}</p>

              <div className="mock-frame">
                <div className="mock-frame-bar">
                  <span className="mock-dots" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span>{activeStage.previewTitle[locale]}</span>
                </div>
                <dl className="mock-rows">
                  {activeStage.previewRows.map((row, idx) => (
                    <div key={idx} className="mock-row">
                      <dt>{row.label[locale]}</dt>
                      <dd className={`tone-${row.tone ?? "neutral"}`}>{row.value[locale]}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="invariant-box">
                <strong>{copy.safeguardLabel}:</strong> {activeStage.safeguard[locale]}
              </div>
            </article>
          </div>
        </section>

        <section id="workspaces" className="section">
          <div className="section-head">
            <p className="eyebrow">{copy.workspacesEyebrow}</p>
            <h2>{copy.workspacesTitle}</h2>
            <p className="muted">{copy.workspacesDesc}</p>
          </div>

          <div className="role-tabs" role="tablist" aria-label={copy.workspacesTitle}>
            {ROLE_WORKSPACES.map((role) => {
              const selected = role.id === activeRole.id;
              return (
                <button
                  key={role.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  className={`role-tab ${selected ? "is-active" : ""}`}
                  onClick={() => setRoleId(role.id)}
                >
                  {role.label[locale]}
                </button>
              );
            })}
          </div>

          <article className="panel role-panel" role="tabpanel">
            <div className="role-main">
              <h3>{activeRole.headline[locale]}</h3>
              <p className="muted">{activeRole.description[locale]}</p>

              <h4 className="sublabel">{copy.capabilitiesLabel}</h4>
              <ul className="check-list">
                {activeRole.capabilities[locale].map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>

            <aside className="boundary-card">
              <span className="sublabel">{copy.boundaryLabel}</span>
              <p>{activeRole.boundary[locale]}</p>
            </aside>
          </article>
        </section>

        <section id="verification" className="section">
          <div className="section-head">
            <p className="eyebrow">{copy.verifyEyebrow}</p>
            <h2>{copy.verifyTitle}</h2>
            <p className="muted">{copy.verifyDesc}</p>
          </div>

          <div className="verify-grid">
            <div className="panel verify-controls">
              <div className="verify-header">
                <span className="status-pill status-success">{copy.verifyCardStatus}</span>
                <code className="code-badge">{simulatedVerification.verificationCode}</code>
              </div>

              <label className="toggle-row">
                <input
                  type="checkbox"
                  checked={discloseName}
                  onChange={(e) => setDiscloseName(e.target.checked)}
                />
                <span>
                  <strong>{copy.consentToggleLabel}</strong>
                  <small>{discloseName ? copy.consentOn : copy.consentOff}</small>
                </span>
              </label>

              <dl className="mock-rows compact">
                <div className="mock-row">
                  <dt>{copy.verifyCodeLabel}</dt>
                  <dd>{simulatedVerification.verificationCode}</dd>
                </div>
                <div className="mock-row">
                  <dt>{locale === "ru" ? "Получатель" : "Recipient"}</dt>
                  <dd className={discloseName ? "tone-accent" : "tone-neutral"}>
                    {simulatedVerification.recipientName ??
                      (locale === "ru" ? "Скрыто (нет согласия на публикацию ФИО)" : "Redacted (no public consent)")}
                  </dd>
                </div>
                <div className="mock-row">
                  <dt>{locale === "ru" ? "Команда / Результат" : "Team / Placement"}</dt>
                  <dd className="tone-success">
                    {simulatedVerification.teamName} · #{simulatedVerification.rank} ({simulatedVerification.score})
                  </dd>
                </div>
              </dl>
            </div>

            <div className="panel code-panel">
              <div className="code-panel-head">{copy.verifyPayloadLabel}</div>
              <pre>{JSON.stringify(simulatedVerification, null, 2)}</pre>
            </div>
          </div>
        </section>

        <section id="primitives" className="section">
          <PageHeader
            eyebrow={copy.uiEyebrow}
            title={copy.uiTitle}
            description={copy.uiDesc}
            action={
              <div className="segmented" role="group" aria-label={copy.previewCountLabel}>
                {[2, 3, 4].map((count) => (
                  <button
                    key={count}
                    type="button"
                    className={skeletonCount === count ? "is-active" : ""}
                    onClick={() => setSkeletonCount(count)}
                    aria-pressed={skeletonCount === count}
                  >
                    {count}
                  </button>
                ))}
              </div>
            }
          />
          <SkeletonGrid count={skeletonCount} />
        </section>
      </main>

      <footer className="footer">
        <div className="footer-inner">
          <div className="footer-brand">
            <BrandMark />
            <span>
              <strong>Keznaro</strong> · {copy.footerNote}
            </span>
          </div>
          <div className="footer-links">
            <a href="https://keznaro.com" target="_blank" rel="noreferrer">
              {copy.footerLinks.live}
            </a>
            <a
              href="https://github.com/ob1to-0/keznaro-public/blob/main/ARCHITECTURE.md"
              target="_blank"
              rel="noreferrer"
            >
              {copy.footerLinks.architecture}
            </a>
            <a
              href="https://github.com/ob1to-0/keznaro-public/blob/main/SECURITY.md"
              target="_blank"
              rel="noreferrer"
            >
              {copy.footerLinks.security}
            </a>
            <a
              href="https://github.com/ob1to-0/keznaro-public/blob/main/DISTRIBUTION.md"
              target="_blank"
              rel="noreferrer"
            >
              {copy.footerLinks.distribution}
            </a>
            <a
              href="https://github.com/ob1to-0/keznaro-public/blob/main/LICENSE"
              target="_blank"
              rel="noreferrer"
            >
              {copy.footerLinks.license}
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

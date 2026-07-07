import DeployTester from "./deploy-tester";

export default function Home() {
  const appEnv = process.env.NEXT_PUBLIC_APP_ENV || "local";

  return (
    <main className="page-shell">
      <section className="hero">
        <p className="eyebrow">Next.js on Vercel</p>
        <h1>Deployment test app</h1>
        <p className="intro">
          A small App Router project with a server-rendered page, a client
          interaction, and a health API route.
        </p>
      </section>

      <section className="status-grid" aria-label="Deployment checks">
        <div className="status-card">
          <span className="status-label">Runtime</span>
          <strong>Next.js</strong>
          <p>Ready for Vercel builds using the default project settings.</p>
        </div>
        <div className="status-card">
          <span className="status-label">Environment</span>
          <strong>{appEnv}</strong>
          <p>Set `NEXT_PUBLIC_APP_ENV` in Vercel to test environment values.</p>
        </div>
        <div className="status-card">
          <span className="status-label">API route</span>
          <strong>/api/health</strong>
          <p>Returns JSON from a serverless route after deployment.</p>
        </div>
      </section>

      <DeployTester />
    </main>
  );
}

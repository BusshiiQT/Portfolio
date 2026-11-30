import Image from "next/image";
import { sitePilot, sitePilotScreenshots } from "@/data/sitepilot";

type ScreenshotProps = {
  image: (typeof sitePilotScreenshots)[keyof typeof sitePilotScreenshots];
  caption: string;
  lead?: boolean;
};

function Screenshot({ image, caption, lead = false }: ScreenshotProps) {
  return (
    <figure className={lead ? "sitepilot-shot sitepilot-shot-lead" : "sitepilot-shot"}>
      <Image {...image} sizes={lead ? "(max-width: 760px) 92vw, 720px" : "(max-width: 760px) 92vw, (max-width: 1300px) 44vw, 570px"} />
      <figcaption>{caption} <a href={image.src} aria-label={`View full-size screenshot: ${image.alt}`}>View full size</a></figcaption>
    </figure>
  );
}

export default function SitePilotCaseStudy() {
  return (
    <article className="sitepilot-case content-width">
      <header className="sitepilot-intro">
        <a className="text-link" href="/#projects">ALL PROJECTS</a>
        <p className="eyebrow">ENGINEERING CASE STUDY</p>
        <h1>{sitePilot.title}</h1>
        <p className="sitepilot-tagline">{sitePilot.tagline}</p>
        <p>{sitePilot.summary} A broken contact link can cost a business an inquiry. The report gives the owner enough evidence to locate the problem, prioritize it, and decide what to fix.</p>
        <a className="editorial-button" href={sitePilot.repoUrl}>VIEW THE GITHUB SHOWCASE</a>
      </header>

      <section className="sitepilot-section" aria-labelledby="sitepilot-diagnostics">
        <p className="eyebrow">IMPLEMENTED IN THE WEB APP</p>
        <h2 id="sitepilot-diagnostics">Show the evidence behind each finding</h2>
        <p>The scanner checks the submitted page and a bounded set of eligible internal links. It records actual HTTP responses, classifies findings by severity, and recommends what to fix. The report also identifies skipped checks and checks with inconclusive results so readers can see the limits of the scan.</p>
        <Screenshot lead image={sitePilotScreenshots.report} caption="The demo report flags a missing homepage title and a broken Contact link. Kaevro is the provisional branding visible in these captures." />
        <div className="sitepilot-gallery">
          <Screenshot image={sitePilotScreenshots.scan} caption="Scan entry for Cedar Lane Studio, a fictional ceramics business used in a controlled demo." />
          <Screenshot image={sitePilotScreenshots.evidence} caption="The evidence panel records a successful About page and an HTTP 404 for the Contact link." />
        </div>
      </section>

      <section className="sitepilot-section" aria-labelledby="sitepilot-repair">
        <p className="eyebrow">VALIDATED IN ISOLATED DEVELOPMENT FIXTURES</p>
        <h2 id="sitepilot-repair">Make a small repair and verify it</h2>
        <div className="sitepilot-details">
          <div>
            <h3>Preview and approve</h3>
            <p>The internal WordPress prototype previews a single link-target replacement and requires explicit approval before applying it. The scan report itself is read-only.</p>
          </div>
          <div>
            <h3>Handle conflicts and retries</h3>
            <p>MariaDB integration tests exercise competing edits, stale previews, repeated requests, and verification failures. These cases check that the workflow avoids partial and duplicate writes.</p>
          </div>
          <div>
            <h3>Verify the edit</h3>
            <p>The prototype reads the saved content back, checks that surrounding markup is preserved byte for byte, and records a receipt. Destination reachability is checked separately.</p>
          </div>
          <div>
            <h3>Prove recovery in the lab</h3>
            <p>Encrypted database and file backups were restored into isolated fixtures. The recovered database content and file inventory were compared with the recorded snapshot to verify logical recovery.</p>
          </div>
        </div>
      </section>

      <section className="sitepilot-section" aria-labelledby="sitepilot-validation">
        <h2 id="sitepilot-validation">Validation and next milestones</h2>
        <div className="sitepilot-details">
          <div>
            <h3>Development checkpoint</h3>
            <p>The documented milestone passed 313 Node.js tests, ESLint, TypeScript checks, and the production build. WordPress and MariaDB fixture suites also passed. Gitleaks is used for automated GitHub Actions secret scanning.</p>
          </div>
          <div>
            <h3>Planned production capabilities</h3>
            <p>Verified site-owner onboarding, customer-facing approvals and repair history, and verification of the repaired page as visitors see it are planned. A limited pilot is also on the roadmap.</p>
          </div>
        </div>
        <a className="text-link" href={sitePilot.repoUrl}>EXPLORE THE PUBLIC ENGINEERING SHOWCASE</a>
      </section>
    </article>
  );
}

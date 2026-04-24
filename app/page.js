import Link from "next/link";

export default function Home() {
  return (
    <div className="page-wrap">
      <section className="hero-card">
        <span className="eyebrow">Student operations, redesigned</span>
        <h1 className="hero-title">A cleaner way to manage student records.</h1>
        <p className="hero-text">
          This project started with plain HTML elements, so it looked raw and
          unfinished. The updated UI adds hierarchy, spacing, soft surfaces, and
          stronger calls to action so the app feels more like a real product.
        </p>

        <div className="hero-actions">
          <Link href="/students" className="button button--primary">
            View Students
          </Link>
          <Link href="/students/create" className="button button--secondary">
            Create New Record
          </Link>
        </div>

        <div className="section-meta">
          <div className="stat-chip">
            <strong>Modern table</strong>
            <span>Cleaner scanning and action layout</span>
          </div>
          <div className="stat-chip">
            <strong>Better forms</strong>
            <span>Consistent inputs, labels, and spacing</span>
          </div>
          <div className="stat-chip">
            <strong>Shared shell</strong>
            <span>Navigation and pages now feel connected</span>
          </div>
        </div>
      </section>
    </div>
  );
}

import { Link } from "react-router-dom";
import LegalPage from "@/components/LegalPage";
import { formatGuideDate, guides } from "@/lib/guides";

const Guides = () => (
  <LegalPage
    title="PDF Guides"
    description="Practical guides to everyday PDF jobs: converting, compressing, signing, merging and making scans searchable."
  >
    <p>
      Practical, tested advice for everyday PDF jobs, written by the team that builds PDFRobin’s tools. Each
      guide explains why a problem happens and what to do about it.
    </p>
    <ul className="!list-none !pl-0 space-y-6">
      {guides.map((g) => (
        <li key={g.slug} className="rounded-xl border border-border p-5">
          <h2 className="!mt-0">
            <Link to={`/guides/${g.slug}`}>{g.title}</Link>
          </h2>
          <p>{g.description}</p>
          <p className="text-sm text-muted-foreground">
            {g.author} · {formatGuideDate(g.published)} · {g.readMinutes} min read
          </p>
        </li>
      ))}
    </ul>
  </LegalPage>
);

export default Guides;

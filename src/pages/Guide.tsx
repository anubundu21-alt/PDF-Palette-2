import { Link, useParams } from "react-router-dom";
import LegalPage from "@/components/LegalPage";
import NotFound from "@/pages/NotFound";
import { formatGuideDate, guideBySlug, guides } from "@/lib/guides";
import { getToolByRoute, type PDFTool } from "@/lib/tools";

const Guide = () => {
  const { slug } = useParams();
  const guide = guideBySlug(slug);
  if (!guide) return <NotFound />;

  const guideTools = guide.tools
    .map(getToolByRoute)
    .filter((t): t is PDFTool => Boolean(t));
  const more = guides.filter((g) => g.slug !== guide.slug).slice(0, 3);

  return (
    <LegalPage
      title={guide.title}
      description={guide.description}
      parent={{ to: "/guides", label: "Guides" }}
      byline={`By ${guide.author} · ${formatGuideDate(guide.published)} · ${guide.readMinutes} min read`}
    >
      {guide.sections.map((section, i) => (
        <section key={i}>
          {section.heading && <h2>{section.heading}</h2>}
          {section.paragraphs?.map((p, j) => <p key={j}>{p}</p>)}
          {section.list && (
            <ul>
              {section.list.map((item, j) => (
                <li key={j}>{item}</li>
              ))}
            </ul>
          )}
          {i === 0 && guide.image && (
            <figure className="mt-6">
              <img
                src={guide.image}
                alt={guide.imageAlt ?? ""}
                width={920}
                height={700}
                loading="lazy"
                className="w-full rounded-xl border border-border"
              />
              <figcaption className="mt-2 text-sm text-muted-foreground">{guide.imageAlt}</figcaption>
            </figure>
          )}
        </section>
      ))}
      {guideTools.length > 0 && (
        <section>
          <h2>Tools used in this guide</h2>
          <ul>
            {guideTools.map((t) => (
              <li key={t.route}>
                <Link to={t.route}>{t.name}</Link>
              </li>
            ))}
          </ul>
        </section>
      )}
      <section>
        <h2>More guides</h2>
        <ul>
          {more.map((g) => (
            <li key={g.slug}>
              <Link to={`/guides/${g.slug}`}>{g.title}</Link>
            </li>
          ))}
        </ul>
      </section>
    </LegalPage>
  );
};

export default Guide;

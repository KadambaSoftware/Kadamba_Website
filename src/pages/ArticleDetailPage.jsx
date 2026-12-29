import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { PageHero } from '../components/headings/Headings';
import { PrimaryButton } from '../components/buttons/Buttons';
import { INSIGHTS } from '../data/insights';

export default function ArticleDetailPage() {
  const { id } = useParams();
  const article = INSIGHTS.find((a) => a.id === id);

  useDocumentTitle(
    article ? article.title : 'Article Not Found',
    article ? article.excerpt : 'Insights article'
  );

  if (!article) {
    return (
      <section className="flex min-h-[65svh] items-center justify-center px-4 pt-28 pb-16 text-center">
        <div>
          <h1 className="fluid-h2 font-display font-bold text-[#263238]">
            Article not found
          </h1>
          <div className="mt-6">
            <PrimaryButton to="/insights">Back to Insights</PrimaryButton>
          </div>
        </div>
      </section>
    );
  }

  const related = INSIGHTS.filter((a) => a.id !== article.id).slice(0, 2);

  return (
    <>
      <PageHero
        eyebrow={`${article.draftBadge} · ${article.category}`}
        title={article.title}
        subtitle={`${article.author} · ${article.date} · ${article.readTime}`}
      >
        <Link
          to="/insights"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#57952D] hover:text-[#79B83B]"
        >
          <ArrowLeft className="h-4 w-4" /> Back to All Insights
        </Link>
      </PageHero>

      <section className="fluid-section bg-white">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-5 text-base leading-relaxed text-[#263238] sm:text-lg">
            {article.content.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          {/* Related Articles */}
          <div className="mt-16 border-t border-[#E5E7EB] pt-12">
            <h2 className="font-display text-2xl font-bold text-[#263238]">
              Related Draft Articles
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {related.map((rel) => (
                <Link
                  key={rel.id}
                  to={`/insights/${rel.id}`}
                  className="group rounded-xl border border-[#E5E7EB] bg-[#F8FAFC] p-5 transition-colors hover:border-[#57952D]"
                >
                  <span className="text-xs font-semibold text-[#57952D]">{rel.category}</span>
                  <h3 className="mt-2 font-display text-lg font-bold text-[#263238] group-hover:text-[#57952D]">
                    {rel.title}
                  </h3>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#57952D]">
                    Read <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

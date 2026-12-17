import React from 'react';
import { ArrowLeft, ArrowRight, BookOpen, FileText } from 'lucide-react';
import { Language } from '../data/scrapData';
import { CmsPageRecord } from '../types/cms';
import { ResilientImage } from './ResilientImage';

interface ArticlesAndPagesSectionProps {
  lang: Language;
  pages: CmsPageRecord[];
  onNavigate: (path: string) => void;
}

export const ArticlesAndPagesSection: React.FC<ArticlesAndPagesSectionProps> = ({
  lang,
  pages,
  onNavigate,
}) => {
  const isEn = lang === 'en';
  const publishedPages = pages.filter((p) => p.published);

  const go = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <section className="min-h-[82vh] py-12 lg:py-16 sky-canvas text-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <a
          href="/"
          onClick={(e) => go(e, '/')}
          className="inline-flex items-center gap-2 text-sm font-semibold text-sky-600 hover:text-sky-700 mb-6"
        >
          <ArrowLeft className={`w-4 h-4 ${!isEn ? 'rotate-180' : ''}`} aria-hidden="true" />
          <span>{isEn ? 'Back to Home' : 'العودة للرئيسية'}</span>
        </a>

        <div className="max-w-2xl mb-10">
          <p className="text-xs font-bold tracking-wider text-sky-600 uppercase mb-2">
            {isEn ? 'Guides & Dedicated Pages' : 'الأدلة والصفحات المستقلة'}
          </p>
          <h1
            className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-slate-900"
            style={{ textWrap: 'balance' }}
          >
            {isEn ? (
              <>
                Madinah Scrap <span className="text-sky-600">Guides & Pages</span>
              </>
            ) : (
              <>
                أدلة وصفحات <span className="text-sky-600">بيع السكراب</span> بالمدينة
              </>
            )}
          </h1>
          <p className="text-base text-slate-600 mt-3 leading-relaxed">
            {isEn
              ? 'Click any article or page below to open it at its own dedicated URL with full details and pricing tips.'
              : 'اضغط على أي مقال أو صفحة أدناه لفتحها برابطها المستقل مع كافة التفاصيل.'}
          </p>
        </div>

        {/* Uniform Equal-Height 3-Column Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {publishedPages.map((page) => {
            const title = (isEn ? page.titleEn : page.titleAr) || page.titleEn;
            const excerpt =
              (isEn ? page.excerptEn : page.excerptAr) ||
              page.excerptEn ||
              page.contentEn.slice(0, 140) + '...';
            const typeLabel =
              page.pageType === 'article'
                ? isEn
                  ? 'SEO Article'
                  : 'مقال'
                : isEn
                ? 'Service Page'
                : 'صفحة خدمة';
            const targetUrl =
              page.pageType === 'page' ? `/services/${page.slug}` : `/pages/${page.slug}`;

            return (
              <a
                key={page.id}
                href={targetUrl}
                onClick={(e) => go(e, targetUrl)}
                className="group h-full sky-card rounded-2xl p-5 flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
              >
                <div>
                  <div className="aspect-[4/3] w-full rounded-xl overflow-hidden bg-sky-50 border border-sky-100 mb-4">
                    {page.coverImage ? (
                      <ResilientImage
                        src={page.coverImage}
                        alt={title}
                        title={title}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-sky-50">
                        {page.pageType === 'article' ? (
                          <BookOpen className="w-10 h-10 text-sky-600" aria-hidden="true" />
                        ) : (
                          <FileText className="w-10 h-10 text-sky-600" aria-hidden="true" />
                        )}
                      </div>
                    )}
                  </div>

                  <p className="text-xs font-semibold text-sky-600 mb-1.5 truncate">
                    <span>{typeLabel}</span>
                    <span aria-hidden="true" className="mx-1.5 text-slate-300">
                      ·
                    </span>
                    <span className="text-slate-500">{targetUrl}</span>
                  </p>
                  <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900 group-hover:text-sky-600 transition-colors mb-2 leading-snug line-clamp-2 min-h-[3.2rem]">
                    {title}
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed line-clamp-3 min-h-[3.8rem]">
                    {excerpt}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-sky-100 flex items-center justify-between gap-3">
                  <span className="text-xs font-bold text-sky-600 group-hover:text-sky-700 transition-colors">
                    {isEn ? 'Open Full Page' : 'افتح الصفحة كاملة'}
                  </span>
                  <span className="w-9 h-9 rounded-full sky-btn-primary flex items-center justify-center shrink-0">
                    <ArrowRight
                      className={`w-4 h-4 ${!isEn ? 'rotate-180' : ''}`}
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
};

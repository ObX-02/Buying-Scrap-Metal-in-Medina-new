import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Calculator } from 'lucide-react';
import { DEFAULT_RATES, EstimatorOption, Language } from '../data/scrapData';
import { ScrapRateRecord } from '../types/cms';

interface EstimatorAndProcessProps {
  lang: Language;
  rates: ScrapRateRecord[];
  selectedCategoryId: string;
  onNavigate: (path: string) => void;
  onApplyEstimate: (payload: {
    categoryLabel: string;
    quantityText: string;
  }) => void;
}

export const EstimatorAndProcess: React.FC<EstimatorAndProcessProps> = ({
  lang,
  rates,
  selectedCategoryId,
  onNavigate,
  onApplyEstimate,
}) => {
  const isEn = lang === 'en';

  const mergedOptions: EstimatorOption[] = DEFAULT_RATES.map((def) => {
    const override = rates.find((r) => r.categoryId === def.categoryId);
    return override ? { ...def, ...override } : def;
  });

  const [activeId, setActiveId] = useState<string>(selectedCategoryId || 'copper');
  const activeOption =
    mergedOptions.find((opt) => opt.categoryId === activeId) ?? mergedOptions[0];
  const [quantity, setQuantity] = useState<number>(activeOption.defaultQty);
  const [condition, setCondition] = useState<'clean' | 'mixed'>('clean');

  useEffect(() => {
    if (selectedCategoryId) {
      const match = mergedOptions.find((opt) => opt.categoryId === selectedCategoryId);
      if (match) {
        setActiveId(match.categoryId);
        setQuantity(match.defaultQty);
      }
    }
  }, [selectedCategoryId]);

  const handleCategoryChange = (nextId: string) => {
    setActiveId(nextId);
    const found = mergedOptions.find((opt) => opt.categoryId === nextId);
    if (found) {
      setQuantity(found.defaultQty);
    }
  };

  const multiplier = condition === 'clean' ? 1 : 0.85;
  const minTotal = Math.round(quantity * activeOption.minRateSar * multiplier);
  const maxTotal = Math.round(quantity * activeOption.maxRateSar * multiplier);

  const steps = isEn
    ? [
        {
          num: '01.',
          title: 'Send Photos or Call 0577894248 (24/7)',
          desc: 'Share your Madinah district anytime day or night and what items you have—copper, aluminum kitchens, ACs, iron, or appliances.',
        },
        {
          num: '02.',
          title: 'On-Site Dismantling & Digital Weighing',
          desc: 'Our crew arrives in 30–60 minutes, dismantles units safely if needed, and weighs metals openly on digital scales.',
        },
        {
          num: '03.',
          title: 'Instant Cash or Bank Settlement',
          desc: 'Approve the final total and receive full payment in SAR cash or bank transfer before our truck leaves.',
        },
      ]
    : [
        {
          num: '01.',
          title: 'أرسل الصور أو اتصل على 0577894248 (٢٤ ساعة)',
          desc: 'أخبرنا بحيك في المدينة المنورة في أي وقت ليلاً أو نهاراً ونوع السكراب أو المكيفات أو المطبخ المتوفر لديك.',
        },
        {
          num: '02.',
          title: 'فك مجاني ووزن إلكتروني في موقعك',
          desc: 'يصل فريقنا خلال ٣٠–٦٠ دقيقة، يقوم بالفك عند الحاجة ووزن المعادن أمامك بدقة كاملة.',
        },
        {
          num: '03.',
          title: 'دفع فوري كاش أو تحويل بنكي',
          desc: 'تستلم المبلغ بالكامل بالريال السعودي نقداً أو تحويلاً فورياً قبل تحرك الشاحنة.',
        },
      ];

  const handleLockEstimate = () => {
    const label = isEn ? activeOption.labelEn : activeOption.labelAr;
    const unit = isEn ? activeOption.unitEn : activeOption.unitAr;
    const condLabel =
      condition === 'clean'
        ? isEn
          ? 'Sorted / Good Grade'
          : 'مفروز / نظيف'
        : isEn
        ? 'Mixed / Unsorted'
        : 'مختلط';
    onApplyEstimate({
      categoryLabel: label,
      quantityText: `${quantity} ${unit} (${condLabel}) · Est. ${minTotal.toLocaleString()}–${maxTotal.toLocaleString()} SAR`,
    });
  };

  return (
    <section className="py-12 lg:py-16 sky-canvas text-slate-900 border-b border-sky-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/');
          }}
          className="inline-flex items-center gap-2 text-sm font-semibold text-sky-600 hover:text-sky-700 mb-6"
        >
          <ArrowLeft className={`w-4 h-4 ${!isEn ? 'rotate-180' : ''}`} aria-hidden="true" />
          <span>{isEn ? 'Back to Home' : 'العودة للرئيسية'}</span>
        </a>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: 3-Step Transparent Process */}
          <div className="lg:col-span-5">
            <p className="text-xs font-bold tracking-wider text-sky-600 uppercase mb-2">
              {isEn ? 'How It Works · 24/7' : 'كيف نعمل · ٢٤ ساعة'}
            </p>
            <h1
              className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 mb-8"
              style={{ textWrap: 'balance' }}
            >
              {isEn
                ? 'Madinah Scrap Metal Rates & 3-Step Pickup'
                : 'أسعار السكراب في المدينة المنورة وطريقة البيع'}
            </h1>

            <div className="divide-y divide-sky-100 border-t border-b border-sky-100">
              {steps.map((step) => (
                <div key={step.num} className="py-6">
                  <h2 className="font-display text-lg font-bold text-slate-900 mb-1.5">
                    <span className="font-mono-nums text-sky-600 me-2">
                      {step.num}
                    </span>
                    {step.title}
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Interactive Scrap Payout Estimator */}
          <div className="lg:col-span-7 sky-panel text-slate-900 rounded-2xl p-6 sm:p-8 shadow-lg">
            <div className="flex items-start justify-between gap-4 pb-6 border-b border-sky-100">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-sky-600 mb-1">
                  {isEn ? 'Instant Payout Calculator' : 'حاسبة التقدير الفوري'}
                </p>
                <h2 className="font-display text-2xl font-bold text-slate-900">
                  {isEn ? 'Estimate Your Scrap Value in SAR' : 'احسب القيمة التقديرية بالريال'}
                </h2>
              </div>
              <div className="w-10 h-10 rounded-full bg-sky-50 border border-sky-200 text-sky-600 flex items-center justify-center shrink-0">
                <Calculator className="w-5 h-5" aria-hidden="true" />
              </div>
            </div>

            <div className="space-y-6 pt-6">
              <div>
                <label
                  htmlFor="estimator-category"
                  className="block text-xs font-semibold text-slate-700 mb-2"
                >
                  {isEn ? '1. Select Scrap Metal or Item Type' : '١. اختر نوع المعدن أو الجهاز'}
                </label>
                <select
                  id="estimator-category"
                  value={activeId}
                  onChange={(e) => handleCategoryChange(e.target.value)}
                  className="w-full sky-input px-4 py-3 text-sm"
                >
                  {mergedOptions.map((opt) => (
                    <option key={opt.categoryId} value={opt.categoryId} className="bg-white text-slate-900">
                      {isEn ? opt.labelEn : opt.labelAr}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <div className="flex items-center justify-between gap-4 mb-2">
                  <label
                    htmlFor="estimator-qty"
                    className="text-xs font-semibold text-slate-700"
                  >
                    {isEn
                      ? `2. Estimated Quantity (${activeOption.unitEn})`
                      : `٢. الكمية التقديرية (${activeOption.unitAr})`}
                  </label>
                  <span className="font-mono-nums text-base font-bold text-sky-600">
                    {quantity} {isEn ? activeOption.unitEn : activeOption.unitAr}
                  </span>
                </div>

                <input
                  id="estimator-qty"
                  type="range"
                  min={activeOption.minQty}
                  max={activeOption.maxQty}
                  step={activeOption.step}
                  value={quantity}
                  onChange={(e) => setQuantity(Number(e.target.value))}
                  className="w-full accent-sky-600 cursor-pointer"
                />
                <div className="flex justify-between text-xs text-slate-500 font-mono-nums mt-1">
                  <span>
                    {activeOption.minQty} {isEn ? activeOption.unitEn : activeOption.unitAr}
                  </span>
                  <span>
                    {activeOption.maxQty} {isEn ? activeOption.unitEn : activeOption.unitAr}
                  </span>
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold text-slate-700 mb-2">
                  {isEn ? '3. Material Grade / Condition' : '٣. حالة الفرز والنظافة'}
                </p>
                <div className="grid grid-cols-2 gap-2 p-1 bg-sky-50 border border-sky-200 rounded-xl">
                  <button
                    type="button"
                    onClick={() => setCondition('clean')}
                    className={`py-2.5 px-3 text-xs sm:text-sm font-semibold rounded-lg transition-colors cursor-pointer ${
                      condition === 'clean'
                        ? 'bg-sky-600 text-white shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {isEn ? 'Sorted / Clean' : 'مفروز ونظيف'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setCondition('mixed')}
                    className={`py-2.5 px-3 text-xs sm:text-sm font-semibold rounded-lg transition-colors cursor-pointer ${
                      condition === 'mixed'
                        ? 'bg-sky-600 text-white shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {isEn ? 'Mixed / Unsorted' : 'مختلط / غير مفروز'}
                  </button>
                </div>
              </div>

              <div className="bg-sky-50 border border-sky-200 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold text-sky-700 mb-1">
                    {isEn ? 'Indicative Madinah Payout Range' : 'النطاق التقديري للسعر'}
                  </p>
                  <p className="font-mono-nums text-2xl sm:text-3xl font-bold text-slate-900" dir="ltr">
                    {minTotal.toLocaleString()} – {maxTotal.toLocaleString()}{' '}
                    <span className="text-sky-600 text-lg">SAR</span>
                  </p>
                  <p className="text-xs text-slate-600 mt-1">
                    {isEn
                      ? 'Final payout confirmed after on-site inspection & digital weighing.'
                      : 'يُعتمد السعر النهائي بعد المعاينة والوزن الإلكتروني في الموقع.'}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleLockEstimate}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-bold sky-btn-primary rounded-full whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>{isEn ? 'Book With Estimate' : 'احجز بهذا التقدير'}</span>
                  <ArrowRight className={`w-4 h-4 ${!isEn ? 'rotate-180' : ''}`} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

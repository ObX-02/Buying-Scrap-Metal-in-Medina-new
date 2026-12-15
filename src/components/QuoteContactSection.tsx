import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  User,
} from 'lucide-react';
import { BUSINESS_INFO, Language, MEDINA_DISTRICTS } from '../data/scrapData';
import { submitPickupInquiry } from '../services/cmsService';
import { SiteSettings } from '../types/cms';

interface QuoteContactSectionProps {
  lang: Language;
  settings: SiteSettings;
  prefilledMaterial: string;
  prefilledDetails: string;
  prefilledDistrict: string;
  onNavigate: (path: string) => void;
}

interface SubmittedRecord {
  id: string;
  name: string;
  phone: string;
  district: string;
  material: string;
  details: string;
}

export const QuoteContactSection: React.FC<QuoteContactSectionProps> = ({
  lang,
  settings,
  prefilledMaterial,
  prefilledDetails,
  prefilledDistrict,
  onNavigate,
}) => {
  const isEn = lang === 'en';

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [district, setDistrict] = useState(
    prefilledDistrict || MEDINA_DISTRICTS[0].nameEn
  );
  const [material, setMaterial] = useState(
    prefilledMaterial || 'Copper Wires, Pipes & Brass'
  );
  const [details, setDetails] = useState(prefilledDetails || '');
  const [errorMsg, setErrorMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedRecord, setSubmittedRecord] = useState<SubmittedRecord | null>(null);

  useEffect(() => {
    if (prefilledMaterial) setMaterial(prefilledMaterial);
  }, [prefilledMaterial]);

  useEffect(() => {
    if (prefilledDetails) setDetails(prefilledDetails);
  }, [prefilledDetails]);

  useEffect(() => {
    if (prefilledDistrict) setDistrict(prefilledDistrict);
  }, [prefilledDistrict]);

  const cleanPhone = settings.phone.replace(/\s+/g, '');
  const waBase = `https://wa.me/${cleanPhone.startsWith('0') ? `966${cleanPhone.slice(1)}` : cleanPhone}`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const trimmedName = name.trim();
    const cleanedPhone = phone.replace(/[\s-]/g, '');

    if (trimmedName.length < 2) {
      setErrorMsg(isEn ? 'Please enter your full name.' : 'يرجى إدخال الاسم الكامل.');
      return;
    }

    if (!/^(?:\+?966|0)?5\d{8}$|^\d{8,14}$/.test(cleanedPhone)) {
      setErrorMsg(
        isEn
          ? 'Please enter a valid Saudi mobile number (e.g. 0577894248).'
          : 'يرجى إدخال رقم جوال سعودي صحيح (مثال: 0577894248).'
      );
      return;
    }

    const record: SubmittedRecord = {
      id: `inq_${Date.now()}`,
      name: trimmedName,
      phone: cleanedPhone,
      district,
      material: material.trim() || 'Mixed Scrap Metal',
      details: details.trim() || (isEn ? '24/7 Pickup requested' : 'طلب سحب ٢٤ ساعة'),
    };

    setSubmitting(true);
    try {
      await submitPickupInquiry(record);
      setSubmittedRecord(record);
    } catch {
      setErrorMsg(
        isEn
          ? 'Could not submit online right now. Please call or WhatsApp 0577894248 directly.'
          : 'تعذر الإرسال حالياً، يرجى الاتصال أو مراسلتنا على واتساب 0577894248 مباشرة.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const buildWhatsAppLink = (record?: SubmittedRecord | null) => {
    const text = record
      ? `Salam ${settings.ownerName}, I want to sell scrap in Madinah.%0AName: ${encodeURIComponent(
          record.name
        )}%0APhone: ${encodeURIComponent(
          record.phone
        )}%0ADistrict: ${encodeURIComponent(
          record.district
        )}%0AMaterial: ${encodeURIComponent(
          record.material
        )}%0ADetails: ${encodeURIComponent(record.details)}`
      : `Salam ${settings.ownerName}, I would like a 24/7 pickup quote for scrap metal in Madinah.`;
    return `${waBase}?text=${text}`;
  };

  const buildMailtoLink = (record: SubmittedRecord) => {
    const subject = encodeURIComponent(
      `Scrap Pickup Request (${record.district}) - ${record.name}`
    );
    const body = encodeURIComponent(
      `Name: ${record.name}\nPhone: ${record.phone}\nDistrict: ${record.district}\nMaterial: ${record.material}\nDetails: ${record.details}`
    );
    return `mailto:${settings.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section className="min-h-[82vh] py-12 lg:py-16 cosmic-canvas text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/');
          }}
          className="inline-flex items-center gap-2 text-sm font-medium text-violet-300 hover:text-amber-300 mb-6"
        >
          <ArrowLeft className={`w-4 h-4 ${!isEn ? 'rotate-180' : ''}`} aria-hidden="true" />
          <span>{isEn ? 'Back to Home' : 'العودة للرئيسية'}</span>
        </a>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Direct Contact Card */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs font-semibold tracking-wider text-violet-300 uppercase mb-2">
                {isEn ? '24/7 Contact & Dispatch' : 'التواصل المباشر وطلب المعاينة ٢٤ ساعة'}
              </p>
              <h1
                className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white"
                style={{ textWrap: 'balance' }}
              >
                {isEn ? (
                  <>
                    Ready to Sell Your <span className="text-violet-300">Scrap Metal</span>?
                  </>
                ) : (
                  <>
                    جاهز لبيع <span className="text-violet-300">السكراب</span> في المدينة المنورة؟
                  </>
                )}
              </h1>
              <p className="text-base text-slate-300 mt-3 leading-relaxed">
                {isEn
                  ? 'Call, message on WhatsApp, or submit your pickup details anytime day or night. Our dispatch supervisor confirms arrival right away.'
                  : 'اتصل مباشرة أو أرسل عبر الواتساب أو النموذج في أي وقت على مدار ٢٤ ساعة، وسيؤكد فريق السحب الموعد فوراً.'}
              </p>
            </div>

            <div className="bubble-panel rounded-3xl p-6 space-y-4">
              <div className="flex items-start gap-3">
                <User className="w-5 h-5 text-amber-300 mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs text-slate-400">
                    {isEn ? 'Owner & Chief Buyer' : 'المالك والمسؤول المباشر'}
                  </p>
                  <p className="text-sm font-semibold text-white">
                    {isEn ? settings.ownerName : BUSINESS_INFO.ownerNameAr}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-amber-300 mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs text-slate-400">
                    {isEn ? '24/7 Mobile & WhatsApp' : 'الجوال والواتساب ٢٤ ساعة'}
                  </p>
                  <a
                    href={`tel:${cleanPhone}`}
                    dir="ltr"
                    className="font-mono-nums text-base font-bold text-amber-300 hover:text-white underline underline-offset-4"
                  >
                    {settings.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-amber-300 mt-0.5 shrink-0" aria-hidden="true" />
                <div className="min-w-0">
                  <p className="text-xs text-slate-400">
                    {isEn ? 'Email Address' : 'البريد الإلكتروني'}
                  </p>
                  <a
                    href={`mailto:${settings.email}`}
                    className="text-sm font-semibold text-white hover:text-amber-300 underline underline-offset-4 break-all"
                  >
                    {settings.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-amber-300 mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs text-slate-400">
                    {isEn ? 'Location & Service Region' : 'الموقع ومنطقة الخدمة'}
                  </p>
                  <p className="text-sm font-medium text-slate-200">
                    {isEn ? settings.locationAddressEn : settings.locationAddressAr}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-amber-300 mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs text-slate-400">
                    {isEn ? 'Availability' : 'أوقات العمل'}
                  </p>
                  <p className="text-sm font-semibold text-amber-300">
                    {isEn ? settings.availabilityEn : settings.availabilityAr}
                  </p>
                </div>
              </div>

              <div className="pt-3 border-t border-indigo-200/15 flex flex-wrap gap-3">
                <a
                  href={`tel:${cleanPhone}`}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-slate-950 bg-white hover:bg-amber-100 rounded-full transition-colors whitespace-nowrap"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>{isEn ? 'Call Now' : 'اتصل الآن'}</span>
                </a>
                <a
                  href={buildWhatsAppLink(null)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-slate-950 bg-amber-400 hover:bg-amber-300 rounded-full transition-colors whitespace-nowrap"
                >
                  <MessageSquare className="w-4 h-4" aria-hidden="true" />
                  <span>{isEn ? 'WhatsApp' : 'واتساب'}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Pickup Booking Form */}
          <div className="lg:col-span-7 bubble-panel rounded-3xl p-6 sm:p-8">
            {submittedRecord ? (
              <div className="py-6 space-y-5">
                <div className="flex items-center gap-3 text-emerald-400">
                  <CheckCircle2 className="w-7 h-7 shrink-0" aria-hidden="true" />
                  <h2 className="font-display text-2xl font-bold text-white">
                    {isEn
                      ? 'Pickup Request Saved & Sent'
                      : 'تم حفظ وإرسال طلب السحب بنجاح'}
                  </h2>
                </div>

                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  {isEn
                    ? `Thank you, ${submittedRecord.name}. Your pickup request for ${submittedRecord.district} is logged in our 24/7 dispatch system. You can also message directly on WhatsApp or Email.`
                    : `شكراً لك ${submittedRecord.name}. تم تسجيل طلبك لحي ${submittedRecord.district} في نظام السحب لدينا (٢٤ ساعة). يمكنك أيضاً إرساله عبر الواتساب للتأكيد الفوري.`}
                </p>

                <div className="bg-[#0B0F1D] border border-white/10 rounded-xl p-4 text-sm space-y-1.5 text-slate-300">
                  <p>
                    <span className="font-semibold text-white">
                      {isEn ? 'Material: ' : 'النوع: '}
                    </span>
                    {submittedRecord.material}
                  </p>
                  <p>
                    <span className="font-semibold text-white">
                      {isEn ? 'Phone: ' : 'الجوال: '}
                    </span>
                    <span className="font-mono-nums" dir="ltr">
                      {submittedRecord.phone}
                    </span>
                  </p>
                  <p>
                    <span className="font-semibold text-white">
                      {isEn ? 'Details: ' : 'التفاصيل: '}
                    </span>
                    {submittedRecord.details}
                  </p>
                </div>

                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href={buildWhatsAppLink(submittedRecord)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-slate-950 bg-amber-400 hover:bg-amber-300 rounded-xl transition-colors"
                  >
                    <MessageSquare className="w-4 h-4" aria-hidden="true" />
                    <span>
                      {isEn ? 'Send Details via WhatsApp' : 'إرسال عبر الواتساب'}
                    </span>
                  </a>

                  <a
                    href={buildMailtoLink(submittedRecord)}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-white/10 border border-white/20 hover:bg-white/15 rounded-xl transition-colors"
                  >
                    <Mail className="w-4 h-4" aria-hidden="true" />
                    <span>{isEn ? 'Send via Email' : 'إرسال عبر البريد'}</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedRecord(null);
                      setName('');
                      setPhone('');
                      setDetails('');
                    }}
                    className="inline-flex items-center justify-center px-4 py-3 text-sm font-medium text-slate-300 hover:text-white cursor-pointer"
                  >
                    {isEn ? 'Submit Another Request' : 'إرسال طلب جديد'}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div>
                  <h2 className="font-display text-2xl font-bold text-white">
                    {isEn ? 'Request 24/7 Free Scrap Pickup' : 'اطلب معاينة وسحب مجاني ٢٤ ساعة'}
                  </h2>
                  <p className="text-sm text-slate-300 mt-1">
                    {isEn
                      ? 'No obligation quote. Day & night trucks available across Madinah.'
                      : 'معاينة مجانية بدون التزام. شاحنات متوفرة ٢٤ ساعة في المدينة المنورة.'}
                  </p>
                </div>

                {errorMsg && (
                  <div
                    role="alert"
                    className="px-4 py-3 rounded-xl bg-red-950/60 border border-red-400/30 text-sm font-medium text-red-200"
                  >
                    {errorMsg}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="quote-name"
                      className="block text-xs font-semibold text-slate-300 mb-1.5"
                    >
                      {isEn ? 'Full Name' : 'الاسم الكامل'}
                    </label>
                    <input
                      id="quote-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={isEn ? 'e.g. Abdullah Al-Harbi' : 'مثال: عبدالله الحربي'}
                      className="w-full cosmic-input px-3.5 py-2.5 text-sm"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="quote-phone"
                      className="block text-xs font-semibold text-slate-300 mb-1.5"
                    >
                      {isEn ? 'Mobile Number (Saudi)' : 'رقم الجوال'}
                    </label>
                    <input
                      id="quote-phone"
                      type="tel"
                      dir="ltr"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="05XXXXXXXX"
                      className="w-full cosmic-input px-3.5 py-2.5 text-sm font-mono-nums"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="quote-district"
                      className="block text-xs font-semibold text-slate-300 mb-1.5"
                    >
                      {isEn ? 'Madinah Neighborhood' : 'الحي في المدينة المنورة'}
                    </label>
                    <select
                      id="quote-district"
                      value={district}
                      onChange={(e) => setDistrict(e.target.value)}
                      className="w-full cosmic-input px-3.5 py-2.5 text-sm"
                    >
                      {MEDINA_DISTRICTS.map((d) => {
                        const val = isEn ? d.nameEn : d.nameAr;
                        return (
                          <option key={d.id} value={val} className="bg-[#0B0C20] text-white">
                            {val}
                          </option>
                        );
                      })}
                      <option value={isEn ? 'Other Madinah Area' : 'حي آخر في المدينة'} className="bg-[#0B0C20] text-white">
                        {isEn ? 'Other Madinah Area' : 'حي آخر في المدينة'}
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="quote-material"
                      className="block text-xs font-semibold text-slate-300 mb-1.5"
                    >
                      {isEn ? 'Primary Scrap Type' : 'نوع السكراب الأساسي'}
                    </label>
                    <input
                      id="quote-material"
                      type="text"
                      value={material}
                      onChange={(e) => setMaterial(e.target.value)}
                      placeholder={
                        isEn
                          ? 'Copper, ACs, Aluminum Kitchen...'
                          : 'نحاس، مكيفات، مطبخ ألمنيوم...'
                      }
                      className="w-full cosmic-input px-3.5 py-2.5 text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="quote-details"
                    className="block text-xs font-semibold text-slate-300 mb-1.5"
                  >
                    {isEn
                      ? 'Estimated Weight / Number of Items & Notes'
                      : 'الكمية التقديرية أو عدد المكيفات وملاحظات الموقع'}
                  </label>
                  <textarea
                    id="quote-details"
                    rows={3}
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    placeholder={
                      isEn
                        ? 'Example: 4 window AC units + 1 aluminum kitchen set on 2nd floor...'
                        : 'مثال: ٤ مكيفات شباك + مطبخ ألمنيوم كامل في الدور الثاني...'
                    }
                    className="w-full cosmic-input px-3.5 py-2.5 text-sm"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full sm:w-auto px-7 py-3.5 text-sm sm:text-base font-semibold text-slate-950 bg-white hover:bg-amber-100 disabled:opacity-60 rounded-full transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                >
                  {submitting
                    ? isEn
                      ? 'Submitting Request...'
                      : 'جاري الإرسال...'
                    : isEn
                    ? 'Confirm Free Pickup Request'
                    : 'تأكيد طلب السحب المجاني'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

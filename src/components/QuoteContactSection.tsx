import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Camera,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  User,
  X,
} from 'lucide-react';
import { BUSINESS_INFO, Language, MEDINA_DISTRICTS } from '../data/scrapData';
import { compressInquiryPhoto, submitPickupInquiry } from '../services/cmsService';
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
  email?: string;
  district: string;
  material: string;
  details: string;
  photoDataUrl?: string;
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
  const [email, setEmail] = useState('');
  const [district, setDistrict] = useState(
    prefilledDistrict || MEDINA_DISTRICTS[0].nameEn
  );
  const [material, setMaterial] = useState(
    prefilledMaterial || 'Copper Wires, Pipes & Brass'
  );
  const [details, setDetails] = useState(prefilledDetails || '');
  const [photoDataUrl, setPhotoDataUrl] = useState('');
  const [photoName, setPhotoName] = useState('');
  const [photoLoading, setPhotoLoading] = useState(false);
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

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setErrorMsg('');
    setPhotoLoading(true);
    try {
      const compressed = await compressInquiryPhoto(file);
      setPhotoDataUrl(compressed);
      setPhotoName(file.name);
    } catch {
      setErrorMsg(
        isEn
          ? 'Could not read image file. Please choose a valid JPG or PNG picture.'
          : 'تعذر قراءة الصورة، يرجى اختيار صورة بصيغة JPG أو PNG.'
      );
    } finally {
      setPhotoLoading(false);
      e.target.value = '';
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const trimmedName = name.trim();
    const cleanedPhone = phone.replace(/[\s-]/g, '');
    const trimmedEmail = email.trim();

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

    if (trimmedEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMsg(
        isEn
          ? 'Please enter a valid Gmail / email address (or leave it empty).'
          : 'يرجى إدخال بريد إلكتروني صحيح أو تركه فارغاً.'
      );
      return;
    }

    const record: SubmittedRecord = {
      id: `inq_${Date.now()}`,
      name: trimmedName,
      phone: cleanedPhone,
      email: trimmedEmail || undefined,
      district,
      material: material.trim() || 'Mixed Scrap Metal',
      details: details.trim() || (isEn ? '24/7 Pickup requested' : 'طلب سحب ٢٤ ساعة'),
      photoDataUrl: photoDataUrl || undefined,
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
        )}${
          record.email ? `%0AEmail: ${encodeURIComponent(record.email)}` : ''
        }%0ADistrict: ${encodeURIComponent(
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
      `Name: ${record.name}\nPhone: ${record.phone}${
        record.email ? `\nEmail: ${record.email}` : ''
      }\nDistrict: ${record.district}\nMaterial: ${record.material}\nDetails: ${record.details}`
    );
    return `mailto:${settings.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section className="min-h-[82vh] py-16 lg:py-20 sky-canvas text-slate-900">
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
          {/* Direct Contact Card */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs font-bold tracking-wider text-sky-600 uppercase mb-2">
                {isEn ? '24/7 Contact & Dispatch' : 'التواصل المباشر وطلب المعاينة ٢٤ ساعة'}
              </p>
              <h1
                className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900"
                style={{ textWrap: 'balance' }}
              >
                {isEn ? (
                  <>
                    Ready to Sell Your <span className="text-sky-600">Scrap Metal</span>?
                  </>
                ) : (
                  <>
                    جاهز لبيع <span className="text-sky-600">السكراب</span> في المدينة المنورة؟
                  </>
                )}
              </h1>
              <p className="text-base text-slate-600 mt-3 leading-relaxed">
                {isEn
                  ? 'Call, message on WhatsApp, or submit your pickup details anytime day or night. Our dispatch supervisor confirms arrival right away.'
                  : 'اتصل مباشرة أو أرسل عبر الواتساب أو النموذج في أي وقت على مدار ٢٤ ساعة، وسيؤكد فريق السحب الموعد فوراً.'}
              </p>
            </div>

            <div className="sky-panel rounded-2xl p-6 space-y-4">
              <div className="flex items-start gap-3">
                <User className="w-5 h-5 text-sky-600 mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs text-slate-500">
                    {isEn ? 'Owner & Chief Buyer' : 'المالك والمسؤول المباشر'}
                  </p>
                  <p className="text-sm font-bold text-slate-900">
                    {isEn ? settings.ownerName : BUSINESS_INFO.ownerNameAr}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-sky-600 mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs text-slate-500">
                    {isEn ? '24/7 Mobile & WhatsApp' : 'الجوال والواتساب ٢٤ ساعة'}
                  </p>
                  <a
                    href={`tel:${cleanPhone}`}
                    dir="ltr"
                    className="font-mono-nums text-base font-bold text-sky-600 hover:text-sky-700 underline underline-offset-4"
                  >
                    {settings.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-sky-600 mt-0.5 shrink-0" aria-hidden="true" />
                <div className="min-w-0">
                  <p className="text-xs text-slate-500">
                    {isEn ? 'Email Address' : 'البريد الإلكتروني'}
                  </p>
                  <a
                    href={`mailto:${settings.email}`}
                    className="text-sm font-semibold text-slate-900 hover:text-sky-600 underline underline-offset-4 break-all"
                  >
                    {settings.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-sky-600 mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs text-slate-500">
                    {isEn ? 'Location & Service Region' : 'الموقع ومنطقة الخدمة'}
                  </p>
                  <p className="text-sm font-medium text-slate-700">
                    {isEn ? settings.locationAddressEn : settings.locationAddressAr}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-sky-600 mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs text-slate-500">
                    {isEn ? 'Availability' : 'أوقات العمل'}
                  </p>
                  <p className="text-sm font-bold text-sky-600">
                    {isEn ? settings.availabilityEn : settings.availabilityAr}
                  </p>
                </div>
              </div>

              <div className="pt-3 border-t border-sky-100 flex flex-wrap gap-3">
                <a
                  href={`tel:${cleanPhone}`}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-bold sky-btn-primary rounded-full whitespace-nowrap"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>{isEn ? 'Call Now' : 'اتصل الآن'}</span>
                </a>
                <a
                  href={buildWhatsAppLink(null)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-500 rounded-full transition-colors whitespace-nowrap"
                >
                  <MessageSquare className="w-4 h-4" aria-hidden="true" />
                  <span>{isEn ? 'WhatsApp' : 'واتساب'}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Pickup Booking Form */}
          <div className="lg:col-span-7 sky-panel rounded-2xl p-6 sm:p-9">
            {submittedRecord ? (
              <div className="py-6 space-y-5">
                <div className="flex items-center gap-3 text-sky-600">
                  <CheckCircle2 className="w-7 h-7 shrink-0" aria-hidden="true" />
                  <h2 className="font-display text-2xl font-bold text-slate-900">
                    {isEn
                      ? 'Pickup Request Saved & Sent'
                      : 'تم حفظ وإرسال طلب السحب بنجاح'}
                  </h2>
                </div>

                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {isEn
                    ? `Thank you, ${submittedRecord.name}. Your pickup request for ${submittedRecord.district} is logged in our 24/7 dispatch system. You can also message directly on WhatsApp or Email.`
                    : `شكراً لك ${submittedRecord.name}. تم تسجيل طلبك لحي ${submittedRecord.district} في نظام السحب لدينا (٢٤ ساعة). يمكنك أيضاً إرساله عبر الواتساب للتأكيد الفوري.`}
                </p>

                <div className="bg-sky-50 border border-sky-200 rounded-xl p-4 text-sm space-y-2 text-slate-700">
                  <p>
                    <span className="font-bold text-slate-900">
                      {isEn ? 'Material: ' : 'النوع: '}
                    </span>
                    {submittedRecord.material}
                  </p>
                  <p>
                    <span className="font-bold text-slate-900">
                      {isEn ? 'Phone: ' : 'الجوال: '}
                    </span>
                    <span className="font-mono-nums" dir="ltr">
                      {submittedRecord.phone}
                    </span>
                  </p>
                  {submittedRecord.email && (
                    <p>
                      <span className="font-bold text-slate-900">
                        {isEn ? 'Gmail / Email: ' : 'البريد الإلكتروني: '}
                      </span>
                      <span dir="ltr">{submittedRecord.email}</span>
                    </p>
                  )}
                  <p>
                    <span className="font-bold text-slate-900">
                      {isEn ? 'Details: ' : 'التفاصيل: '}
                    </span>
                    {submittedRecord.details}
                  </p>
                  {submittedRecord.photoDataUrl && (
                    <div className="pt-2">
                      <img
                        src={submittedRecord.photoDataUrl}
                        alt="Submitted scrap preview"
                        className="w-32 h-24 object-cover rounded-lg border border-sky-200"
                      />
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href={buildWhatsAppLink(submittedRecord)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-500 rounded-full transition-colors"
                  >
                    <MessageSquare className="w-4 h-4" aria-hidden="true" />
                    <span>
                      {isEn ? 'Send Details via WhatsApp' : 'إرسال عبر الواتساب'}
                    </span>
                  </a>

                  <a
                    href={buildMailtoLink(submittedRecord)}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-bold sky-btn-dark rounded-full"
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
                      setEmail('');
                      setDetails('');
                      setPhotoDataUrl('');
                      setPhotoName('');
                    }}
                    className="inline-flex items-center justify-center px-4 py-3 text-sm font-semibold text-slate-600 hover:text-sky-700 cursor-pointer"
                  >
                    {isEn ? 'Submit Another Request' : 'إرسال طلب جديد'}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div>
                  <h2 className="font-display text-2xl font-bold text-slate-900">
                    {isEn ? 'Request 24/7 Free Scrap Pickup' : 'اطلب معاينة وسحب مجاني ٢٤ ساعة'}
                  </h2>
                  <p className="text-sm text-slate-600 mt-1">
                    {isEn
                      ? 'No obligation quote. Day & night trucks available across Madinah.'
                      : 'معاينة مجانية بدون التزام. شاحنات متوفرة ٢٤ ساعة في المدينة المنورة.'}
                  </p>
                </div>

                {errorMsg && (
                  <div
                    role="alert"
                    className="px-4 py-3 rounded-xl bg-red-50 border border-red-200 text-sm font-medium text-red-700"
                  >
                    {errorMsg}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="quote-name"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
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
                      className="w-full sky-input px-3.5 py-2.5 text-sm"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="quote-phone"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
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
                      className="w-full sky-input px-3.5 py-2.5 text-sm font-mono-nums"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="quote-email"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      {isEn ? 'Gmail / Email (Optional)' : 'البريد الإلكتروني / جيميل (اختياري)'}
                    </label>
                    <input
                      id="quote-email"
                      type="email"
                      dir="ltr"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="yourname@gmail.com"
                      className="w-full sky-input px-3.5 py-2.5 text-sm"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="quote-district"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      {isEn ? 'Madinah Neighborhood' : 'الحي في المدينة المنورة'}
                    </label>
                    <select
                      id="quote-district"
                      value={district}
                      onChange={(e) => setDistrict(e.target.value)}
                      className="w-full sky-input px-3.5 py-2.5 text-sm"
                    >
                      {MEDINA_DISTRICTS.map((d) => {
                        const val = isEn ? d.nameEn : d.nameAr;
                        return (
                          <option key={d.id} value={val} className="bg-white text-slate-900">
                            {val}
                          </option>
                        );
                      })}
                      <option value={isEn ? 'Other Madinah Area' : 'حي آخر في المدينة'} className="bg-white text-slate-900">
                        {isEn ? 'Other Madinah Area' : 'حي آخر في المدينة'}
                      </option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="quote-material"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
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
                    className="w-full sky-input px-3.5 py-2.5 text-sm"
                  />
                </div>

                <div>
                  <label
                    htmlFor="quote-details"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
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
                    className="w-full sky-input px-3.5 py-2.5 text-sm"
                  />
                </div>

                <div>
                  <label
                    htmlFor="quote-photo-upload"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    {isEn
                      ? 'Upload Scrap Picture (Optional)'
                      : 'إرفاق صورة السكراب (اختياري)'}
                  </label>
                  <div className="flex flex-wrap items-center gap-3">
                    <label
                      htmlFor="quote-photo-upload"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-dashed border-sky-300 bg-sky-50/70 hover:bg-sky-100/80 text-xs font-bold text-sky-700 cursor-pointer transition-colors"
                    >
                      <Camera className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>
                        {photoLoading
                          ? isEn
                            ? 'Processing image...'
                            : 'جاري تجهيز الصورة...'
                          : photoDataUrl
                          ? isEn
                            ? 'Change Picture'
                            : 'تغيير الصورة'
                          : isEn
                          ? 'Choose Photo / Camera'
                          : 'اختر صورة أو التقط بالكاميرا'}
                      </span>
                      <input
                        id="quote-photo-upload"
                        type="file"
                        accept="image/*"
                        onChange={handlePhotoUpload}
                        className="sr-only"
                      />
                    </label>

                    {photoDataUrl && (
                      <div className="inline-flex items-center gap-3 bg-sky-50 border border-sky-200 rounded-xl p-2 pe-3">
                        <img
                          src={photoDataUrl}
                          alt="Uploaded scrap preview"
                          className="w-12 h-12 object-cover rounded-lg border border-sky-200"
                        />
                        <span className="text-xs font-semibold text-slate-700 max-w-[140px] truncate">
                          {photoName || (isEn ? 'Photo attached' : 'الصورة مرفقة')}
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            setPhotoDataUrl('');
                            setPhotoName('');
                          }}
                          aria-label={isEn ? 'Remove picture' : 'حذف الصورة'}
                          className="p-1 text-slate-400 hover:text-red-600 rounded-full hover:bg-red-50 cursor-pointer"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={submitting || photoLoading}
                  className="w-full sm:w-auto px-8 py-3.5 text-sm sm:text-base font-bold sky-btn-primary disabled:opacity-60 rounded-full cursor-pointer"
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

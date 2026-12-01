import Image from "next/image";
import Link from "next/link";
import { isHiddenPage } from "@/lib/hidden-pages";
import { type ReactNode } from "react";
import { ArrowRight, CheckCircle, ChevronRight, Star } from "lucide-react";
import SectionImage from "@/components/SectionImage";
import GalleryLightbox from "@/components/GalleryLightbox";

export interface ServiceSection {
  title: string;
  content: string;
  /** รูปภาพประกอบ section (ถ้าไม่ส่งจะแสดงเลข 01/02/...) */
  image?: string;
  imageAlt?: string;
}

export interface ServiceFeature {
  icon: ReactNode;
  title: string;
  desc: string;
}

export interface ServiceArea {
  title: string;
  desc: string;
}

export interface ServicePageProps {
  badge: string;
  title: string;
  titleEn: string;
  heroDesc: string;
  /** บรรทัดสั้น ๆ ใต้ heroDesc เช่น ราคา ระยะเวลา */
  heroNotes?: string[];
  /** ปุ่มโทรใน hero แทนปุ่ม "ดูบริการทั้งหมด" เช่น "097-426-6956" */
  heroPhone?: string;
  whatIs: string;
  /** หัวข้อของ section whatIs (ค่าเริ่มต้น: "{title} คืออะไร?") */
  whatIsTitle?: string;
  features: ServiceFeature[];
  areas?: ServiceArea[];
  /** หัวข้อสำหรับ areas section (ค่าเริ่มต้น: "ฉีดบริเวณไหนได้บ้าง?") */
  areasTitle?: string;
  /** ป้ายเล็กเหนือหัวข้อ areas (ค่าเริ่มต้น: "บริเวณที่รักษาได้") */
  areasLabel?: string;
  suitableFor?: string[];
  sections?: ServiceSection[];
  ctaText?: string;
  relatedServices?: { label: string; href: string }[];
  /** YouTube video IDs (ไม่ต้องใส่ URL เต็ม ใส่แค่ ID เช่น "bnkmmmWAzKM") */
  videos?: string[];
  /** รูปภาพเคสลูกค้า แสดงเป็น grid gallery */
  galleryImages?: { src: string; alt?: string }[];
  /** หัวข้อ gallery (ค่าเริ่มต้น: "ผลลัพธ์จากลูกค้าจริง") */
  galleryTitle?: string;
  accentColor?: string;
  parentBreadcrumb?: { label: string; href: string };
  /** รูปภาพใต้ whatIs text ในคอลัมน์ซ้าย */
  whatIsImage?: string;
  whatIsImageAlt?: string;
  /** รูปภาพใน Image Section (ถ้าไม่ส่งจะใช้ /images/treatment-room.png เป็นค่าเริ่มต้น) */
  heroImage?: string;
  /** alt text สำหรับรูปภาพ Image Section */
  heroImageAlt?: string;
  /** รูปแบบการแสดงผลของ Image Section: "banner" (ค่าเริ่มต้น, กว้างเต็ม crop เป็นแบนเนอร์), "square" (1:1 แสดงเต็มรูป), "contain" (แสดงรูปเต็มไม่ crop) หรือ "none" */
  heroImageAspect?: "banner" | "square" | "contain" | "none";
}

const LINE_URL = "https://line.me/R/ti/p/@debeauclinic";

export default function ServicePageLayout({
  badge,
  title,
  titleEn,
  heroDesc,
  heroNotes,
  heroPhone,
  whatIs,
  whatIsTitle,
  features,
  areas,
  areasTitle = "ฉีดบริเวณไหนได้บ้าง?",
  areasLabel = "บริเวณที่รักษาได้",
  suitableFor,
  sections,
  ctaText = "ปรึกษาหมอโบฟรี",
  relatedServices: allRelatedServices,
  videos,
  galleryImages,
  galleryTitle = "ผลลัพธ์จากลูกค้าจริง",
  accentColor = "#c38789",
  parentBreadcrumb,
  whatIsImage,
  whatIsImageAlt = "De Beau Clinic",
  heroImage = "/images/treatment-room.png",
  heroImageAlt = "De Beau Clinic treatment",
  heroImageAspect = "banner",
}: ServicePageProps) {
  const relatedServices = allRelatedServices?.filter((s) => !isHiddenPage(s.href));
  return (
    <div style={{ backgroundColor: "#e8e7e5" }}>
      {/* ── Hero ── */}
      <section
        className="relative pt-36 pb-20 px-6 overflow-hidden"
        style={{ backgroundColor: "#4a3a2f" }}
      >
        {/* Decorative top line gradient */}
        <div
          className="absolute top-0 left-0 w-full h-px"
          style={{
            background:
              "linear-gradient(to right, transparent, #c38789, transparent)",
          }}
        />
        {/* BG decorative gradient overlay */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            background:
              "radial-gradient(ellipse at top right, #c38789 0%, transparent 60%)",
          }}
        />
        <div
          className="absolute bottom-0 left-0 w-full h-px"
          style={{ backgroundColor: "rgba(199,191,181,0.2)" }}
        />

        <div className="max-w-5xl mx-auto relative z-10">
          {/* Breadcrumb */}
          <nav
            className="flex items-center gap-2 text-sm tracking-wider mb-8"
            style={{ color: "rgba(255,255,255,0.5)" }}
          >
            <Link
              href="/"
              className="hover:text-white transition-colors cursor-pointer"
            >
              หน้าแรก
            </Link>
            <ChevronRight size={12} />
            {parentBreadcrumb ? (
              <>
                <Link
                  href={parentBreadcrumb.href}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  {parentBreadcrumb.label}
                </Link>
                <ChevronRight size={12} />
                <span style={{ color: "#c38789" }}>{title}</span>
              </>
            ) : (
              <span style={{ color: "#c38789" }}>{title}</span>
            )}
          </nav>

          {/* Badge pill (keeps rounded-full) */}
          <span
            className="inline-block text-sm tracking-[0.3em] uppercase font-semibold px-5 py-2 rounded-full mb-6"
            style={{
              backgroundColor: "rgba(195,135,137,0.2)",
              color: accentColor,
            }}
          >
            {badge}
          </span>

          <h1
            className="font-sans text-[2.75rem] lg:text-6xl font-light leading-[1.1] tracking-wide mb-4"
            style={{ color: "#fff" }}
          >
            {title}
          </h1>

          <p
            className="text-base lg:text-lg tracking-[0.15em] uppercase mb-6"
            style={{ color: "rgba(255,255,255,0.55)" }}
          >
            {titleEn}
          </p>

          <p
            className="text-lg lg:text-xl font-light leading-relaxed max-w-2xl"
            style={{ color: "rgba(255,255,255,0.85)" }}
          >
            {heroDesc}
          </p>

          {heroNotes && heroNotes.length > 0 && (
            <ul className="mt-6 space-y-2 max-w-2xl">
              {heroNotes.map((note) => (
                <li
                  key={note}
                  className="flex gap-3 text-[15px] lg:text-base font-light leading-relaxed"
                  style={{ color: "rgba(255,255,255,0.8)" }}
                >
                  <span style={{ color: accentColor }}>•</span>
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          )}

          <div className="flex flex-wrap gap-4 mt-8">
            <a
              href={LINE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary cursor-pointer"
            >
              {ctaText}
              <ArrowRight size={16} />
            </a>
            {heroPhone ? (
              <a
                href={`tel:${heroPhone.replace(/[^0-9+]/g, "")}`}
                className="btn-outline cursor-pointer"
                style={{
                  borderColor: "rgba(255,255,255,0.3)",
                  color: "#fff",
                }}
              >
                โทรสอบถาม {heroPhone}
              </a>
            ) : (
              <Link
                href="/#services"
                className="btn-outline cursor-pointer"
                style={{
                  borderColor: "rgba(255,255,255,0.3)",
                  color: "#fff",
                }}
              >
                ดูบริการทั้งหมด
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* ── What Is ── */}
      <section className="py-20 px-6" style={{ backgroundColor: "#fff" }}>
        <div className="max-w-5xl mx-auto grid lg:grid-cols-2 gap-12 items-start">
          <div>
            {heroImageAspect === "square" && (
              <div
                className="relative w-full overflow-hidden mb-8"
                style={{ aspectRatio: "1 / 1" }}
              >
                <Image
                  src={heroImage}
                  alt={heroImageAlt}
                  fill
                  className="object-contain"
                  sizes="(max-width: 768px) 100vw, 600px"
                />
              </div>
            )}
            <p className="section-label" style={{ textAlign: "left" }}>
              เกี่ยวกับการรักษา
            </p>
            <h2
              className="section-heading text-[28px] lg:text-[36px] mt-2 mb-5"
              style={{ color: "#4a3a2f", fontWeight: 400 }}
            >
              {whatIsTitle ?? `${title} คืออะไร?`}
            </h2>
            <div
              className="w-10 h-0.5 mb-6"
              style={{
                background: `linear-gradient(to right, ${accentColor}, #5d524f)`,
              }}
            />
            <p
              className="text-[16px] lg:text-[17px] leading-relaxed font-light"
              style={{ color: "#4a3a2f" }}
            >
              {whatIs}
            </p>
            {whatIsImage && (
              <div className="mt-8">
                <Image
                  src={whatIsImage}
                  alt={whatIsImageAlt}
                  width={0}
                  height={0}
                  sizes="(max-width: 768px) 100vw, 500px"
                  className="w-full h-auto"
                />
              </div>
            )}
          </div>

          {/* Feature cards — sharp edges, no border-radius */}
          <div className="grid grid-cols-2 gap-4">
            {features.map((f, i) => (
              <div
                key={i}
                className="p-5 flex flex-col gap-2"
                style={{
                  backgroundColor: i % 2 === 0 ? "#e8e7e5" : "#fff",
                  border: "1px solid #e0ddd9",
                }}
              >
                <div
                  className="w-9 h-9 flex items-center justify-center"
                  style={{ backgroundColor: `${accentColor}18` }}
                >
                  <span style={{ color: accentColor }}>{f.icon}</span>
                </div>
                <p
                  className="text-[16px] lg:text-[17px] font-semibold leading-snug"
                  style={{ color: "#3a2e2b" }}
                >
                  {f.title}
                </p>
                <p
                  className="text-[14px] lg:text-[15px] font-light leading-relaxed"
                  style={{ color: "#4a3a2f" }}
                >
                  {f.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Image Section (เฉพาะโหมด banner / contain) ── */}
      {heroImageAspect !== "square" && heroImageAspect !== "none" && (
        <section className="px-6 pb-16" style={{ backgroundColor: "#fff" }}>
          <div className="max-w-5xl mx-auto">
            {heroImageAspect === "contain" ? (
              <div className="flex justify-center">
                <Image
                  src={heroImage}
                  alt={heroImageAlt}
                  width={0}
                  height={0}
                  sizes="700px"
                  style={{ maxWidth: "700px", width: "100%", height: "auto" }}
                />
              </div>
            ) : (
              <div
                className="relative w-full overflow-hidden"
                style={{ minHeight: "320px" }}
              >
                <Image
                  src={heroImage}
                  alt={heroImageAlt}
                  fill
                  className="object-cover img-zoom"
                  sizes="(max-width: 768px) 100vw, 1200px"
                />
              </div>
            )}
          </div>
        </section>
      )}

      {/* ── Areas / Suitable For ── */}
      {(areas || suitableFor) && (
        <section
          className="py-20 px-6"
          style={{ backgroundColor: "#e8e7e5" }}
        >
          <div className="max-w-5xl mx-auto">
            {areas && (
              <>
                <div className="text-center mb-12">
                  <p className="section-label">{areasLabel}</p>
                  <h2 className="section-heading mt-2">
                    {areasTitle}
                  </h2>
                  <div className="divider-rose mt-4" />
                </div>
                <div
                  className={`grid sm:grid-cols-2 gap-5 ${
                    areas.length === 4 ? "max-w-4xl mx-auto" : "lg:grid-cols-3"
                  }`}
                >
                  {areas.map((area, i) => (
                    <div
                      key={i}
                      className="p-6"
                      style={{
                        backgroundColor: "#fff",
                        border: "1px solid #e0ddd9",
                      }}
                    >
                      <div
                        className="font-sans w-8 h-8 flex items-center justify-center text-sm font-semibold mb-3"
                        style={{
                          backgroundColor: `${accentColor}20`,
                          color: accentColor,
                        }}
                      >
                        {i + 1}
                      </div>
                      <h3
                        className="text-[18px] lg:text-[20px] font-semibold mb-2 leading-snug"
                        style={{ color: "#3a2e2b" }}
                      >
                        {area.title}
                      </h3>
                      <p
                        className="text-[15px] lg:text-[16px] leading-relaxed font-light"
                        style={{ color: "#4a3a2f" }}
                      >
                        {area.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </>
            )}

            {suitableFor && (
              <div className={areas ? "mt-16" : ""}>
                <div className="text-center mb-12">
                  <p className="section-label">ใครเหมาะกับการรักษานี้?</p>
                  <h2 className="section-heading mt-2">เหมาะสำหรับ</h2>
                  <div className="divider-rose mt-4" />
                </div>
                <div className="max-w-2xl mx-auto flex flex-col gap-3">
                  {suitableFor.map((item, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <CheckCircle
                        size={20}
                        className="mt-1 shrink-0"
                        style={{ color: accentColor }}
                      />
                      <span
                        className="text-[16px] lg:text-[17px] leading-relaxed"
                        style={{ color: "#3a2e2b" }}
                      >
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* ── Extra Sections ── */}
      {sections && sections.length > 0 && (
        <section className="py-20 px-6" style={{ backgroundColor: "#fff" }}>
          <div className="max-w-5xl mx-auto flex flex-col gap-12">
            {sections.map((s, i) => (
              <div
                key={i}
                className={`flex flex-col gap-8 ${
                  s.image ? `lg:flex-row ${i % 2 !== 0 ? "lg:flex-row-reverse" : ""}` : ""
                }`}
              >
                <div className={`${s.image ? "lg:w-1/2" : "w-full"} flex flex-col justify-center gap-4`}>
                  <h3
                    className="text-[22px] lg:text-[26px] font-semibold leading-snug"
                    style={{ color: "#3a2e2b" }}
                  >
                    {s.title}
                  </h3>
                  <p
                    className="text-[16px] lg:text-[17px] leading-relaxed font-light whitespace-pre-line"
                    style={{ color: "#4a3a2f" }}
                  >
                    {s.content}
                  </p>
                </div>
                {/* รูปภาพ — แสดงเฉพาะเมื่อมีรูป */}
                {s.image && (
                  <div className="lg:w-1/2">
                    <SectionImage
                      src={s.image}
                      alt={s.imageAlt ?? s.title}
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ── Gallery (เคสลูกค้า) ── */}
      {galleryImages && galleryImages.length > 0 && (
        <section className="py-20 px-6" style={{ backgroundColor: "#e8e7e5" }}>
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <p className="section-label">ผลลัพธ์จริง</p>
              <h2 className="section-heading mt-2">{galleryTitle}</h2>
              <div className="divider-rose mt-4" />
            </div>
            <GalleryLightbox images={galleryImages} title={galleryTitle} />
          </div>
        </section>
      )}

      {/* ── Videos ── */}
      {videos && videos.length > 0 && (
        <section className="py-24 lg:py-28 px-6" style={{ backgroundColor: "#fff" }}>
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-14">
              <p className="section-label mb-3">Video</p>
              <h2 className="section-heading mb-5">ชมวิดีโอจากคลินิก</h2>
              <div className="divider-rose mb-6" />
              <p className="max-w-xl mx-auto text-[17px] lg:text-[18px] leading-relaxed font-light text-[#4a3a2f]">
                ทำความรู้จักคลินิก และฟังเรื่องราวจากหมอโบโดยตรง
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {videos.map((id) => (
                <div key={id} className="group">
                  <div
                    className="relative w-full overflow-hidden"
                    style={{ aspectRatio: "16/9", backgroundColor: "#3a2e2b" }}
                  >
                    <iframe
                      src={`https://www.youtube-nocookie.com/embed/${id}?rel=0`}
                      title="วิดีโอเดอโบคลินิก"
                      loading="lazy"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      referrerPolicy="strict-origin-when-cross-origin"
                      allowFullScreen
                      className="absolute inset-0 w-full h-full"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Why Dr. Beau ── */}
      <section className="py-20 px-6" style={{ backgroundColor: "#4a3a2f" }}>
        <div className="max-w-5xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="section-label mb-3">Why Choose Us</p>
            <h2
              className="font-sans text-3xl font-light leading-snug mb-5"
              style={{ color: "#fff" }}
            >
              ทำไมต้อง
              <br />
              <span style={{ color: "#c38789" }}>
                หมอโบ เดอโบคลินิก?
              </span>
            </h2>
            <div className="flex flex-col gap-4">
              {[
                "แพทย์เฉพาะทางด้านผิวหนัง จบจากรามาธิบดี + Boston University",
                "ประสบการณ์มากกว่า 15 ปี ดูแลคนไข้ 30,000+ เคส",
                "ดูแลเองทุกเคส ไม่ส่งต่อให้พยาบาล",
                "ใช้ผลิตภัณฑ์นำเข้าจากยุโรป ผ่าน อย. ไทย",
                "Top 5 คลินิกฉีดฟิลเลอร์ของไทย 3 ปีซ้อน",
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <CheckCircle
                    size={18}
                    className="mt-1 shrink-0"
                    style={{ color: "#c38789" }}
                  />
                  <span
                    className="text-[16px] lg:text-[17px] font-light leading-relaxed"
                    style={{ color: "rgba(255,255,255,0.9)" }}
                  >
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Doctor card — portrait-led */}
          <div
            className="relative overflow-hidden"
            style={{
              backgroundColor: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.1)",
            }}
          >
            {/* Portrait */}
            <div
              className="relative w-full"
              style={{ aspectRatio: "4/5", backgroundColor: "#3a2e2b" }}
            >
              <Image
                src="/images/doctor-portrait.jpg"
                alt="หมอโบ พญ.ปาริฉัตร ตัณชวนิชย์"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 460px"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to top, rgba(58,46,43,0.95) 0%, rgba(58,46,43,0.4) 45%, rgba(58,46,43,0.05) 75%)",
                }}
              />

              {/* Rating chip */}
              <div
                className="absolute top-4 left-4 flex items-center gap-2 px-3 py-1.5"
                style={{ backgroundColor: "rgba(255,255,255,0.95)" }}
              >
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={11} fill="#c38789" color="#c38789" />
                  ))}
                </div>
                <span
                  className="text-[11px] tracking-wide font-medium"
                  style={{ color: "#4a3a2f" }}
                >
                  30,000+ เคส
                </span>
              </div>

              {/* Name block */}
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <p
                  className="text-[10px] tracking-[0.25em] uppercase mb-2"
                  style={{ color: "#e0b3b4" }}
                >
                  Founder &amp; Medical Director
                </p>
                <p
                  className="font-sans text-2xl font-light leading-tight"
                  style={{ color: "#fff" }}
                >
                  พญ. ปาริฉัตร ตัณชวนิชย์
                </p>
                <p
                  className="text-[13px] mt-1.5"
                  style={{ color: "rgba(255,255,255,0.65)" }}
                >
                  หมอโบ · ว.26110 · ประสบการณ์ 16+ ปี
                </p>
              </div>
            </div>

            {/* Actions */}
            <div className="p-6 flex flex-col gap-3">
              <a
                href={LINE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2.5 py-3.5 text-sm font-medium cursor-pointer transition-transform hover:-translate-y-0.5"
                style={{ backgroundColor: "#c38789", color: "#fff" }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19.365 9.863c.349 0 .63.285.63.631 0 .345-.281.63-.63.63H17.61v1.125h1.755c.349 0 .63.283.63.63 0 .344-.281.629-.63.629h-2.386c-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63h2.386c.346 0 .627.285.627.63 0 .349-.281.63-.63.63H17.61v1.125h1.755zm-3.855 3.016c0 .27-.174.51-.432.596-.064.021-.133.031-.199.031-.211 0-.391-.09-.51-.25l-2.443-3.317v2.94c0 .344-.279.629-.631.629-.346 0-.626-.285-.626-.629V8.108c0-.27.173-.51.43-.595.06-.023.136-.033.194-.033.195 0 .375.104.495.254l2.462 3.33V8.108c0-.345.282-.63.63-.63.345 0 .63.285.63.63v4.771zm-5.741 0c0 .344-.282.629-.631.629-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63.346 0 .628.285.628.63v4.771zm-2.466.629H4.917c-.345 0-.63-.285-.63-.629V8.108c0-.345.285-.63.63-.63.348 0 .63.285.63.63v4.141h1.756c.348 0 .629.283.629.63 0 .344-.281.629-.629.629M24 10.314C24 4.943 18.615.572 12 .572S0 4.943 0 10.314c0 4.811 4.27 8.842 10.035 9.608.391.082.923.258 1.058.59.12.301.079.766.038 1.08l-.164 1.02c-.045.301-.24 1.186 1.049.645 1.291-.539 6.916-4.078 9.436-6.975C23.176 14.393 24 12.458 24 10.314" />
                </svg>
                ปรึกษาหมอโบฟรี ผ่าน LINE
              </a>
              <Link
                href="/about-dr-beau"
                className="w-full flex items-center justify-center gap-1.5 py-3 text-sm font-light transition-colors cursor-pointer"
                style={{
                  color: "rgba(255,255,255,0.6)",
                  border: "1px solid rgba(255,255,255,0.15)",
                }}
              >
                อ่านประวัติหมอโบ
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Related Services ── */}
      {relatedServices && relatedServices.length > 0 && (
        <section
          className="py-16 px-6"
          style={{ backgroundColor: "#e8e7e5" }}
        >
          <div className="max-w-5xl mx-auto">
            <h3
              className="section-label text-center mb-8"
            >
              บริการที่เกี่ยวข้อง
            </h3>
            <div className="flex flex-wrap justify-center gap-3">
              {relatedServices.map((s) => (
                <Link
                  key={s.href}
                  href={s.href}
                  className="px-6 py-3 text-[15px] lg:text-[16px] font-medium transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
                  style={{
                    backgroundColor: "#fff",
                    color: "#4a3a2f",
                    border: "1px solid #e0ddd9",
                  }}
                >
                  {s.label}
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ScanSearch, Layers, UserCheck, TrendingUp } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingLine from "@/components/FloatingLine";
import ServicePageLayout from "@/components/ServicePageLayout";
import { isHiddenPage } from "@/lib/hidden-pages";

// ตอนซ่อนหน้า ไม่ส่ง title/description ออกไปกับหน้า 404 ด้วย
export const metadata: Metadata = isHiddenPage("/cell-therapy")
  ? {}
  : {
      title: "Hair Cel — โปรแกรมฟื้นฟูรากผมและหนังศีรษะ ดูแลผมร่วง ผมบาง",
      description:
        "โปรแกรม Hair Cel ที่เดอโบคลินิก ฟื้นฟูรากผมและหนังศีรษะอย่างเป็นระบบ ตรวจวิเคราะห์ด้วย FotoFinder ผสาน 4 เทคโนโลยีในโปรแกรมเดียว วางแผนเฉพาะบุคคลโดยแพทย์",
    };

export default function CellTherapyPage() {
  if (isHiddenPage("/cell-therapy")) notFound();

  return (
    <>
      <Navbar />
      <ServicePageLayout
        badge="Hair & Scalp Aesthetic Program"
        title="Hair Cel"
        titleEn="Hair Cel ที่ De Beau Clinic เดอโบคลินิก"
        heroDesc="โปรแกรมฟื้นฟูรากผมและหนังศีรษะอย่างเป็นระบบ ดูแลปัญหาผมร่วง ผมบาง เพื่อเส้นผมที่แลดูหนาแน่นและแข็งแรงขึ้น"
        whatIs="Hair Cel เริ่มต้นด้วยการตรวจวิเคราะห์โครงสร้างเส้นผมและหนังศีรษะเชิงลึก ก่อนผสานเทคโนโลยีดูแลเส้นผมระดับสากล 4 ขั้นตอนในโปรแกรมเดียว วางแผนการดูแลแบบเฉพาะบุคคล (Personalized Hair Care) โดยแพทย์ ปัญหาผมขาดหลุดร่วงและผมบางอาจเกิดได้จากหลายปัจจัย ทั้งสภาพหนังศีรษะ โครงสร้างเส้นผม อายุ ฮอร์โมน พันธุกรรม และปัจจัยด้านสุขภาพอื่น ๆ โปรแกรม Hair Cel ที่เดอโบคลินิก จึงให้ความสำคัญกับการประเมินรากผมและหนังศีรษะอย่างละเอียด เพื่อเลือกใช้เทคโนโลยีที่เหมาะสมกับแต่ละบุคคลอย่างตรงจุด"
        ctaText="จองคิวปรึกษาแพทย์ทาง LINE"
        features={[
          {
            icon: <ScanSearch size={18} />,
            title: "Hair & Scalp Analysis",
            desc: "ตรวจวิเคราะห์เส้นผมและหนังศีรษะด้วยภาพกำลังขยายสูง เพื่อประเมินลักษณะและความหนาแน่นของเส้นผมก่อนเริ่มดูแล",
          },
          {
            icon: <Layers size={18} />,
            title: "Combination Technology",
            desc: "ผสานการทำงานของเลเซอร์, Autologous Micrograft และแสงพลังงานต่ำ (LLLT) ครบจบในโปรแกรมเดียว",
          },
          {
            icon: <UserCheck size={18} />,
            title: "Personalized Hair Care",
            desc: "แพทย์วางแผนและปรับแนวทางการดูแลตามสภาพเส้นผม หนังศีรษะ และความเหมาะสมของแต่ละบุคคล",
          },
          {
            icon: <TrendingUp size={18} />,
            title: "Progress Tracking",
            desc: "บันทึกข้อมูลและภาพวิเคราะห์เส้นผมเพื่อเปรียบเทียบพัฒนาการอย่างต่อเนื่อง",
          },
        ]}
        areasLabel="Technology"
        areasTitle="4 เทคโนโลยีในโปรแกรม Hair Cel ที่ De Beau Clinic"
        areas={[
          {
            title: "FotoFinder Hair Analysis",
            desc: "ระบบวิเคราะห์เส้นผมและหนังศีรษะด้วยภาพกำลังขยายสูง ร่วมกับซอฟต์แวร์ TrichoLab ช่วยประเมินจำนวน ขนาด และลักษณะของเส้นผมอย่างละเอียด เพื่อให้แพทย์ใช้เป็นข้อมูลประกอบการวางแผนและติดตามการเปลี่ยนแปลงในแต่ละช่วงเวลา",
          },
          {
            title: "SP Dynamis Hair Laser",
            desc: "เทคโนโลยีเลเซอร์ดูแลหนังศีรษะและเส้นผมแบบไม่ผ่าตัด ที่นำมาใช้เป็นส่วนหนึ่งของแผนการฟื้นฟู โดยแพทย์จะพิจารณาการตั้งค่าให้เหมาะกับภาวะผมบาง ผมร่วง และสภาพหนังศีรษะของแต่ละบุคคล",
          },
          {
            title: "Regenera Activa Therapy",
            desc: "เทคนิคที่นำเนื้อเยื่อขนาดเล็กจากบริเวณหนังศีรษะที่แพทย์ประเมินว่าเหมาะสมของผู้รับบริการเอง มาผ่านกระบวนการเตรียมเป็น Autologous Micrograft ก่อนนำกลับมาดูแลบริเวณหนังศีรษะที่ต้องการฟื้นฟู",
          },
          {
            title: "Low Level Light Therapy (LLLT)",
            desc: "การบำบัดด้วยแสงพลังงานต่ำบริเวณหนังศีรษะ เพื่อช่วยเสริมการดูแลสุขภาพเส้นผมและหนังศีรษะ โดยใช้ร่วมกับหัตถการอื่นตามแผนการดูแลที่แพทย์กำหนด",
          },
        ]}
        suitableFor={[
          "ผู้ที่มีปัญหาผมร่วง ผมบาง หรือความหนาแน่นของเส้นผมลดลงจากพันธุกรรม ฮอร์โมน และอายุที่เพิ่มขึ้น",
          "ผู้ที่ต้องการฟื้นฟูเส้นผมและหนังศีรษะอย่างเป็นระบบโดยไม่ต้องการผ่าตัด",
          "ผู้ที่ต้องการโปรแกรมดูแลเส้นผมแบบครบวงจรที่มีการตรวจวิเคราะห์และติดตามผลด้วยเครื่องมือมาตรฐาน",
          "ผู้ที่มองหาหัตถการที่ใช้เวลาไม่นาน ไม่ต้องพักฟื้นนาน (ใช้เวลารับบริการโดยประมาณ 2 ชั่วโมง)",
        ]}
        sections={[
          {
            title: "ราคาและระยะเวลารับบริการ",
            content:
              "• ราคาโปรแกรม: 99,000 บาท\n• ระยะเวลารับบริการ: ประมาณ 2 ชั่วโมง (ทั้งนี้ระยะเวลาอาจแตกต่างกันตามการประเมินและขั้นตอนของแต่ละบุคคล)",
          },
          {
            title: "มั่นใจในมาตรฐานที่ De Beau Clinic เดอโบคลินิก",
            content:
              "De Beau Clinic เดอโบคลินิก ศูนย์ดูแลความงามครบวงจร ฟิลเลอร์ ปรับรูปหน้า ยกกระชับ และดูแลปัญหาเส้นผมและหนังศีรษะ เราให้ความสำคัญกับมาตรฐานการรักษาและการประเมินแบบเฉพาะบุคคล\n• ดูแลและวางแผนโดยแพทย์: วิเคราะห์สาเหตุของปัญหาผมร่วง ผมบาง อย่างตรงจุดก่อนเริ่มทำหัตถการ\n• ผสานเทคโนโลยีมาตรฐานสากล: รวม 4 ขั้นตอนการดูแลไว้ในโปรแกรม Hair Cel เพื่อการทำงานร่วมกันอย่างมีประสิทธิภาพ\n• ติดตามผลได้อย่างเป็นรูปธรรม: บันทึกข้อมูลและภาพวิเคราะห์เส้นผมเพื่อเปรียบเทียบพัฒนาการอย่างต่อเนื่อง",
          },
          {
            title: "นัดคิวตรวจวิเคราะห์เส้นผมและปรึกษาแพทย์",
            content:
              "เริ่มต้นดูแลปัญหาผมร่วง ผมบาง ด้วยโปรแกรม Hair Cel (99,000 บาท) ได้ที่ De Beau Clinic เดอโบคลินิก\n• LINE Official: @debeauclinic\n• โทรศัพท์: 097-426-6956 | 097-429-5645",
          },
        ]}
        relatedServices={[
          { label: "Mesotherapy", href: "/mesotherapy" },
          { label: "Personalized Vitamins", href: "/personalized-vitamins" },
          { label: "IV Drip Vitamin", href: "/iv-drip" },
        ]}
        heroImage="/images/service-edit-10.jpg"
        heroImageAlt="Hair Cel โปรแกรมฟื้นฟูรากผมและหนังศีรษะ เดอโบคลินิก"
        heroImageAspect="banner"
        accentColor="#c38789"
      />
      <Footer />
      <FloatingLine />
    </>
  );
}

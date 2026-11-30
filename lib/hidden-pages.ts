// หน้าที่ลูกค้าขอให้ซ่อนไว้ก่อนบนเว็บจริง (production build)
// ตอน `npm run dev` ยังเห็นตามปกติ เพื่อให้ทีมแก้เนื้อหาต่อได้
// จะเปิดหน้าไหนเมื่อไหร่ ให้ลบ path นั้นออกจาก list นี้
const HIDDEN_IN_PRODUCTION = ["/cell-therapy"];

export function isHiddenPage(href: string): boolean {
  if (process.env.NODE_ENV !== "production") return false;
  return HIDDEN_IN_PRODUCTION.some((p) => href === p || href.startsWith(`${p}/`));
}

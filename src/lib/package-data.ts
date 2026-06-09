export type CommercialPackage = {
  name: string;
  price: string;
  meta?: string;
  badge?: string;
  audience?: string;
  features: string[];
};

export type CommercialPackageGroup = {
  key: string;
  title: string;
  eyebrow: string;
  description: string;
  packages: CommercialPackage[];
};

export const otaManagementPackages: CommercialPackage[] = [
  {
    name: "Lite",
    price: "3.5% commission",
    meta: "No per-room key fee",
    badge: "Lean start",
    audience: "Best for small hotels that need the essentials covered",
    features: ["PMS", "Channel Manager", "Rate Insight"],
  },
  {
    name: "Extra",
    price: "฿300 / room key",
    meta: "5% commission fee",
    badge: "Daily revenue",
    audience: "Best when you want Kasto to optimize OTA performance daily",
    features: [
      "PMS",
      "Channel Manager",
      "Rate Insight",
      "Revenue + e-commerce optimization",
      "Daily dynamic yield",
    ],
  },
  {
    name: "Ultra",
    price: "฿400 / room key",
    meta: "6% commission fee",
    badge: "Most managed",
    audience: "Best for properties that need reporting, reviews, and cluster support",
    features: [
      "PMS",
      "Channel Manager",
      "Rate Insight",
      "Revenue + e-commerce optimization",
      "Daily dynamic yield",
      "Competitor analytics + report",
      "Cluster admin support",
      "Review management",
    ],
  },
  {
    name: "Elite",
    price: "฿500 / room key",
    meta: "7% commission fee",
    badge: "Full control",
    audience: "Best for hotels that want hourly strategy adjustment and tight execution",
    features: [
      "PMS",
      "Channel Manager",
      "Rate Insight",
      "Revenue + e-commerce optimization",
      "Daily dynamic yield",
      "Competitor analytics + report",
      "Cluster admin support",
      "Review management",
      "Real-time strategy adjustment",
      "Hourly dynamic yield",
    ],
  },
];

export const socialMediaPackages: CommercialPackage[] = [
  {
    name: "Basic Plan",
    price: "฿7,990 / month",
    badge: "Content base",
    audience: "Best for steady social presence with light ad support",
    features: [
      "Ads: 1 ad / month",
      "Monthly budget planning",
      "Reach campaign + retargeting",
      "Caption writing + hashtags",
      "Performance report once per month",
      "5 graphic posts: static / carousel",
    ],
  },
  {
    name: "Hero Ads Plan",
    price: "฿17,990 / month",
    badge: "Video led",
    audience: "Best for campaigns that need short-form video and active testing",
    features: [
      "2 short videos: 15-60 seconds",
      "Ads: 6 ads / month",
      "Monthly budget planning",
      "4 graphic posts: static + carousel",
      "Storytelling + engagement CTA",
      "Ads for both graphics and videos",
      "A/B testing",
      "Reach campaign + retargeting",
      "Campaign optimization",
      "Caption writing + hashtags",
      "Performance report once per month",
    ],
  },
  {
    name: "Standard Plan",
    price: "฿22,990 / month",
    badge: "Growth social",
    audience: "Best for hotels that need consistent content plus campaign optimization",
    features: [
      "2 short videos: 15-60 seconds",
      "Ads: 4 ads / month",
      "Monthly budget planning",
      "Reach campaign + retargeting",
      "Ad optimization throughout the campaign",
      "Caption writing + hashtags",
      "6 graphic posts: static + carousel",
      "Performance report once per month",
    ],
  },
];

export const hotelAdsPackages: CommercialPackage[] = [
  {
    name: "Starter Ads",
    price: "฿3,900 / month",
    badge: "Boost",
    audience: "Best for basic reach and simple monthly reporting",
    features: [
      "Ads: 2 ads",
      "Basic targeting",
      "Setup + boost",
      "Caption writing + hashtags",
      "Basic report once per month",
      "Draft post ads: 2 ads",
    ],
  },
  {
    name: "Growth Ads",
    price: "฿6,900 / month",
    badge: "Retargeting",
    audience: "Best for hotels ready to add funnel strategy and weekly optimization",
    features: [
      "Ads: 1-2 campaigns",
      "Funnel strategy + optimization",
      "Draft post ads: 2-3 ads",
      "Monthly report + insights",
      "Retargeting + weekly optimization",
      "One review cycle per month",
    ],
  },
  {
    name: "Performance Ads",
    price: "฿9,900 / month",
    badge: "Testing",
    audience: "Best for conversion-focused campaigns with creative testing",
    features: [
      "Ads: 1-2 campaigns",
      "Full funnel strategy + optimization",
      "Draft 2 posts / ads 2 posts",
      "Creative testing",
      "Retargeting + weekly optimization",
      "Monthly report + insights",
      "One review cycle per month",
    ],
  },
];

export const seoPackages: CommercialPackage[] = [
  {
    name: "Audit SEO",
    price: "฿9,900",
    meta: "One-time audit",
    badge: "One-time",
    audience: "Best before redesigns, site fixes, or a new content plan",
    features: [
      "On-page SEO audit",
      "Content SEO audit",
      "UX & conversion audit",
      "Full audit report",
      "Priority list: quick wins + long-term fixes",
      "25+ website improvement recommendations",
      "Technical SEO audit",
    ],
  },
  {
    name: "Growth SEO",
    price: "฿20,000 / month",
    badge: "Monthly",
    audience: "Best for hotels building organic search visibility month by month",
    features: [
      "On-page SEO",
      "Keyword research: 10 keywords / month",
      "Content SEO support",
      "Off-page SEO & backlinks",
      "Keyword ranking summary",
      "Traffic report + graph",
      "Website improvement recommendations",
      "Keyword tracking & monitoring: 10-20 keywords",
      "2 articles / month",
    ],
  },
  {
    name: "Pro SEO",
    price: "฿28,000 / month",
    badge: "Content engine",
    audience: "Best for competitive markets that need deeper keyword coverage",
    features: [
      "Content SEO support",
      "Off-page SEO & backlinks",
      "Keyword ranking summary + traffic report + graph",
      "Monthly consultation meeting",
      "4 articles / month",
      "On-page SEO",
      "Technical fixes + UX suggestions",
      "Keyword tracking & monitoring: 30-40 keywords",
      "Keyword research: 20 keywords / month",
    ],
  },
];

export const semPackages: CommercialPackage[] = [
  {
    name: "SEM Growth",
    price: "฿9,900 / month",
    badge: "Search intent",
    audience: "Best for lead and booking conversion from high-intent searches",
    features: [
      "Keyword research & optimization",
      "Ad copy optimization to improve CTR",
      "Manage 1-2 search campaigns",
      "10-20 keywords",
      "Budget & bid optimization",
      "Negative keyword management",
      "Conversion monitoring: leads / bookings",
      "Monthly performance report + insight",
    ],
  },
];

export const websitePackages: CommercialPackage[] = [
  {
    name: "Semi-Template",
    price: "฿15,000",
    badge: "Fast launch",
    audience: "Best for hotels that need a clean website live quickly",
    features: [
      "Brand color and logo setup",
      "Real hotel photos and information",
      "Social links",
      "Basic SEO: title, meta, structure",
      "Responsive: mobile, tablet, desktop",
      "WordPress CMS for self-editing",
      "Standard hotel template structure",
    ],
  },
  {
    name: "Custom Design",
    price: "฿35,000",
    badge: "Brand site",
    audience: "Best for hotels that need a distinctive direct-booking presence",
    features: [
      "Brand color and logo setup",
      "Real hotel photos and information",
      "Social links",
      "Basic SEO: title, meta, structure",
      "Responsive: mobile, tablet, desktop",
      "WordPress CMS for self-editing",
      "Custom hotel website design",
      "Blog setup",
    ],
  },
];

export const commercialPackageGroups: CommercialPackageGroup[] = [
  {
    key: "ota",
    eyebrow: "REVENUE OPERATIONS",
    title: "OTA Management packages",
    description:
      "Managed OTA, rate, and e-commerce operation plans for hotels that want the Kasto team to run revenue day to day",
    packages: otaManagementPackages,
  },
  {
    key: "social",
    eyebrow: "SOCIAL MEDIA",
    title: "Social Media packages",
    description:
      "Monthly social and ads execution packages for hotels and restaurants, from simple reach campaigns to video-led growth",
    packages: socialMediaPackages,
  },
  {
    key: "hotel-ads",
    eyebrow: "HOTEL ADS",
    title: "Hotel Ads Optimization",
    description:
      "Campaign setup, retargeting, creative testing, optimization, and reporting for hotel-specific ad funnels",
    packages: hotelAdsPackages,
  },
  {
    key: "seo",
    eyebrow: "SEO",
    title: "SEO packages",
    description:
      "Audit and monthly SEO retainers covering technical fixes, content, backlinks, keyword tracking, and reporting",
    packages: seoPackages,
  },
  {
    key: "sem",
    eyebrow: "SEM",
    title: "SEM package",
    description:
      "Search campaign management for lead and booking conversion, including keyword, bid, copy, and conversion optimization",
    packages: semPackages,
  },
  {
    key: "website",
    eyebrow: "WEBSITE",
    title: "Website options",
    description:
      "Hotel website builds with brand setup, real hotel content, responsive layouts, basic SEO, and WordPress CMS",
    packages: websitePackages,
  },
];

const packageGroupThaiText: Record<string, Pick<CommercialPackageGroup, "eyebrow" | "title" | "description">> = {
  ota: {
    eyebrow: "REVENUE OPERATIONS",
    title: "แพ็กเกจบริหาร OTA",
    description:
      "บริการดูแล OTA, ราคา และ e-commerce รายวันสำหรับโรงแรมที่ต้องการให้ทีม Kasto ช่วยรันงานรายได้",
  },
  social: {
    eyebrow: "SOCIAL MEDIA",
    title: "แพ็กเกจ Social Media",
    description:
      "แพ็กเกจคอนเทนต์และโฆษณารายเดือนสำหรับโรงแรมและร้านอาหาร ตั้งแต่ Reach campaign ไปจนถึงวิดีโอและการเติบโต",
  },
  "hotel-ads": {
    eyebrow: "HOTEL ADS",
    title: "แพ็กเกจโฆษณาโรงแรม",
    description:
      "ตั้งค่าแคมเปญ รีมาร์เก็ตติ้ง ทดสอบครีเอทีฟ ปรับผลลัพธ์ และรายงานผลสำหรับ funnel การจองของโรงแรม",
  },
  seo: {
    eyebrow: "SEO",
    title: "แพ็กเกจ SEO",
    description:
      "ตรวจสุขภาพ SEO และบริการรายเดือน ครอบคลุมงานเทคนิค คอนเทนต์ backlink การติดตาม keyword และรายงานผล",
  },
  sem: {
    eyebrow: "SEM",
    title: "แพ็กเกจ SEM",
    description:
      "บริหารแคมเปญค้นหาสำหรับ lead และยอดจอง รวม keyword, bid, copy และการปรับ conversion",
  },
  website: {
    eyebrow: "WEBSITE",
    title: "ตัวเลือกเว็บไซต์",
    description:
      "ทำเว็บไซต์โรงแรมพร้อมตั้งค่าแบรนด์ ใส่ข้อมูลโรงแรมจริง รองรับมือถือ วาง SEO พื้นฐาน และใช้ WordPress CMS",
  },
};

const packageThaiText: Record<string, Partial<CommercialPackage>> = {
  Lite: {
    price: "ค่าคอมมิชชัน 3.5%",
    meta: "ไม่มีค่าห้องต่อ key",
    badge: "เริ่มแบบเบา",
    audience: "เหมาะกับโรงแรมขนาดเล็กที่ต้องการให้ดูแลส่วนสำคัญก่อน",
    features: ["PMS", "Channel Manager", "Rate Insight"],
  },
  Extra: {
    price: "฿300 / room key",
    meta: "ค่าคอมมิชชัน 5%",
    badge: "ดูแลรายวัน",
    audience: "เหมาะกับโรงแรมที่ต้องการให้ Kasto ช่วยปรับ OTA ทุกวัน",
    features: [
      "PMS",
      "Channel Manager",
      "Rate Insight",
      "ปรับรายได้และ e-commerce",
      "ปรับราคาแบบ dynamic รายวัน",
    ],
  },
  Ultra: {
    price: "฿400 / room key",
    meta: "ค่าคอมมิชชัน 6%",
    badge: "แพ็กเกจนิยม",
    audience: "เหมาะกับโรงแรมที่ต้องการรายงาน ดูแลรีวิว และทีมช่วยบริหารหลายโรงแรม",
    features: [
      "PMS",
      "Channel Manager",
      "Rate Insight",
      "ปรับรายได้และ e-commerce",
      "ปรับราคาแบบ dynamic รายวัน",
      "วิเคราะห์คู่แข่ง + รายงาน",
      "ทีมช่วยดูแลหลายโรงแรม",
      "ดูแลรีวิว",
    ],
  },
  Elite: {
    price: "฿500 / room key",
    meta: "ค่าคอมมิชชัน 7%",
    badge: "ดูแลเต็มระบบ",
    audience: "เหมาะกับโรงแรมที่ต้องการปรับกลยุทธ์ระดับชั่วโมงและลงมือทำละเอียดกว่าแพ็กเกจมาตรฐาน",
    features: [
      "PMS",
      "Channel Manager",
      "Rate Insight",
      "ปรับรายได้และ e-commerce",
      "ปรับราคาแบบ dynamic รายวัน",
      "วิเคราะห์คู่แข่ง + รายงาน",
      "ทีมช่วยดูแลหลายโรงแรม",
      "ดูแลรีวิว",
      "ปรับกลยุทธ์ตามสถานการณ์",
      "ปรับราคาแบบ dynamic รายชั่วโมง",
    ],
  },
  "Basic Plan": {
    name: "Basic Social",
    badge: "ฐานคอนเทนต์",
    audience: "เหมาะกับโรงแรมที่ต้องการ Social presence ต่อเนื่องและโฆษณาเบื้องต้น",
    features: [
      "โฆษณา 1 ชิ้น / เดือน",
      "วางแผนงบรายเดือน",
      "แคมเปญ reach + รีมาร์เก็ตติ้ง",
      "เขียน caption + hashtag",
      "รายงานผลเดือนละครั้ง",
      "โพสต์ภาพนิ่ง/คารูเซล 5 ชิ้น",
    ],
  },
  "Hero Ads Plan": {
    name: "Hero Video Ads",
    badge: "วิดีโอนำ",
    audience: "เหมาะกับแคมเปญที่ต้องใช้วิดีโอสั้นและการทดสอบโฆษณาจริงจัง",
    features: [
      "วิดีโอสั้น 2 ชิ้น ความยาว 15-60 วินาที",
      "โฆษณา 6 ชิ้น / เดือน",
      "วางแผนงบรายเดือน",
      "โพสต์ภาพนิ่ง/คารูเซล 4 ชิ้น",
      "วาง storytelling และ CTA",
      "ยิงโฆษณาทั้งภาพและวิดีโอ",
      "A/B testing",
      "แคมเปญ reach + รีมาร์เก็ตติ้ง",
      "ปรับแคมเปญระหว่างเดือน",
      "เขียน caption + hashtag",
      "รายงานผลเดือนละครั้ง",
    ],
  },
  "Standard Plan": {
    name: "Standard Social",
    badge: "Social growth",
    audience: "เหมาะกับโรงแรมที่ต้องการคอนเทนต์ต่อเนื่องพร้อมปรับแคมเปญ",
    features: [
      "วิดีโอสั้น 2 ชิ้น ความยาว 15-60 วินาที",
      "โฆษณา 4 ชิ้น / เดือน",
      "วางแผนงบรายเดือน",
      "แคมเปญ reach + รีมาร์เก็ตติ้ง",
      "ปรับโฆษณาระหว่างแคมเปญ",
      "เขียน caption + hashtag",
      "โพสต์ภาพนิ่ง/คารูเซล 6 ชิ้น",
      "รายงานผลเดือนละครั้ง",
    ],
  },
  "Starter Ads": {
    name: "Starter Ads",
    badge: "Boost",
    audience: "เหมาะกับ Reach เบื้องต้นและรายงานผลรายเดือนแบบกระชับ",
    features: [
      "โฆษณา 2 ชิ้น",
      "ตั้งกลุ่มเป้าหมายพื้นฐาน",
      "ตั้งค่าและ boost post",
      "เขียน caption + hashtag",
      "รายงานผลพื้นฐานเดือนละครั้ง",
      "ร่างโพสต์สำหรับยิงโฆษณา 2 ชิ้น",
    ],
  },
  "Growth Ads": {
    name: "Growth Ads",
    badge: "Retargeting",
    audience: "เหมาะกับโรงแรมที่พร้อมวาง funnel และปรับผลรายสัปดาห์",
    features: [
      "แคมเปญโฆษณา 1-2 แคมเปญ",
      "วาง funnel และปรับผลลัพธ์",
      "ร่างโพสต์สำหรับยิงโฆษณา 2-3 ชิ้น",
      "รายงานรายเดือนพร้อม insight",
      "รีมาร์เก็ตติ้ง + ปรับผลรายสัปดาห์",
      "แก้งานได้ 1 รอบ / เดือน",
    ],
  },
  "Performance Ads": {
    name: "Performance Ads",
    badge: "Testing",
    audience: "เหมาะกับแคมเปญที่เน้นยอดจองและการทดสอบครีเอทีฟ",
    features: [
      "แคมเปญโฆษณา 1-2 แคมเปญ",
      "วาง full funnel และปรับผลลัพธ์",
      "ร่างโพสต์ 2 ชิ้น / ยิงโฆษณา 2 ชิ้น",
      "ทดสอบครีเอทีฟ",
      "รีมาร์เก็ตติ้ง + ปรับผลรายสัปดาห์",
      "รายงานรายเดือนพร้อม insight",
      "แก้งานได้ 1 รอบ / เดือน",
    ],
  },
  "Audit SEO": {
    name: "ตรวจสุขภาพ SEO",
    meta: "ตรวจสุขภาพครั้งเดียว",
    badge: "ครั้งเดียว",
    audience: "เหมาะก่อนปรับเว็บไซต์ วางแผนคอนเทนต์ หรือแก้ SEO เชิงเทคนิค",
    features: [
      "ตรวจ On-page SEO",
      "ตรวจ Content SEO",
      "ตรวจ UX และ conversion",
      "รายงาน SEO ฉบับเต็ม",
      "ลำดับงานที่ควรแก้ก่อน ทั้ง quick wins และงานระยะยาว",
      "ข้อแนะนำปรับเว็บไซต์ 25+ รายการ",
      "ตรวจ Technical SEO",
    ],
  },
  "Growth SEO": {
    name: "Growth SEO",
    badge: "รายเดือน",
    audience: "เหมาะกับโรงแรมที่ต้องการเพิ่มการค้นเจอจาก Google อย่างต่อเนื่อง",
    features: [
      "On-page SEO",
      "หา keyword 10 คำ / เดือน",
      "สนับสนุน Content SEO",
      "Off-page SEO และ backlink",
      "สรุปอันดับ keyword",
      "รายงาน traffic พร้อมกราฟ",
      "ข้อแนะนำปรับเว็บไซต์",
      "ติดตาม keyword 10-20 คำ",
      "บทความ 2 ชิ้น / เดือน",
    ],
  },
  "Pro SEO": {
    name: "Pro SEO",
    badge: "Content engine",
    audience: "เหมาะกับตลาดแข่งขันสูงที่ต้องการครอบคลุม keyword สำคัญให้ลึกขึ้น",
    features: [
      "สนับสนุน Content SEO",
      "Off-page SEO และ backlink",
      "สรุปอันดับ keyword + รายงาน traffic พร้อมกราฟ",
      "ประชุมปรึกษารายเดือน",
      "บทความ 4 ชิ้น / เดือน",
      "On-page SEO",
      "แก้ technical issue + แนะนำ UX",
      "ติดตาม keyword 30-40 คำ",
      "หา keyword 20 คำ / เดือน",
    ],
  },
  "SEM Growth": {
    name: "SEM Growth",
    badge: "Search intent",
    audience: "เหมาะกับ lead และยอดจองจากคนที่กำลังค้นหาโรงแรมจริง",
    features: [
      "หา keyword และปรับแคมเปญ",
      "ปรับ ad copy เพื่อเพิ่ม CTR",
      "ดูแล Search campaign 1-2 แคมเปญ",
      "10-20 keyword",
      "ปรับงบและ bid",
      "จัดการ negative keyword",
      "ติดตาม conversion ทั้ง lead และ booking",
      "รายงานผลรายเดือนพร้อม insight",
    ],
  },
  "Semi-Template": {
    name: "เว็บไซต์กึ่งเทมเพลต",
    badge: "เปิดไว",
    audience: "เหมาะกับโรงแรมที่ต้องการเว็บไซต์ดี ๆ และขึ้นงานเร็ว",
    features: [
      "ตั้งค่าสีแบรนด์และโลโก้",
      "ใส่รูปและข้อมูลโรงแรมจริง",
      "เชื่อม social link",
      "วาง SEO พื้นฐาน: title, meta, structure",
      "รองรับมือถือ แท็บเล็ต และ desktop",
      "WordPress CMS สำหรับแก้ไขเอง",
      "โครงสร้างเทมเพลตโรงแรมมาตรฐาน",
    ],
  },
  "Custom Design": {
    name: "ออกแบบเว็บไซต์เฉพาะ",
    badge: "Brand site",
    audience: "เหมาะกับโรงแรมที่ต้องการเว็บไซต์ direct-booking ที่มีเอกลักษณ์",
    features: [
      "ตั้งค่าสีแบรนด์และโลโก้",
      "ใส่รูปและข้อมูลโรงแรมจริง",
      "เชื่อม social link",
      "วาง SEO พื้นฐาน: title, meta, structure",
      "รองรับมือถือ แท็บเล็ต และ desktop",
      "WordPress CMS สำหรับแก้ไขเอง",
      "ออกแบบเว็บไซต์โรงแรมเฉพาะแบรนด์",
      "ตั้งค่า blog",
    ],
  },
};

export function getCommercialPackageGroups(locale: string) {
  if (locale !== "th") return commercialPackageGroups;

  return commercialPackageGroups.map((group) => ({
    ...group,
    ...packageGroupThaiText[group.key],
    packages: group.packages.map((pkg) => ({
      ...pkg,
      ...packageThaiText[pkg.name],
    })),
  }));
}

export function getLocalizedPackages<T extends CommercialPackage[]>(
  packages: T,
  locale: string,
): T {
  if (locale !== "th") return packages;
  return packages.map((pkg) => ({
    ...pkg,
    ...packageThaiText[pkg.name],
  })) as T;
}

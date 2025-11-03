import type { Content } from '../types';
// FIX: Removed unused icon imports that were not exported from the Icons component.
import { CameraIcon, RocketLaunchIcon, CodeBracketIcon } from '../components/Icons';

export const content: { ar: Content; en: Content } = {
  ar: {
    header: {
      logo: "StudioX",
      navLinks: [
        { text: "الرئيسية", href: "#home" },
        { text: "خدماتنا", href: "#services" },
        { text: "دوراتنا", href: "#courses" },
        { text: "أعمالنا", href: "#portfolio" },
        { text: "تواصل معنا", href: "#contact" },
      ],
      cta: "ابدأ تجربتك",
      languageToggle: { ar: "AR", en: "EN" },
    },
    hero: {
      headline: "ابنِ استوديو قوي في حلب — بخطوات بسيطة وتكاليف معقولة",
      subheadline: "نحن نجمع بين الإنتاج الإعلامي الاحترافي والتدريب العملي لتمكين الشركات والأفراد في حلب لتحقيق النمو الرقمي.",
      ctaPrimary: "استكشف خدماتنا",
      ctaSecondary: "سجل الآن",
    },
    valueProps: {
      title: "لماذا ستوديو إكس؟",
      props: [
        { icon: CameraIcon, title: "إنتاج إعلامي إبداعي", description: "صور وفيديوهات احترافية تروي قصة علامتك التجارية وتجذب عملائك." },
        { icon: RocketLaunchIcon, title: "نمو على السوشيال ميديا", description: "إدارة متكاملة لحساباتك وحملات إعلانية تصلك بجمهورك المستهدف." },
        { icon: CodeBracketIcon, title: "تدريب عملي ومكثف", description: "دورات متخصصة في الذكاء الاصطناعي، التصوير، والتطوير لتبني مهارات المستقبل." },
      ]
    },
    services: {
      title: "خدماتنا المصممة لنجاحك",
      services: [
        { image: "https://picsum.photos/seed/photography/600/400", title: "تصوير احترافي", description: "جلسات تصوير للمنتجات، الأطعمة، والإعلانات بأعلى جودة.", linkText: "اعرف المزيد" },
        { image: "https://picsum.photos/seed/social/600/400", title: "إدارة السوشيال ميديا", description: "نخطط، ننشئ، وندير محتوى جذابًا ينمي حضورك الرقمي.", linkText: "اعرف المزيد" },
        { image: "https://picsum.photos/seed/ads/600/400", title: "حملات إعلانية", description: "حملات مدفوعة على فيسبوك وإنستغرام تحقق نتائج حقيقية.", linkText: "اعرف المزيد" },
        { image: "https://picsum.photos/seed/web/600/400", title: "تصميم مواقع (WebX)", description: "مواقع إلكترونية عصرية وسريعة تعكس قوة علامتك التجارية.", linkText: "اعرف المزيد" },
      ]
    },
    featuredCourses: {
      title: "أحدث الدورات التدريبية",
      courses: [
        { image: "https://picsum.photos/seed/ai_course/600/400", title: "أساسيات الذكاء الاصطناعي", pitch: "اكتشف قوة الذكاء الاصطناعي وتعلم كيفية استخدامه في عملك.", cta: "سجل الآن" },
        { image: "https://picsum.photos/seed/web_course/600/400", title: "تطوير الويب للمبتدئين", pitch: "تعلم بناء مواقع ويب متكاملة من الصفر.", cta: "سجل الآن" },
        { image: "https://picsum.photos/seed/photo_course/600/400", title: "التصوير الفوتوغرافي وتحرير الصور", pitch: "أتقن فن التصوير وعدّل صورك كالمحترفين.", cta: "سجل الآن" },
      ]
    },
    portfolio: {
      title: "من أعمالنا",
      items: [
        { image: "https://picsum.photos/seed/product1/500/500", category: "تصوير منتجات", title: "مجوهرات فاخرة" },
        { image: "https://picsum.photos/seed/ad1/500/500", category: "إعلان", title: "حملة مشروبات غازية" },
        { image: "https://picsum.photos/seed/social1/500/500", category: "سوشيال ميديا", title: "إدارة صفحة مطعم" },
      ]
    },
    testimonials: {
      title: "ماذا يقول عملاؤنا",
      testimonials: [
        { quote: "الاحترافية والجودة التي يقدمها StudioX لا مثيل لها في حلب. لقد نقلوا منتجاتنا إلى مستوى آخر.", author: "أحمد قاسم", company: "مجوهرات الأناقة", logo: "https://picsum.photos/seed/logo1/100/40" },
        { quote: "دوراتهم عملية ومباشرة. تعلمت مهارات حقيقية ساعدتني في الحصول على وظيفة جديدة.", author: "سارة محمد", company: "طالبة في دورة تطوير الويب", logo: "https://picsum.photos/seed/logo2/100/40" },
        { quote: "فريق مبدع ومتعاون. نمت مبيعاتنا بشكل ملحوظ بعد إدارتهم لحملاتنا الإعلانية.", author: "عمر خالد", company: "صاحب مطعم", logo: "https://picsum.photos/seed/logo3/100/40" },
      ]
    },
    pricingTeaser: {
      title: "باقات وأسعار تنافسية",
      description: "نقدم باقات مرنة مصممة لتناسب احتياجات الشركات الصغيرة والكبيرة. استثمر في نموك اليوم.",
      cta: "اكتشف باقاتنا",
    },
    footer: {
      microcopy: "أكاديمية ستوديو إكس — إبداع. ذكاء. تأثير.",
      contact: {
        title: "تواصل معنا",
        address: "حلب، سوريا",
        phone: "+963 999 999 999",
        email: "info@studiox.sy",
      },
      sitemap: {
        title: "روابط سريعة",
        links: [
          { text: "عن الأكاديمية", href: "#about" },
          { text: "الخدمات", href: "#services" },
          { text: "الدورات", href: "#courses" },
          { text: "الأسعار", href: "#pricing" },
        ]
      },
      newsletter: {
        title: "اشترك في نشرتنا البريدية",
        placeholder: "ادخل بريدك الإلكتروني",
        cta: "اشتراك",
      },
      socials: {
        title: "تابعنا",
      },
      copy: "© 2024 StudioX Academy. جميع الحقوق محفوظة.",
    },
    whatsapp: {
      tooltip: "تواصل معنا عبر واتساب"
    }
  },
  en: {
    header: {
      logo: "StudioX",
      navLinks: [
        { text: "Home", href: "#home" },
        { text: "Services", href: "#services" },
        { text: "Courses", href: "#courses" },
        { text: "Portfolio", href: "#portfolio" },
        { text: "Contact", href: "#contact" },
      ],
      cta: "Start Your Experience",
      languageToggle: { ar: "AR", en: "EN" },
    },
    hero: {
      headline: "Build a powerful studio. Start small. Scale fast.",
      subheadline: "We combine professional media production with practical training to empower businesses and individuals in Aleppo for digital growth.",
      ctaPrimary: "Explore Services",
      ctaSecondary: "Enroll Now",
    },
    valueProps: {
      title: "Why StudioX?",
      props: [
        { icon: CameraIcon, title: "Creative Media Production", description: "Professional photos and videos that tell your brand's story and attract customers." },
        { icon: RocketLaunchIcon, title: "Social Media Growth", description: "Integrated management of your accounts and ad campaigns to reach your target audience." },
        { icon: CodeBracketIcon, title: "Practical, Intensive Training", description: "Specialized courses in AI, photography, and development to build the skills of the future." },
      ]
    },
    services: {
      title: "Our Services, Designed for Your Success",
      services: [
        { image: "https://picsum.photos/seed/photography/600/400", title: "Professional Photography", description: "High-quality photoshoots for products, food, and advertisements.", linkText: "Learn More" },
        { image: "https://picsum.photos/seed/social/600/400", title: "Social Media Management", description: "We plan, create, and manage engaging content that grows your digital presence.", linkText: "Learn More" },
        { image: "https://picsum.photos/seed/ads/600/400", title: "Ad Campaigns", description: "Paid campaigns on Facebook and Instagram that deliver real results.", linkText: "Learn More" },
        { image: "https://picsum.photos/seed/web/600/400", title: "Web Design (WebX)", description: "Modern, fast websites that reflect the strength of your brand.", linkText: "Learn More" },
      ]
    },
    featuredCourses: {
      title: "Latest Training Courses",
      courses: [
        { image: "https://picsum.photos/seed/ai_course/600/400", title: "AI Fundamentals", pitch: "Discover the power of AI and learn how to use it in your business.", cta: "Enroll Now" },
        { image: "https://picsum.photos/seed/web_course/600/400", title: "Web Development for Beginners", pitch: "Learn to build complete websites from scratch.", cta: "Enroll Now" },
        { image: "https://picsum.photos/seed/photo_course/600/400", title: "Photography & Photo Editing", pitch: "Master the art of photography and edit your photos like a pro.", cta: "Enroll Now" },
      ]
    },
    portfolio: {
      title: "Our Work",
      items: [
        { image: "https://picsum.photos/seed/product1/500/500", category: "Product Shoot", title: "Luxury Jewelry" },
        { image: "https://picsum.photos/seed/ad1/500/500", category: "Advertisement", title: "Soda Drink Campaign" },
        { image: "https://picsum.photos/seed/social1/500/500", category: "Social Media", title: "Restaurant Page Management" },
      ]
    },
    testimonials: {
      title: "What Our Clients Say",
      testimonials: [
        { quote: "The professionalism and quality StudioX offers is unmatched in Aleppo. They took our products to another level.", author: "Ahmad Kassim", company: "Elegance Jewelry", logo: "https://picsum.photos/seed/logo1/100/40" },
        { quote: "Their courses are practical and to the point. I learned real skills that helped me get a new job.", author: "Sarah Mohamad", company: "Web Dev Course Student", logo: "https://picsum.photos/seed/logo2/100/40" },
        { quote: "A creative and cooperative team. Our sales grew significantly after they managed our ad campaigns.", author: "Omar Khaled", company: "Restaurant Owner", logo: "https://picsum.photos/seed/logo3/100/40" },
      ]
    },
    pricingTeaser: {
      title: "Competitive Packages & Pricing",
      description: "We offer flexible packages designed to fit the needs of small and large businesses. Invest in your growth today.",
      cta: "Discover Our Packages",
    },
    footer: {
      microcopy: "StudioX Academy — Creative. Smart. Impactful.",
      contact: {
        title: "Contact Us",
        address: "Aleppo, Syria",
        phone: "+963 999 999 999",
        email: "info@studiox.sy",
      },
      sitemap: {
        title: "Quick Links",
        links: [
          { text: "About", href: "#about" },
          { text: "Services", href: "#services" },
          { text: "Courses", href: "#courses" },
          { text: "Pricing", href: "#pricing" },
        ]
      },
      newsletter: {
        title: "Subscribe to our Newsletter",
        placeholder: "Enter your email",
        cta: "Subscribe",
      },
      socials: {
        title: "Follow Us",
      },
      copy: "© 2024 StudioX Academy. All rights reserved.",
    },
    whatsapp: {
      tooltip: "Contact us on WhatsApp"
    }
  }
};
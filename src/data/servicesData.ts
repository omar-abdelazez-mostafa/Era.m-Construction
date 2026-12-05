import type { Language } from './siteConfig';

export interface ServiceItem {
  id: string;
  code: string;
  slug: string;
  title: Record<Language, string>;
  shortSummary: Record<Language, string>;
  description: Record<Language, string>;
  deliverables: Record<Language, string[]>;
  clientBenefit: Record<Language, string>;
}

export const servicesData: ServiceItem[] = [
  {
    id: 'architectural-structural-design',
    code: '01',
    slug: 'design',
    title: {
      ar: 'التصميم المعماري والإنشائي',
      en: 'Architectural and Structural Design',
    },
    shortSummary: {
      ar: 'مخططات معمارية 2D و3D، واجهات واقعية، وتصميم إنشائي آمن واقتصادي مطابق للكود المصري.',
      en: '2D & 3D architectural plans, realistic facade designs, and safe, economical structural systems compliant with the Egyptian code.',
    },
    description: {
      ar: 'تطوير حلول تصميم متكاملة توازن بين كفاءة استغلال المساحات، المظهر المعماري المعاصر، والسلامة الإنشائية الاقتصادية مع الالتزام الكامل باشتراطات الكود المصري.',
      en: 'Integrated design development that balances spatial efficiency, contemporary architectural character, and cost-effective structural safety in full compliance with Egyptian engineering codes.',
    },
    deliverables: {
      ar: [
        'مساقط ومخططات معمارية ثنائية وثلاثية الأبعاد (2D & 3D)',
        'تصميم واجهات خارجية واقعية ومدروسة التنفيذ',
        'تصميم إنشائي آمن واقتصادي للقطاعات والأساسات',
        'الالتزام الكامل باشتراطات الكود المصري للهندسة الإنشائية',
        'تخطيط مسارات السباكة والتأسيسات الصحية',
      ],
      en: [
        '2D and 3D architectural floor plans and spatial layouts',
        'Realistic, buildable exterior facade designs',
        'Safe and economical structural design of slabs, columns, and foundations',
        'Full compliance with Egyptian structural engineering codes',
        'Plumbing and utility installation layouts',
      ],
    },
    clientBenefit: {
      ar: 'رؤية واضحة للمبنى قبل التنفيذ، وتقليل الهدر في كميات الخرسانة والحديد مع ضمان الأمان الإنشائي.',
      en: 'Clear spatial visualization before construction begins, alongside optimized concrete and steel quantities without compromising structural safety.',
    },
  },
  {
    id: 'shop-drawings-bim',
    code: '02',
    slug: 'bim',
    title: {
      ar: 'الرسومات التنفيذية ونمذجة معلومات البناء (BIM)',
      en: 'Shop Drawings and BIM',
    },
    shortSummary: {
      ar: 'لوحات تنفيذية دقيقة، تفاصيل تسليح، حصر كميات، وتنسيق BIM لاكتشاف التعارضات قبل التنفيذ.',
      en: 'Detailed execution drawings, rebar detailing, quantity takeoffs, and BIM coordination with clash detection before site work.',
    },
    description: {
      ar: 'تحويل التصميمات الهندسية إلى وثائق تنفيذية جاهزة للموقع باستخدام تقنيات BIM، لرفع دقة التنفيذ ومنع الأخطاء والتعارضات بين التخصصات.',
      en: 'Translating design concepts into site-ready execution packages using BIM workflows to raise construction accuracy and resolve multidisciplinary clashes prior to execution.',
    },
    deliverables: {
      ar: [
        'الرسومات التنفيذية التفصيلية لجميع العناصر الإنشائية والمعمارية',
        'تفاصيل تسليح دقيقة وجداول تقطيع الحديد (BBS)',
        'حصر الكميات الهندسية للمشروع بدقة عالية',
        'النمذجة والتنسيق الهندسي عبر تقنيات BIM',
        'كشف التعارضات (Clash Detection) ومعالجتها قبل التنفيذ',
      ],
      en: [
        'Detailed structural and architectural execution shop drawings',
        'Reinforcement detailing and bar bending schedules',
        'Accurate engineering quantity takeoffs (BOQ support)',
        '3D BIM modeling and multidisciplinary coordination',
        'Clash detection and pre-construction resolution',
      ],
    },
    clientBenefit: {
      ar: 'رفع دقة التنفيذ بالموقع، تفادي إعادة الأعمال المكلفة، وتقليل الفاقد في مواد البناء والوقت.',
      en: 'Higher site execution precision, elimination of costly rework, and measurable reduction in material waste and schedule delays.',
    },
  },
  {
    id: 'permits-reconciliation',
    code: '03',
    slug: 'permits',
    title: {
      ar: 'تراخيص البناء والتصالح في المخالفات',
      en: 'Building Permits and Violation Reconciliation',
    },
    shortSummary: {
      ar: 'معاينة الموقع، مراجعة الاشتراطات البنائية، إعداد الملفات واللوحات الهندسية لإجراءات الترخيص والتصالح.',
      en: 'Site assessment, regulatory review, and preparation of required technical drawings and engineering documentation for permits and reconciliation.',
    },
    description: {
      ar: 'إدارة الجوانب الفنية والهندسية الخاصة بإصدار تراخيص البناء وتقنين الأوضاع والتصالح في مخالفات البناء وفق اللوائح المعتمدة.',
      en: 'Technical preparation and engineering coordination for building permit applications and legal reconciliation of existing building violations under applicable regulations.',
    },
    deliverables: {
      ar: [
        'معاينة فنية دقيقة للموقع والمبنى القائم',
        'مراجعة الاشتراطات البنائية والتنظيمية السارية',
        'إعداد الملفات والتقارير الهندسية المعتمدة',
        'إعداد اللوحات الفنية والمعمارية والإنشائية المطلوبة',
        'استيفاء المتطلبات الهندسية لإجراءات الترخيص أو التصالح',
      ],
      en: [
        'On-site technical inspection and dimensional survey',
        'Review of applicable building regulations and zoning criteria',
        'Preparation of certified engineering reports and dossiers',
        'Preparation of required architectural and structural drawings',
        'Technical support for building permit and violation reconciliation procedures',
      ],
    },
    clientBenefit: {
      ar: 'ملف هندسي متكامل ومستوفٍ للاشتراطات الفنية يسرّع الإجراءات ويجنبك الملاحظات أو التأخير.',
      en: 'Complete, technically compliant engineering documentation that streamlines regulatory review and avoids preventable rejections.',
    },
  },
  {
    id: 'engineering-supervision',
    code: '04',
    slug: 'supervision',
    title: {
      ar: 'الإشراف الهندسي على التنفيذ',
      en: 'Engineering Supervision',
    },
    shortSummary: {
      ar: 'متابعة ميدانية من الحفر والأساسات والخرسانات حتى التشطيبات لضبط الجودة والمطابقة للمواصفات.',
      en: 'Site supervision from excavation and foundations through reinforced concrete and finishing works, ensuring quality control and spec compliance.',
    },
    description: {
      ar: 'إشراف ميداني مبني على خبرة عملية في إدارة وتنفيذ المواقع الكبرى، لضمان تنفيذ كل مرحلة وفق الرسومات المعتمدة وأصول الصناعة الهندسية.',
      en: 'Field supervision backed by hands-on site management experience across major projects, ensuring every construction phase meets approved drawings and engineering standards.',
    },
    deliverables: {
      ar: [
        'استلام ومتابعة أعمال الحفر والإحلال والأساسات',
        'مراجعة الشدات الخشبية والتسليح والصب للهيكل الخرساني',
        'متابعة مراحل التنفيذ الإنشائي والمعماري بالموقع',
        'استلام ومراجعة جودة أعمال التشطيبات والتأسيسات',
        'ضبط الجودة والمطابقة الكاملة للمواصفات واللوحات المعتمدة',
      ],
      en: [
        'Inspection and supervision of excavation and foundation works',
        'Formwork, reinforcement, and concrete pouring verification for the RC structure',
        'Continuous monitoring of structural and architectural execution',
        'Quality verification for finishing and MEP installation works',
        'Strict quality control and compliance with approved specifications',
      ],
    },
    clientBenefit: {
      ar: 'ضمان تنفيذ المشروع بنفس جودة التصميم دون أخطاء مقاولين أو هدر في الخامات.',
      en: 'Confidence that site execution matches design intent accurately, safeguarding structural integrity and investment value.',
    },
  },
  {
    id: 'renovation-strengthening',
    code: '05',
    slug: 'renovation',
    title: {
      ar: 'ترميم المباني السكنية والتدعيم الإنشائي',
      en: 'Residential Renovation and Structural Strengthening',
    },
    shortSummary: {
      ar: 'فحص المباني القائمة وتقييم حالتها الإنشائية وتقديم حلول التأهيل والترميم والتدعيم الآمن.',
      en: 'Inspection and structural evaluation of existing buildings with tailored rehabilitation, restoration, and structural strengthening solutions.',
    },
    description: {
      ar: 'تشخيص علمي للحالة الإنشائية للمباني القائمة وتحديد أسباب الشروخ أو التدهور، مع تصميم وتنفيذ حلول ترميم وتدعيم تعيد للمنشأ كفاءته وأمانه.',
      en: 'Systematic structural assessment of existing residential buildings to diagnose distress or deterioration and deliver engineered restoration and strengthening solutions.',
    },
    deliverables: {
      ar: [
        'فحص ومعاينة المبنى القائم ورصد الملاحظات الإنشائية',
        'تقييم الحالة الإنشائية للعناصر الحاملة والأساسات',
        'إعداد حلول هندسية لإعادة التأهيل وتعديل الاستخدام',
        'أعمال الترميم ومعالجة الشروخ وتآكل الخرسانة أو الحديد',
        'تصميم وتنفيذ أنظمة التدعيم الإنشائي للعناصر الضعيفة',
      ],
      en: [
        'Comprehensive condition inspection of the existing building',
        'Structural evaluation of load-bearing elements and foundations',
        'Engineered rehabilitation and adaptive modification plans',
        'Concrete restoration and crack/corrosion remediation works',
        'Design and execution of structural strengthening systems',
      ],
    },
    clientBenefit: {
      ar: 'معالجة جذرية وآمنة لمشكلات المباني القائمة وإطالة عمرها التشغيلي بتكلفة مدروسة.',
      en: 'Root-cause, code-compliant remediation that restores structural reliability and extends building service life economically.',
    },
  },
];

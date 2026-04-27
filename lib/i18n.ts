export type Locale = "zh-CN" | "en-US" | "ug-CN";

export const defaultLocale: Locale = "zh-CN";

export const languages: { code: Locale; label: string }[] = [
  { code: "zh-CN", label: "中文大陆" },
  { code: "en-US", label: "English" },
  { code: "ug-CN", label: "ئۇيغۇرچە" },
];

export const messages = {
  "zh-CN": {
    language: {
      current: "中文大陆",
    },

    common: {
      more: "更多",
      learnMore: "了解更多",
      comingSoon: "敬请期待",
      details: "课程详情",
    },

    nav: {
      agent: "控制平台",
      product: "产品中心",
      courses: "线上课程",
      community: "学习社区",
      forum: "论坛交流",
      showcase: "作品展示",
      activities: "活动竞赛",
      downloads: "软件下载",
      about: "关于我们",
      login: "登录",
      register: "注册",
    },

    hero: {
      title: "智能小车教育与开发平台",
      subtitle: "AI编程实验｜小车控制｜课程商城｜项目实战",
      enter: "进入控制平台",
      demo: "Demo",
      demoText: "当前为平台演示版本，部分功能仍在开发与完善中。",
    },

    product: {
      label: "产品介绍",
      title: "智能移动小车",
      features: {
        lidar: {
          title: "激光感知",
          desc: "精准建图与避障",
        },
        vision: {
          title: "视觉识别",
          desc: "目标识别与跟踪",
        },
        modular: {
          title: "模块化设计",
          desc: "灵活扩展与二次开发",
        },
        coding: {
          title: "教学开发友好",
          desc: "提供丰富教程与示例",
        },
      },
    },

    course: {
      title: "课程体系",
      filters: {
        all: "全部课程",
        ai: "AI基础",
        hardware: "硬件搭建",
        vision: "视觉感知",
        project: "项目实践",
      },
      targetLabel: "适用对象：",
      featureLabel: "课程特色",
      empty: "当前分类暂无课程",
      artificialIntelligence: "人工智能",
      artificialIntelligenceEn: "Artificial Intelligence",
    },

    scenario: {
      title: "赋能教育与行业创新",
      education: {
        title: "教育教学",
        lines: ["中小学信息技术", "高校实验教学"],
      },
      research: {
        title: "科研开发",
        lines: ["机器人研究", "算法验证平台"],
      },
      competition: {
        title: "竞赛培训",
        lines: ["机器人竞赛训练", "提升实践能力"],
      },
      industry: {
        title: "行业应用",
        lines: ["巡检、物流、安防等", "行业场景应用"],
      },
    },

    community: {
      title: "活跃的开发者与学习者社区",
      join: "加入社区",
      publish: "发布作品",
      views: "浏览",
      comments: "评论",
      stats: {
        schools: "院校合作",
        courses: "精品课程",
        members: "社区成员",
        activeUsers: "活跃用户",
      },
      posts: {
        ros: "基于ROS的小车建图实践",
        fusion: "多传感器融合定位优化",
        patrol: "智能巡检机器人项目分享",
        zhang: "张同学",
        li: "李同学",
        wang: "王同学",
      },
      showcase: {
        coding: "编程调试",
        training: "AI实训小组",
        works: "作品展示",
      },
    },

    footer: {
      slogan: "智能小车教育与开发平台",
      platform: "平台",
      resources: "资源",
      about: "关于",
      follow: "关注我们",
      contact: "联系我们",
      copyright: "Copyright © 2026 泡泡小车. All Rights Reserved.",
      links: {
        agent: "控制平台",
        product: "产品中心",
        courses: "线上课程",
        community: "学习社区",
        courseResources: "课程资源",
        downloads: "下载中心",
        docs: "开发文档",
        faq: "常见问题",
        aboutUs: "关于我们",
        contact: "联系方式",
        cooperation: "合作咨询",
      },
      social: {
        wechat: "微信",
        video: "视频号",
        shortVideo: "短视频",
        platform: "视频平台",
      },
      languageZh: "简体中文",
      languageEn: "English",
      languageUg: "ئۇيغۇرچە",
    },
  },

  "en-US": {
    language: {
      current: "English",
    },

    common: {
      more: "More",
      learnMore: "Learn More",
      comingSoon: "Coming Soon",
      details: "Course Details",
    },

    nav: {
      agent: "Control Platform",
      product: "Products",
      courses: "Courses",
      community: "Community",
      forum: "Forum",
      showcase: "Showcase",
      activities: "Events",
      downloads: "Downloads",
      about: "About",
      login: "Log in",
      register: "Sign up",
    },

    hero: {
      title: "Smart Car Education & Development Platform",
      subtitle: "AI Programming Labs | Car Control | Courses | Projects",
      enter: "Enter Platform",
      demo: "Demo",
      demoText: "This is a demo version. Some features are still under development.",
    },

    product: {
      label: "Product",
      title: "Smart Mobile Car",
      features: {
        lidar: {
          title: "LiDAR Perception",
          desc: "Mapping and obstacle avoidance",
        },
        vision: {
          title: "Visual Recognition",
          desc: "Object detection and tracking",
        },
        modular: {
          title: "Modular Design",
          desc: "Flexible expansion and development",
        },
        coding: {
          title: "Learning Friendly",
          desc: "Rich tutorials and examples",
        },
      },
    },

    course: {
      title: "Course System",
      filters: {
        all: "All Courses",
        ai: "AI Basics",
        hardware: "Hardware",
        vision: "Vision",
        project: "Projects",
      },
      targetLabel: "For:",
      featureLabel: "Course Features",
      empty: "No courses in this category",
      artificialIntelligence: "Artificial Intelligence",
      artificialIntelligenceEn: "Artificial Intelligence",
    },

    scenario: {
      title: "Empowering Education and Innovation",
      education: {
        title: "Education",
        lines: ["IT classrooms", "Lab-based teaching"],
      },
      research: {
        title: "Research",
        lines: ["Robotics research", "Algorithm validation"],
      },
      competition: {
        title: "Competition",
        lines: ["Robotics training", "Creative practice"],
      },
      industry: {
        title: "Industry",
        lines: ["Inspection, logistics, security", "Scenario expansion"],
      },
    },

    community: {
      title: "Active Developer and Learner Community",
      join: "Join Community",
      publish: "Publish Work",
      views: "views",
      comments: "comments",
      stats: {
        schools: "Partner Schools",
        courses: "Quality Courses",
        members: "Community Members",
        activeUsers: "Active Users",
      },
      posts: {
        ros: "ROS-based Smart Car Mapping Practice",
        fusion: "Multi-sensor Fusion Localization",
        patrol: "Smart Inspection Robot Project",
        zhang: "Zhang",
        li: "Li",
        wang: "Wang",
      },
      showcase: {
        coding: "Coding & Debugging",
        training: "AI Training Group",
        works: "Project Showcase",
      },
    },

    footer: {
      slogan: "Smart Car Education & Development Platform",
      platform: "Platform",
      resources: "Resources",
      about: "About",
      follow: "Follow Us",
      contact: "Contact Us",
      copyright: "Copyright © 2026 Pop AI Car. All Rights Reserved.",
      links: {
        agent: "Control Platform",
        product: "Products",
        courses: "Courses",
        community: "Community",
        courseResources: "Course Resources",
        downloads: "Downloads",
        docs: "Developer Docs",
        faq: "FAQ",
        aboutUs: "About Us",
        contact: "Contact",
        cooperation: "Cooperation",
      },
      social: {
        wechat: "WeChat",
        video: "Video Channel",
        shortVideo: "Short Video",
        platform: "Video Platform",
      },
      languageZh: "简体中文",
      languageEn: "English",
      languageUg: "ئۇيغۇرچە",
    },
  },

  "ug-CN": {
    language: {
      current: "ئۇيغۇرچە",
    },

    common: {
      more: "تېخىمۇ كۆپ",
      learnMore: "تېخىمۇ كۆپ بىلىش",
      comingSoon: "تېزدىن ئېلان قىلىنىدۇ",
      details: "دەرس تەپسىلاتى",
    },

    nav: {
      agent: "كونترول سۇپىسى",
      product: "مەھسۇلات مەركىزى",
      courses: "تور دەرسلىرى",
      community: "ئۆگىنىش جەمئىيىتى",
      forum: "مۇنبەر",
      showcase: "ئەسەر كۆرسىتىش",
      activities: "پائالىيەتلەر",
      downloads: "چۈشۈرۈش",
      about: "بىز ھەققىدە",
      login: "كىرىش",
      register: "تىزىملىتىش",
    },

    hero: {
      title: "ئەقلىي ئىقتىدارلىق ماشىنا مائارىپ ۋە ئېچىش سۇپىسى",
      subtitle: "AI پروگرامما تەجرىبىسى | ماشىنا كونترولى | دەرسلەر | تۈر مەشىقى",
      enter: "سۇپىغا كىرىش",
      demo: "Demo",
      demoText: "بۇ كۆرسىتىش نۇسخىسى، بەزى ئىقتىدارلار تەرەققىي قىلدۇرۇلۇۋاتىدۇ.",
    },

    product: {
      label: "مەھسۇلات تونۇشتۇرۇش",
      title: "ئەقلىي كۆچمە ماشىنا",
      features: {
        lidar: {
          title: "لازېر سېزىش",
          desc: "خەرىتە قۇرۇش ۋە توسالغۇدىن ساقلىنىش",
        },
        vision: {
          title: "كۆرۈش ئارقىلىق تونۇش",
          desc: "نىشان تونۇش ۋە ئىز قوغلاش",
        },
        modular: {
          title: "مودۇللۇق لايىھە",
          desc: "كېڭەيتىش ۋە ئىككىنچى قېتىملىق ئېچىش",
        },
        coding: {
          title: "ئوقۇتۇشقا ماس",
          desc: "مول دەرسلىك ۋە مىساللار",
        },
      },
    },

    course: {
      title: "دەرس سىستېمىسى",
      filters: {
        all: "بارلىق دەرسلەر",
        ai: "AI ئاساسى",
        hardware: "قاتتىق دېتال",
        vision: "كۆرۈش سېزىمى",
        project: "تۈر مەشىقى",
      },
      targetLabel: "ماس ئوبيېكت:",
      featureLabel: "دەرس ئالاھىدىلىكى",
      empty: "بۇ تۈرگە ماس دەرس يوق",
      artificialIntelligence: "سۈنئىي ئەقىل",
      artificialIntelligenceEn: "Artificial Intelligence",
    },

    scenario: {
      title: "مائارىپ ۋە كەسىپ يېڭىلىقىغا كۈچ قوشۇش",
      education: {
        title: "مائارىپ",
        lines: ["مەكتەپ IT دەرسى", "تەجرىبە ئوقۇتۇشى"],
      },
      research: {
        title: "تەتقىقات",
        lines: ["روبولار تەتقىقاتى", "ئالگورىزىم سىناق سۇپىسى"],
      },
      competition: {
        title: "مۇسابىقە تەربىيەسى",
        lines: ["روبو مۇسابىقە مەشىقى", "ئىجادىي ئەمەلىيەت"],
      },
      industry: {
        title: "كەسىپ قوللىنىشى",
        lines: ["تەكشۈرۈش، لوجىستىكا، بىخەتەرلىك", "قوللىنىش كۆرۈنۈشىنى كېڭەيتىش"],
      },
    },

    community: {
      title: "ئاكتىپ ئېچىقۇچىلار ۋە ئۆگەنگۈچىلەر جەمئىيىتى",
      join: "جەمئىيەتكە قوشۇلۇش",
      publish: "ئەسەر يوللاش",
      views: "كۆرۈش",
      comments: "ئىنكاس",
      stats: {
        schools: "ھەمكار مەكتەپ",
        courses: "سۈپەتلىك دەرس",
        members: "جەمئىيەت ئەزالىرى",
        activeUsers: "ئاكتىپ ئىشلەتكۈچى",
      },
      posts: {
        ros: "ROS ئاساسىدىكى ماشىنا خەرىتە قۇرۇش مەشىقى",
        fusion: "كۆپ سېنزورلۇق بىرلەشتۈرۈپ ئورۇن بەلگىلەش",
        patrol: "ئەقلىي تەكشۈرۈش روبوتى تۈرى",
        zhang: "جاڭ",
        li: "لى",
        wang: "ۋاڭ",
      },
      showcase: {
        coding: "پروگرامما تەڭشەش",
        training: "AI تەجرىبە گۇرۇپپىسى",
        works: "ئەسەر كۆرسىتىش",
      },
    },

    footer: {
      slogan: "ئەقلىي ئىقتىدارلىق ماشىنا مائارىپ ۋە ئېچىش سۇپىسى",
      platform: "سۇپە",
      resources: "مەنبەلەر",
      about: "ھەققىدە",
      follow: "بىزنى كۆزىتىڭ",
      contact: "ئالاقىلىشىڭ",
      copyright: "Copyright © 2026 Pop AI Car. All Rights Reserved.",
      links: {
        agent: "كونترول سۇپىسى",
        product: "مەھسۇلات مەركىزى",
        courses: "تور دەرسلىرى",
        community: "ئۆگىنىش جەمئىيىتى",
        courseResources: "دەرس مەنبەسى",
        downloads: "چۈشۈرۈش مەركىزى",
        docs: "ئېچىش ھۆججىتى",
        faq: "كۆپ سورالغان سوئاللار",
        aboutUs: "بىز ھەققىدە",
        contact: "ئالاقە ئۇسۇلى",
        cooperation: "ھەمكارلىق مەسلىھەتى",
      },
      social: {
        wechat: "ۋېچات",
        video: "سىن قانىلى",
        shortVideo: "قىسقا سىن",
        platform: "سىن سۇپىسى",
      },
      languageZh: "简体中文",
      languageEn: "English",
      languageUg: "ئۇيغۇرچە",
    },
  },
} as const;
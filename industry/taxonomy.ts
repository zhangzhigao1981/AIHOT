// 中学历史教学行业的分类体系：类别、标签词表、机构/刊物/出版社名录，以及防止张冠李戴的身份词典。
// 模型按这里的词表打标签，主题页（topics.json）按标签归类，筛选栏按类别分组。
// 类别的 key 会出现在网址里（/all?category=…），上线后不要再改；标签和名录可以随时增减。

/**
 * 网页上的类别（筛选栏、卡片角标、RSS 分类订阅）。key 是网址和接口里的身份，上线后不要改。
 * section 是日报里的分节标题（几个类别可以共用一节，按这里的顺序排）；guide 告诉结构抽取模型这一类收什么、
 * 和相邻类别的边界在哪（总的归类原则写在 prompts/structure.md 里）。
 * commentary 标出评论/灵感类：日报写过的同一事件又有此类后续报道，只占一行快讯（报道它的信源够多时除外）。
 * 没归上类的资料在日报里放进最后一节（教研动态）。
 */
export const CATEGORIES = [
  {
    key: "lesson-design",
    tagColor: "turquoise",
    label: "教学设计",
    feedLabel: "历史教学设计",
    section: "教学设计/课件学案",
    guide: "优质教案、大单元/主题教学设计、课堂实录、课件（PPT）、导学案、分层作业与项目化学习设计。重点是可直接迁移或用于中学历史课堂的教学方案与资源；纯考题命制归命题研究，纯学术理论论文归论文课题。",
  },
  {
    key: "exam-research",
    tagColor: "indigo",
    label: "命题研究",
    feedLabel: "历史命题研究",
    section: "命题与备考研究",
    guide: "中高考历史真题深度解析、命题规律与趋势研究、新情境原创题命制、评分细则分析、讲评策略及高三/初三复习备考方法。有具体试题剖析或命题方法论的归此类；单纯教育考试行政通知归教研动态。",
  },
  {
    key: "textbook-curriculum",
    tagColor: "orange",
    label: "教材课标",
    feedLabel: "教材与课标研究",
    section: "教材与课标研究",
    guide: "统编初中与高中历史教材修订说明与逐课解读、义务教育与高中历史课程标准解析、核心素养落地路径、教材史料与插图辨析、重难点拆解及前沿史学融入教材的专题研究。",
  },
  {
    key: "paper-project",
    tagColor: "violet",
    label: "论文课题",
    feedLabel: "教学论文与课题",
    section: "论文与课题研究",
    guide: "核心期刊历史教学论文、史学理论与方法论文章、教研课题申报/开题/结题经验、论文选题与写作指导、校本教研机制及历史教师专业成长研究。",
  },
  {
    key: "books-inspiration",
    tagColor: "green",
    label: "新书快递",
    feedLabel: "历史新书快递与教学灵感",
    section: "新书快递与教学灵感",
    guide: "历史新书快递、高水准史学书评荐读、重要考古新发现、博物馆特展与文博资源，以及可转化为课堂导入、史料探究或跨学科切入点的史学随笔与教学灵感。",
    commentary: true,
  },
  {
    key: "edu-trends",
    tagColor: "purple",
    label: "教研动态",
    feedLabel: "历史教研动态",
    section: "政策与教研动态",
    guide: "教育政策与中高考改革通知、重要历史教研会议与教学竞赛、AI 赋能历史教学与数字教研工具更新，以及一线历史教师的深度教学反思与行业观点。",
  },
] as const satisfies ReadonlyArray<{ key: string; tagColor: string; label: string; feedLabel?: string; section: string; guide: string; commentary?: true }>;

/**
 * 中学历史教学不设类似“新模型发布”的单一重点计数，报头不显示该数字。
 */
export const RELEASE: { category: string; tag: string; unit: string; leadCategory?: string } | null = null;

/** 周报月报的总述可以直接写、不必在报道里找到出处的行业通用词（小写）。站名会自动算进去。 */
export const PLAIN_TERMS: readonly string[] = [
  "历史教学",
  "中学历史",
  "高考",
  "中考",
  "新高考",
  "统编教材",
  "新课标",
  "核心素养",
  "大单元",
  "史料实证",
  "历史解释",
  "唯物史观",
  "时空观念",
  "家国情怀",
  "教研",
  "ai",
  "ppt",
];

/**
 * 内容理解一步给每篇资料判的“内容类型”（写在 prompts/content-understanding.md 里，改了类型要同步改那份提示词）。
 * 评分提示词（prompts/selection-score.md）按类型给五个维度不同的权重。
 */
export const ITEM_TYPES = [
  "lesson_design",
  "exam_research",
  "textbook_study",
  "academic_paper",
  "book_and_material",
  "policy_event",
  "tool_and_reflection",
] as const;

// ── 标签词表 ────────────────────────────────────────────────────────────────────────────

/** 每篇资料的第一个标签必须是这些“分类标签”之一。 */
export const CATEGORY_TAGS = [
  "教学设计",
  "课件/学案",
  "命题研究",
  "教材/课标",
  "论文/课题",
  "历史新书",
  "史料/考古",
  "教学灵感",
  "教育政策",
  "AI/数字教学",
  "教研观点",
  "非历史/泛教育",
  "其他",
] as const;

/** 可选的主题标签（覆盖学段、通史模块与核心教研议题）。 */
export const TOPIC_TAGS = [
  "初中历史",
  "高中历史",
  "新高考",
  "中考",
  "大单元教学",
  "史料实证",
  "中国古代史",
  "中国近现代史",
  "世界史",
  "跨学科",
  "作业/评价",
  "课题申报",
  "博物馆/文物",
  "统编教材",
] as const;

/** 可选的实体标签（与已订阅的权威机构、核心期刊、文史书评号及名师工作室严格对应）。 */
export const ENTITY_TAGS = [
  "《历史教学》",
  "中国历史研究院",
  "中华书局",
  "《读书》",
  "中国社会科学网",
  "国家人文历史",
  "澎湃私家历史",
  "新京报书评周刊",
  "华中师大学报",
  "名师工作室",
] as const;

/** 模型常写的近义词，统一成词表里的写法。 */
export const TAG_SYNONYMS: Readonly<Record<string, string>> = {
  教案: "教学设计",
  课堂设计: "教学设计",
  公开课: "教学设计",
  教学案例: "教学设计",
  大单元: "大单元教学",
  大单元设计: "大单元教学",
  课件: "课件/学案",
  PPT: "课件/学案",
  ppt: "课件/学案",
  学案: "课件/学案",
  导学案: "课件/学案",
  命题: "命题研究",
  真题解析: "命题研究",
  试题研究: "命题研究",
  高考命题: "命题研究",
  中考命题: "命题研究",
  原创题: "命题研究",
  教材: "教材/课标",
  教材研究: "教材/课标",
  教材解读: "教材/课标",
  课标: "教材/课标",
  课程标准: "教材/课标",
  新课标: "教材/课标",
  论文: "论文/课题",
  教学论文: "论文/课题",
  课题: "论文/课题",
  课题研究: "论文/课题",
  教研论文: "论文/课题",
  新书: "历史新书",
  新书快递: "历史新书",
  新书速递: "历史新书",
  书讯: "历史新书",
  书评: "历史新书",
  好书推荐: "历史新书",
  史料: "史料/考古",
  考古: "史料/考古",
  考古发现: "史料/考古",
  灵感: "教学灵感",
  素材: "教学灵感",
  教学素材: "教学灵感",
  政策: "教育政策",
  考改: "教育政策",
  课改: "教育政策",
  AI教学: "AI/数字教学",
  "AI 教学": "AI/数字教学",
  数字史学: "AI/数字教学",
  人工智能: "AI/数字教学",
  观点: "教研观点",
  反思: "教研观点",
  教学反思: "教研观点",
  初中: "初中历史",
  高中: "高中历史",
  高考: "新高考",
  作业设计: "作业/评价",
  教学评价: "作业/评价",
  博物馆: "博物馆/文物",
  文物: "博物馆/文物",
  历史教学编辑部: "《历史教学》",
  历史教学杂志: "《历史教学》",
  读书杂志: "《读书》",
  社科网: "中国社会科学网",
  国历: "国家人文历史",
  私家历史: "澎湃私家历史",
  新京报书评: "新京报书评周刊",
  华中师范大学学报: "华中师大学报",
  中华书局1912: "中华书局",
};

/** 网页前端展示的标签名：把内部斜杠写法换成自然短词，null 表示不对读者展示。 */
export const TAG_DISPLAY: Readonly<Record<string, string | null>> = {
  "课件/学案": "课件学案",
  "教材/课标": "教材课标",
  "论文/课题": "论文课题",
  "史料/考古": "史料考古",
  "AI/数字教学": "AI 赋能教学",
  "作业/评价": "作业评价",
  "博物馆/文物": "文博考古",
  "非历史/泛教育": null,
};

// ── 机构、刊物与出版社主体 ──────────────────────────────────────────────────────────────

/**
 * 机构/刊物/出版社主题：id → 显示名、卡片上显示的标签（null 表示只用 entity:<id> 归类）、别名。
 */
export const ENTITIES: Record<string, { name: string; displayTag: string | null; aliases: string[]; orgNames?: string[]; otherNames?: string[]; ownerOnly?: true }> = {
  lishijiaoxue: {
    name: "《历史教学》",
    displayTag: "《历史教学》",
    aliases: ["历史教学", "《历史教学》", "历史教学社", "历史教学编辑部", "历史教学杂志"],
    orgNames: ["《历史教学》编辑部", "历史教学社"],
  },
  "cass-history": {
    name: "中国历史研究院",
    displayTag: "中国历史研究院",
    aliases: ["中国历史研究院", "历史研究", "中国史研究"],
    orgNames: ["中国历史研究院", "中国社会科学院中国历史研究院"],
  },
  zhonghua: {
    name: "中华书局",
    displayTag: "中华书局",
    aliases: ["中华书局", "中华书局1912"],
    orgNames: ["中华书局"],
  },
  dushu: {
    name: "《读书》杂志",
    displayTag: "《读书》",
    aliases: ["读书杂志", "《读书》", "三联读书", "三联书店", "生活·读书·新知三联书店"],
    orgNames: ["《读书》杂志", "生活·读书·新知三联书店"],
  },
  cssn: {
    name: "中国社会科学网",
    displayTag: "中国社会科学网",
    aliases: ["中国社会科学网", "社科网", "中国社会科学报"],
    orgNames: ["中国社会科学网", "中国社会科学杂志社"],
  },
  gjrwls: {
    name: "国家人文历史",
    displayTag: "国家人文历史",
    aliases: ["国家人文历史", "国历"],
    orgNames: ["《国家人文历史》杂志社", "国家人文历史"],
  },
  "thepaper-history": {
    name: "澎湃私家历史",
    displayTag: "澎湃私家历史",
    aliases: ["澎湃私家历史", "私家历史", "澎湃新闻私家历史"],
    orgNames: ["澎湃新闻·私家历史", "澎湃私家历史"],
  },
  "bjnews-book": {
    name: "新京报书评周刊",
    displayTag: "新京报书评周刊",
    aliases: ["新京报书评周刊", "新京报书评"],
    orgNames: ["新京报书评周刊"],
  },
  "ccnu-journal": {
    name: "华中师大学报",
    displayTag: "华中师大学报",
    aliases: ["华中师范大学学报", "华中师范大学学报人文社会科学版", "华中师大学报"],
    orgNames: ["华中师范大学学报（人文社会科学版）"],
  },
  "master-studios": {
    name: "名师工作室",
    displayTag: "名师工作室",
    aliases: ["名师工作室", "重庆市庞友海教学专家工作室", "中原名师王慧卿工作室", "郑耿标名师工作室", "长福工作室", "虢都史话"],
    orgNames: ["重庆市庞友海教学专家工作室", "中原名师王慧卿工作室", "郑耿标名师工作室", "长福工作室"],
  },
};

/**
 * 身份词典：摘要和标题里出现的权威机构、期刊或媒体号，必须在原文里也出现过，否则退回原标题、丢掉摘要（防止模型张冠李戴）。
 */
export const IDENTITY_LEXICON: ReadonlyArray<{ id: string; name: string; patterns: RegExp[] }> = [
  { id: "lishijiaoxue", name: "《历史教学》", patterns: [/《历史教学》|历史教学社|历史教学编辑部/i] },
  { id: "cass-history", name: "中国历史研究院", patterns: [/中国历史研究院/i] },
  { id: "zhonghua", name: "中华书局", patterns: [/中华书局/i] },
  { id: "dushu", name: "《读书》杂志", patterns: [/《读书》|读书杂志|生活[·.]读书[·.]新知三联/i] },
  { id: "cssn", name: "中国社会科学网", patterns: [/中国社会科学网|中国社会科学报/i] },
  { id: "gjrwls", name: "国家人文历史", patterns: [/国家人文历史/i] },
  { id: "thepaper-history", name: "澎湃私家历史", patterns: [/澎湃私家历史|私家历史/i] },
  { id: "bjnews-book", name: "新京报书评周刊", patterns: [/新京报书评周刊|新京报书评/i] },
  { id: "ccnu-journal", name: "华中师大学报", patterns: [/华中师范大学学报|华中师大学报/i] },
  { id: "master-studios", name: "名师工作室", patterns: [/庞友海教学专家工作室|王慧卿工作室|郑耿标名师工作室|长福工作室|名师工作室/i] },
];

/** 这些域名上的文章，发布方就是对应的机构或出版社（公众号平台 mp.weixin.qq.com 不算）。 */
export const PUBLISHER_DOMAINS: ReadonlyArray<{ entityId: string; domains: readonly string[] }> = [
  { entityId: "zhonghua", domains: ["zhbc.com.cn"] },
  { entityId: "cssn", domains: ["cssn.cn"] },
];

/** 原文里的这些写法也算提到了对应机构或刊物。 */
export const IDENTITY_CONTEXT_ALIASES: ReadonlyArray<{ entityId: string; pattern: RegExp }> = [
  { entityId: "gjrwls", pattern: /国历/i },
  { entityId: "cssn", pattern: /社科网/i },
];

/**
 * 行业事件聚簇词表（注入共享引擎 packages/backend/src/events/signature.ts）。
 * 保持零 @aihot/* 反向依赖。
 */
export const GROUPING_PACK = {
  entities: [
    { id: "lishijiaoxue", pattern: /《历史教学》|历史教学社|历史教学编辑部/i },
    { id: "cass-history", pattern: /中国历史研究院/i },
    { id: "zhonghua", pattern: /中华书局/i },
    { id: "dushu", pattern: /《读书》|读书杂志|三联书店/i },
    { id: "cssn", pattern: /中国社会科学网|社科网/i },
    { id: "gjrwls", pattern: /国家人文历史/i },
    { id: "thepaper-history", pattern: /澎湃私家历史|私家历史/i },
    { id: "bjnews-book", pattern: /新京报书评周刊|新京报书评/i },
    { id: "ccnu-journal", pattern: /华中师范大学学报|华中师大学报/i },
    { id: "master-studios", pattern: /庞友海教学专家工作室|王慧卿工作室|郑耿标名师工作室|长福工作室/i },
  ],
  productFamilies: [
    "中外历史纲要",
    "国家制度与社会治理",
    "经济与社会生活",
    "文化交流与传播",
    "统编初中历史",
    "统编高中历史",
    "义务教育历史课程标准",
    "普通高中历史课程标准",
  ],
  familyAliases: {
    "义务教育历史课程标准": "初中历史课标",
    "普通高中历史课程标准": "高中历史课标",
  },
  ambiguousBareFamilies: [],
  hostSurfaces: [],
  benchmarks: [
    { id: "gaokao-national", pattern: /全国卷|新课标卷|全国甲卷|全国乙卷/i },
    { id: "gaokao-guangdong", pattern: /广东(?:高考|省)?历史卷|广东卷/i },
    { id: "gaokao-beijing", pattern: /北京(?:高考|市)?历史卷|北京卷/i },
    { id: "gaokao-zhejiang", pattern: /浙江(?:高考|选考)?历史|浙江卷/i },
    { id: "gaokao-jiangsu", pattern: /江苏(?:高考|省)?历史|江苏卷/i },
    { id: "gaokao-shandong", pattern: /山东(?:高考|等级考)?历史|山东卷/i },
    { id: "gaokao-hunan", pattern: /湖南(?:高考|省)?历史|湖南卷/i },
    { id: "gaokao-hubei", pattern: /湖北(?:高考|省)?历史|湖北卷/i },
  ],
  researchOrgs: ["教育部教育考试院", "课程教材研究所", "人民教育出版社", "中国历史研究院"],
  rollingUrlPrefixes: [],
} as const satisfies {
  readonly entities: ReadonlyArray<{ readonly id: string; readonly pattern: RegExp }>;
  readonly productFamilies: readonly string[];
  readonly familyAliases?: Readonly<Record<string, string>>;
  readonly ambiguousBareFamilies?: readonly string[];
  readonly hostSurfaces: readonly RegExp[];
  readonly benchmarks: ReadonlyArray<{ readonly id: string; readonly pattern: RegExp }>;
  readonly researchOrgs: readonly string[];
  readonly rollingUrlPrefixes: readonly string[];
};

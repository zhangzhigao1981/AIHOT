// 英文版用的行业词：类别、标签、主题和机构的英文名。键是 taxonomy.ts、topics.json 里的中文写法或 key；
// 换行业时和它们一起改。网页英文页和英文的公开接口都读这里，没写到的词照原样显示；tests/industry-english.standalone.test.ts 检查都写到了。
import type { CATEGORIES } from "./taxonomy.ts";

type CategoryKey = (typeof CATEGORIES)[number]["key"];

/** 类别：筛选标签、分类 RSS 标题、日报栏目。 */
export const CATEGORY_EN: Record<CategoryKey, { label: string; feedLabel: string; section: string }> = {
  "lesson-design": { label: "Lesson Design", feedLabel: "History Lesson Design", section: "Lesson design & courseware" },
  "exam-research": { label: "Exam Research", feedLabel: "History Exam Research", section: "Exams & test design" },
  "textbook-curriculum": { label: "Textbooks", feedLabel: "Textbooks & Curriculum", section: "Textbooks & curriculum" },
  "paper-project": { label: "Papers & Grants", feedLabel: "Teaching Papers & Grants", section: "Papers & research projects" },
  "books-inspiration": { label: "Books & Ideas", feedLabel: "History Books & Ideas", section: "New books & inspiration" },
  "edu-trends": { label: "Trends & Policy", feedLabel: "History Education Trends", section: "Policy & education trends" },
};

/** 标签（含 TAG_DISPLAY 里给读者看的短词）。 */
export const TAG_EN: Record<string, string> = {
  // CATEGORY_TAGS & TAG_DISPLAY
  教学设计: "Lesson design",
  "课件/学案": "Courseware & worksheets",
  课件学案: "Courseware & worksheets",
  命题研究: "Exam research",
  "教材/课标": "Textbooks & curriculum",
  教材课标: "Textbooks & curriculum",
  "论文/课题": "Papers & grants",
  论文课题: "Papers & grants",
  历史新书: "New history books",
  "史料/考古": "Sources & archaeology",
  史料考古: "Sources & archaeology",
  教学灵感: "Teaching ideas",
  教育政策: "Education policy",
  "AI/数字教学": "AI & digital teaching",
  "AI 赋能教学": "AI in teaching",
  教研观点: "Opinion & reflection",
  "非历史/泛教育": "General education",
  其他: "Other",
  // TOPIC_TAGS & TAG_DISPLAY
  初中历史: "Junior high history",
  高中历史: "Senior high history",
  新高考: "New Gaokao",
  中考: "Zhongkao",
  大单元教学: "Big-unit teaching",
  史料实证: "Historical evidence",
  中国古代史: "Ancient Chinese history",
  中国近现代史: "Modern Chinese history",
  世界史: "World history",
  跨学科: "Interdisciplinary",
  "作业/评价": "Homework & assessment",
  作业评价: "Homework & assessment",
  课题申报: "Research grants",
  "博物馆/文物": "Museums & artifacts",
  文博考古: "Museums & archaeology",
  统编教材: "Unified textbooks",
  // ENTITY_TAGS
  人民教育出版社: "People's Education Press",
  教育部教育考试院: "NEEA",
  "《历史教学》": "History Teaching",
  "《中学历史教学参考》": "Reference for History Teaching in Middle Schools",
  "《历史教学问题》": "History Teaching and Research",
  中华书局: "Zhonghua Book Company",
  商务印书馆: "The Commercial Press",
  三联书店: "SDX Joint Publishing",
  社会科学文献出版社: "SSAP",
  国家博物馆: "National Museum of China",
  故宫博物院: "The Palace Museum",
  中国历史研究院: "Chinese Academy of History",
};

/** 主题（topics.json 的 slug）：名字和一句话介绍。 */
export const TOPIC_EN: Record<string, { name: string; definition: string }> = {
  pep: { name: "People's Education Press", definition: "Revisions, official guides and teacher training for unified secondary history textbooks." },
  neea: { name: "NEEA", definition: "Official Gaokao history paper analyses, assessment frameworks and national exam policies." },
  moe: { name: "Ministry of Education", definition: "History curriculum standards, basic education reforms and national teaching initiatives." },
  lishijiaoxue: { name: "History Teaching", definition: "Table of contents, featured teaching papers, textbook source studies and exam research from History Teaching." },
  zxlsjxck: { name: "Middle School History Reference", definition: "Classroom designs, thematic research and exam analyses from Reference for History Teaching in Middle Schools." },
  lsjxwt: { name: "History Teaching & Research", definition: "Historiography, academic essays and exam studies connecting university scholarship with classrooms." },
  "cass-history": { name: "Chinese Academy of History", definition: "Major historical research findings, authoritative scholarship and public historical resources." },
  zhonghua: { name: "Zhonghua Book Company", definition: "Classical text editions, authoritative Chinese history monographs and new book releases." },
  cp: { name: "The Commercial Press", definition: "Translated academic classics, historiography and world history new releases." },
  sdx: { name: "SDX Joint Publishing", definition: "History monographs, scholarly essays and in-depth book reviews from SDX." },
  ssap: { name: "SSAP / Oracle", definition: "Global history translations and new releases from SSAP, Oracle, Thornbird and Qiwei." },
  "guangxi-normal": { name: "Guangxi Normal Univ. Press", definition: "History titles and scholarly book recommendations from Imaginist, Xinminshuo and Daxuewen." },
  "sd-people": { name: "Guangdong People's Publishing", definition: "Modern and global history new releases from Guangdong People's Publishing and Wanyouyinli." },
  chnmuseum: { name: "National Museum of China", definition: "Major exhibitions, artifact studies and material-culture resources for history classrooms." },
  dpm: { name: "The Palace Museum", definition: "Ming-Qing archives, digital collections, exhibitions and imperial history materials." },
  "bnu-history": { name: "BNU School of History", definition: "Historical scholarship, curriculum research and teacher-education updates from Beijing Normal University." },
  "ecnu-history": { name: "ECNU Department of History", definition: "Academic research and secondary history teaching initiatives from East China Normal University." },
  "senior-high": { name: "Senior High History", definition: "Lesson design, classroom strategies and exam preparation for senior high unified history courses." },
  "junior-high": { name: "Junior High History", definition: "Engaging classroom scenarios, worksheets, interdisciplinary projects and Zhongkao prep." },
  gaokao: { name: "New Gaokao History", definition: "Provincial exam paper analyses, scenario-based item trends, essay rubrics and review strategies." },
  zhongkao: { name: "Zhongkao History", definition: "Regional Zhongkao history exam trends, competency-based questions and review lessons." },
  "big-unit": { name: "Big-Unit Teaching", definition: "Unit-level curriculum restructuring around big ideas, cohesive inquiry tasks and assessments." },
  "historical-evidence": { name: "Historical Evidence", definition: "Primary-source evaluation, cross-verification and classroom document inquiry sequences." },
  "ancient-china": { name: "Ancient Chinese History", definition: "Teaching studies and primary sources on pre-modern Chinese institutions, economy and culture." },
  "modern-china": { name: "Modern Chinese History", definition: "Teaching analyses and archival materials covering late Qing, Republican and contemporary China." },
  "world-history": { name: "World History", definition: "Lesson designs and historiography spanning world civilizations, global trade and modern geopolitics." },
  interdisciplinary: { name: "Interdisciplinary Learning", definition: "Cross-curricular history projects integrating geography, politics, literature and science." },
  "textbook-unified": { name: "Unified Textbooks", definition: "Revision comparisons, column strategies and conceptual analyses for unified history textbooks." },
  "assessment-homework": { name: "Homework & Assessment", definition: "Tiered homework designs, performance rubrics and competency-based unit assessments." },
  "project-grant": { name: "Research Grants", definition: "Topic selection, grant proposals, mid-term reviews and closing reports for teaching research projects." },
  "museum-archaeology": { name: "Museums & Archaeology", definition: "Major archaeological discoveries, museum exhibitions and artifact-based classroom ideas." },
  "lesson-designs": { name: "Lesson Designs", definition: "Complete, classroom-ready history lesson plans and open-class teaching designs." },
  "courseware-worksheets": { name: "Courseware & Worksheets", definition: "Well-structured slides, document worksheets, mind maps and exam-review templates." },
  "exam-studies": { name: "Exam Research", definition: "In-depth Gaokao and Zhongkao question analyses, original item writing and review methodology." },
  "textbook-studies": { name: "Textbooks & Curriculum", definition: "Interpretations of unified textbooks, curriculum standards and historical scholarship." },
  "papers-projects": { name: "Papers & Grants", definition: "Featured teaching journal papers, academic writing guidance and research project practices." },
  "new-books": { name: "New History Books", definition: "New history book alerts, reviews and core arguments useful for lesson enrichment." },
  "teaching-inspiration": { name: "Teaching Inspiration", definition: "Microhistory cases, fresh primary sources, documentaries and classroom entry points." },
  "ai-digital-teaching": { name: "AI in History Teaching", definition: "Practical LLM workflows, interactive slides, digital historical maps and smart grading tools." },
  "edu-policy": { name: "Education Policy", definition: "Exam reforms, curriculum updates, textbook adoption and history education policy announcements." },
};

/** 主题分组（topics.json 的 groups）。 */
export const TOPIC_GROUP_EN: Record<string, { name: string; blurb: string }> = {
  company: { name: "Institutions, Journals & Publishers", blurb: "Track official bodies, core teaching journals, history publishers and museums" },
  field: { name: "Grades & Teaching Themes", blurb: "Explore by grade and theme: Gaokao, Zhongkao, big-unit teaching, primary sources…" },
  genre: { name: "Content Formats", blurb: "Browse by format: lesson designs, exam studies, textbooks, papers, new books…" },
};

/** 日报报头重点发布单位（RELEASE 为 null 时不显示）。 */
export const RELEASE_UNIT_EN = { one: "featured release", many: "featured releases" };

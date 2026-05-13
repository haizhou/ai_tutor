"use client";

import { useEffect, useState } from "react";

const originalText = new WeakMap<Text, string>();
let applying = false;

const dictionary: Record<string, string> = {
  "首页": "Home",
  "AI 助教": "AI Tutor",
  "班级": "Class",
  "资源库": "Resources",
  "设置": "Settings",
  "个人探究": "Personal Inquiry",
  "材料阅读": "Materials",
  "个人预探究": "Pre-inquiry",
  "个人表达": "Personal Expression",
  "可理解性检查": "Comprehensibility Check",
  "小组协作": "Group Collaboration",
  "同伴理解": "Peer Understanding",
  "同伴反馈": "Peer Feedback",
  "个人修正": "Revision",
  "会议讨论": "Meeting Discussion",
  "最终反思": "Final Reflection",
  "快速入口": "Quick Access",
  "班级成员": "Class Members",
  "全部资源": "All Resources",
  "欢迎回来": "Welcome back",
  "本周": "This week",
  "本周学习": "Weekly Learning",
  "阶段进展": "Stage Progress",
  "学习概览": "Learning Overview",
  "理解检测": "Understanding Check",
  "协作贡献": "Collaboration",
  "学习轨迹对比": "Learning Trajectory",
  "今年": "This year",
  "去年": "Last year",
  "当前项目": "Current Project",
  "继续学习": "Continue",
  "完成": "Done",
  "进行中": "In Progress",
  "待完成": "Pending",
  "准备中": "Preparing",
  "教师材料": "Teacher Materials",
  "我的作品": "My Artifacts",
  "同伴作品": "Peer Artifacts",
  "小组证据": "Group Evidence",
  "过程证据": "Process Evidence",
  "协作中": "Collaborating",
  "协作助教": "Collaboration Tutor",
  "讨论流": "Chat",
  "已选证据": "Selected Evidence",
  "成员观点": "Member Views",
  "待处理分歧": "Open Disagreements",
  "生成共同产出": "Generate Shared Output",
  "进入反思": "Reflect",
  "观点": "Viewpoint",
  "仍需澄清": "Needs Clarification",
  "Classes": "Classes",
  "我的组": "My Group",
  "进入会议讨论": "Enter Meeting",
  "当前阶段": "Current Stage",
  "任务列表": "Tasks",
  "生成": "Generate",
  "生成草稿": "Generate Draft"
};

function translateText(value: string) {
  let translated = value;
  Object.entries(dictionary).forEach(([zh, en]) => {
    translated = translated.replaceAll(zh, en);
  });
  translated = translated.replaceAll("同学", "Student");
  translated = translated.replaceAll("老师", "Teacher");
  translated = translated.replaceAll("小组", "Group");
  translated = translated.replaceAll("作品", "Artifact");
  translated = translated.replaceAll("证据", "Evidence");
  translated = translated.replaceAll("反馈", "Feedback");
  translated = translated.replaceAll("材料", "Materials");
  translated = translated.replaceAll("观点", "Viewpoint");
  translated = translated.replaceAll("探究", "Inquiry");
  translated = translated.replaceAll("学习", "Learning");
  return translated;
}

function applyLanguage(language: "zh" | "en") {
  if (applying || typeof document === "undefined") return;
  applying = true;
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      const parent = node.parentElement;
      if (!parent || parent.closest("script, style, textarea, input, [data-no-translate]")) return NodeFilter.FILTER_REJECT;
      if (!node.textContent?.trim()) return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT;
    }
  });

  const nodes: Text[] = [];
  while (walker.nextNode()) nodes.push(walker.currentNode as Text);

  nodes.forEach((node) => {
    if (!originalText.has(node)) originalText.set(node, node.textContent ?? "");
    const original = originalText.get(node) ?? "";
    const next = language === "en" ? translateText(original) : original;
    if (node.textContent !== next) node.textContent = next;
  });

  document.documentElement.lang = language === "en" ? "en" : "zh-CN";
  applying = false;
}

export function LanguageToggle() {
  const [language, setLanguage] = useState<"zh" | "en">("zh");

  useEffect(() => {
    const saved = window.localStorage.getItem("site-language") === "en" ? "en" : "zh";
    setLanguage(saved);
    applyLanguage(saved);
  }, []);

  useEffect(() => {
    const observer = new MutationObserver(() => applyLanguage(language));
    observer.observe(document.body, { childList: true, subtree: true, characterData: true });
    applyLanguage(language);
    return () => observer.disconnect();
  }, [language]);

  function toggle() {
    const next = language === "zh" ? "en" : "zh";
    setLanguage(next);
    window.localStorage.setItem("site-language", next);
    applyLanguage(next);
  }

  return (
    <button className="language-toggle" data-no-translate onClick={toggle} type="button">
      {language === "zh" ? "EN" : "中"}
    </button>
  );
}

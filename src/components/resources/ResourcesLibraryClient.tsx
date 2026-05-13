"use client";

import { Archive, BookOpen, FileText, LinkIcon, Search, Sparkles, UsersRound } from "lucide-react";
import { useMemo, useState } from "react";

export type ResourceKind = "all" | "materials" | "mine" | "peers" | "evidence" | "episodes";

export interface ResourceItem {
  id: string;
  title: string;
  kind: Exclude<ResourceKind, "all">;
  description: string;
  meta: string;
  owner: string;
  pinned?: boolean;
}

interface ResourcesLibraryClientProps {
  items: ResourceItem[];
}

const categories: Array<{ id: ResourceKind; label: string; icon: React.ReactNode }> = [
  { id: "materials", label: "教师材料", icon: <BookOpen size={18} /> },
  { id: "mine", label: "我的作品", icon: <Sparkles size={18} /> },
  { id: "peers", label: "同伴作品", icon: <UsersRound size={18} /> },
  { id: "evidence", label: "小组证据", icon: <Archive size={18} /> },
  { id: "episodes", label: "过程证据", icon: <FileText size={18} /> }
];

function kindLabel(kind: ResourceItem["kind"]) {
  return categories.find((item) => item.id === kind)?.label ?? kind;
}

function resourceIcon(kind: ResourceItem["kind"]) {
  if (kind === "materials") return <BookOpen size={17} />;
  if (kind === "peers") return <UsersRound size={17} />;
  if (kind === "evidence") return <Archive size={17} />;
  if (kind === "episodes") return <FileText size={17} />;
  return <Sparkles size={17} />;
}

export function ResourcesLibraryClient({ items }: ResourcesLibraryClientProps) {
  const [active, setActive] = useState<ResourceKind>("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(
    () =>
      items.filter((item) => {
        const matchesKind = active === "all" || item.kind === active;
        const text = `${item.title} ${item.description} ${item.owner}`.toLowerCase();
        return matchesKind && text.includes(query.toLowerCase());
      }),
    [active, items, query]
  );

  return (
    <div className="resources-page">
      <header className="resources-header">
        <div>
          <div className="eyebrow">学习资产库</div>
          <h1>资源库</h1>
          <p>{items.length} 份资源 · 材料、作品、证据与过程记录</p>
        </div>
        <div className="resources-search">
          <Search size={18} />
          <input onChange={(event) => setQuery(event.target.value)} placeholder="搜索资源..." value={query} />
        </div>
      </header>

      <section className="resources-category-band">
        <div>
          <h2>按分类浏览</h2>
          <p>快速查看本次探究产出的所有材料与过程记录。</p>
        </div>
        <div className="resources-categories">
          {categories.map((category) => {
            const count = items.filter((item) => item.kind === category.id).length;
            return (
              <button
                className={`resource-category ${active === category.id ? "active" : ""}`}
                key={category.id}
                onClick={() => setActive(category.id)}
                type="button"
              >
                <span className="resource-category-icon">{category.icon}</span>
                <span>
                  <strong>{category.label}</strong>
                  <small>{count} 项</small>
                </span>
              </button>
            );
          })}
        </div>
      </section>

      <nav className="resource-tabs" aria-label="资源筛选">
        <button className={active === "all" ? "active" : ""} onClick={() => setActive("all")} type="button">
          全部 <span>{items.length}</span>
        </button>
        {categories.map((category) => (
          <button className={active === category.id ? "active" : ""} key={category.id} onClick={() => setActive(category.id)} type="button">
            {category.label} <span>{items.filter((item) => item.kind === category.id).length}</span>
          </button>
        ))}
      </nav>

      <section className="resource-grid">
        {filtered.map((item) => (
          <article className="resource-card" key={item.id}>
            <div className="between">
              <span className="resource-category-icon small">{resourceIcon(item.kind)}</span>
              <span className="badge">{kindLabel(item.kind)}</span>
            </div>
            <h2>{item.title}</h2>
            <p>{item.description}</p>
            <div className="resource-meta">
              <span>{item.meta}</span>
              <span>By {item.owner}</span>
            </div>
            <div className="between">
              <span className="muted">{item.pinned ? "已置顶" : "可查看"}</span>
              <button className="btn secondary" type="button">
                <span>打开</span>
                <LinkIcon size={15} />
              </button>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}

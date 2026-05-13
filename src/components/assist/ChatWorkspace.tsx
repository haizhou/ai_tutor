import { Bot, Send, Sparkles, UserRound } from "lucide-react";
import { ReactNode } from "react";

interface ChatWorkspaceProps {
  title: string;
  status: string;
  children: ReactNode;
  side: ReactNode;
  placeholder?: string;
}

export function ChatWorkspace({ title, status, children, side, placeholder }: ChatWorkspaceProps) {
  return (
    <div className="chat-workspace">
      <section className="chat-panel">
        <div className="chat-header">
          <div className="chat-header-title">
            <Bot size={19} color="#2867b2" />
            <span>{title}</span>
          </div>
          <span className="badge">{status}</span>
        </div>
        <div className="chat-stream">{children}</div>
        <div className="chat-input-row">
          <textarea className="textarea" placeholder={placeholder ?? "你也可以直接告诉我你的想法..."} />
          <button className="btn" type="button">
            <Send size={17} />
            <span>发送</span>
          </button>
        </div>
      </section>
      <aside className="stack">{side}</aside>
    </div>
  );
}

export function AssistantMessage({ children }: { children: ReactNode }) {
  return (
    <div className="chat-message">
      <div className="chat-avatar">
        <Bot size={18} />
      </div>
      <div className="chat-bubble">{children}</div>
    </div>
  );
}

export function UserMessage({ children }: { children: ReactNode }) {
  return (
    <div className="chat-message user">
      <div className="chat-bubble">{children}</div>
      <div className="chat-avatar">
        <UserRound size={18} />
      </div>
    </div>
  );
}

interface ChoiceCardProps {
  icon?: ReactNode;
  title: string;
  description: string;
  selected?: boolean;
}

export function ChoiceCard({ icon, title, description, selected }: ChoiceCardProps) {
  return (
    <button className={`choice-card ${selected ? "selected" : ""}`} type="button">
      <strong>
        {icon ?? <Sparkles size={16} />}
        {title}
      </strong>
      <span className="muted">{description}</span>
    </button>
  );
}

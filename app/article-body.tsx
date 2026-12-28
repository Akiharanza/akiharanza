import Markdown from "react-markdown";
import remarkBreaks from "remark-breaks";
import remarkGfm from "remark-gfm";

// HTML typed into an article is shown as text, not run.
export function ArticleBody({ content }: { content: string }) {
  return (
    <div className="prose">
      <Markdown remarkPlugins={[remarkGfm, remarkBreaks]}>{content}</Markdown>
    </div>
  );
}

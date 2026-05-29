function inline(text: string) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
    .replace(/`([^`]+)`/g, "<code>$1</code>");
}

export function ArticleBody({ content }: { content: string }) {
  const blocks = content.split(/\n{2,}/);

  return (
    <div className="prose-article">
      {blocks.map((block, index) => {
        if (block.startsWith("## ")) {
          return <h2 key={index}>{block.replace(/^## /, "")}</h2>;
        }
        if (block.startsWith("# ")) {
          return <h1 key={index}>{block.replace(/^# /, "")}</h1>;
        }
        if (block.startsWith("- ")) {
          return (
            <ul key={index}>
              {block.split("\n").map((item) => (
                <li key={item} dangerouslySetInnerHTML={{ __html: inline(item.replace(/^- /, "")) }} />
              ))}
            </ul>
          );
        }
        return <p key={index} dangerouslySetInnerHTML={{ __html: inline(block) }} />;
      })}
    </div>
  );
}

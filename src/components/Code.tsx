import './Code.css'

const pattern =
  /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|('(?:\\.|[^'\\\n])*'|"(?:\\.|[^"\\\n])*"|`(?:\\.|[^`\\])*`)|\b(const|let|function|return|export|import|from|type|if|else|for|of|in|new|true|false|null|as)\b|\b(\d+(?:\.\d+)?)\b/g
const kinds = ['', 'comment', 'string', 'keyword', 'number']

// Just enough highlighting for the short files shown on this site.
export default function Code({ text }: { text: string }) {
  const parts = []
  let end = 0
  for (const match of text.matchAll(pattern)) {
    if (match.index > end) parts.push(text.slice(end, match.index))
    const kind = kinds[match.findIndex((group, i) => i > 0 && group !== undefined)]
    parts.push(<span key={match.index} className={`code-${kind}`}>{match[0]}</span>)
    end = match.index + match[0].length
  }
  parts.push(text.slice(end))
  return <code className="code">{parts}</code>
}

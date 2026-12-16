import React from 'react';

interface Props {
  content: string;
}

export function MarkdownViewer({ content }: Props) {
  const lines = content.split('\n');
  const elements: React.ReactNode[] = [];
  let inCodeBlock = false;
  let codeBuffer: string[] = [];

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    if (line.startsWith('```')) {
      if (inCodeBlock) {
        elements.push(
          <pre
            key={`code-${i}`}
            className="my-4 p-4 rounded-xl bg-[#040d0a] border border-[#163a2c] text-[#a7f3d0] font-mono text-xs overflow-x-auto leading-relaxed"
          >
            <code>{codeBuffer.join('\n')}</code>
          </pre>
        );
        codeBuffer = [];
        inCodeBlock = false;
      } else {
        inCodeBlock = true;
      }
      continue;
    }

    if (inCodeBlock) {
      codeBuffer.push(line);
      continue;
    }

    if (line.trim() === '---' || line.trim() === '***') {
      elements.push(<hr key={i} className="my-6 border-[#163a2c]" />);
    } else if (line.startsWith('> ')) {
      elements.push(
        <blockquote
          key={i}
          className="my-4 pl-4 py-2 pr-3 border-l-4 border-[#10b981] bg-[#0b2219]/70 rounded-r-xl text-sm text-[#b7e4d0] italic leading-relaxed"
        >
          {renderFormattedText(line.slice(2))}
        </blockquote>
      );
    } else if (line.startsWith('### ')) {
      elements.push(
        <h3 key={i} className="text-lg font-bold text-[#6ee7b7] mt-6 mb-2">
          {renderFormattedText(line.replace('### ', ''))}
        </h3>
      );
    } else if (line.startsWith('## ')) {
      elements.push(
        <h2 key={i} className="text-xl font-bold text-[#a7f3d0] mt-8 mb-3 pb-2 border-b border-[#163a2c]">
          {renderFormattedText(line.replace('## ', ''))}
        </h2>
      );
    } else if (line.startsWith('# ')) {
      elements.push(
        <h1 key={i} className="text-2xl font-extrabold text-[#d1fae5] mt-8 mb-4">
          {renderFormattedText(line.replace('# ', ''))}
        </h1>
      );
    } else if (line.startsWith('- ') || line.startsWith('* ')) {
      elements.push(
        <li key={i} className="text-sm text-[#b7dfd0] ml-4 list-disc list-inside my-1 leading-relaxed">
          {renderFormattedText(line.slice(2))}
        </li>
      );
    } else if (/^\d+\.\s/.test(line)) {
      const text = line.replace(/^\d+\.\s/, '');
      elements.push(
        <li key={i} className="text-sm text-[#b7dfd0] ml-4 list-decimal list-inside my-1 leading-relaxed">
          {renderFormattedText(text)}
        </li>
      );
    } else if (line.trim() === '') {
      elements.push(<div key={i} className="h-3" />);
    } else {
      elements.push(
        <p key={i} className="text-sm sm:text-base text-[#c3e6d6] leading-relaxed my-2">
          {renderFormattedText(line)}
        </p>
      );
    }
  }

  return <div className="space-y-1">{elements}</div>;
}

function renderFormattedText(text: string): React.ReactNode {
  // Support [link](url), **bold**, `code`, and *italic*
  const parts = text.split(/(\[[^\]]+\]\([^)]+\)|\*\*.*?\*\*|`.*?`|\*.*?\*)/g);
  return parts.map((part, index) => {
    const linkMatch = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (linkMatch) {
      return (
        <a
          key={index}
          href={linkMatch[2]}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#34d399] hover:text-[#6ee7b7] underline underline-offset-2 font-medium"
        >
          {linkMatch[1]}
        </a>
      );
    }
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={index} className="font-semibold text-[#d1fae5]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code
          key={index}
          className="px-1.5 py-0.5 rounded text-xs font-mono bg-[#0b241a] text-[#6ee7b7] border border-[#194a36]"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    if (part.startsWith('*') && part.endsWith('*')) {
      return (
        <em key={index} className="italic text-[#a7f3d0]">
          {part.slice(1, -1)}
        </em>
      );
    }
    return part;
  });
}

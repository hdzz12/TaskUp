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
            className="my-4 p-4 rounded-xl bg-[#091311] border border-[#1f3f38] text-[#b5ddd4] font-mono text-xs overflow-x-auto leading-relaxed"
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
      elements.push(<hr key={i} className="my-6 border-[#1f3f38]" />);
    } else if (line.startsWith('> ')) {
      elements.push(
        <blockquote
          key={i}
          className="my-4 pl-4 py-2 pr-3 border-l-4 border-[#3e8e7e] bg-[#132622]/70 rounded-r-xl text-sm text-[#bcddd5] italic leading-relaxed"
        >
          {renderFormattedText(line.slice(2))}
        </blockquote>
      );
    } else if (line.startsWith('### ')) {
      elements.push(
        <h3 key={i} className="text-lg font-bold text-[#84c2b5] mt-6 mb-2">
          {renderFormattedText(line.replace('### ', ''))}
        </h3>
      );
    } else if (line.startsWith('## ')) {
      elements.push(
        <h2 key={i} className="text-xl font-bold text-[#b5ddd4] mt-8 mb-3 pb-2 border-b border-[#1f3f38]">
          {renderFormattedText(line.replace('## ', ''))}
        </h2>
      );
    } else if (line.startsWith('# ')) {
      elements.push(
        <h1 key={i} className="text-2xl font-extrabold text-[#dceee9] mt-8 mb-4">
          {renderFormattedText(line.replace('# ', ''))}
        </h1>
      );
    } else if (line.startsWith('- ') || line.startsWith('* ')) {
      elements.push(
        <li key={i} className="text-sm text-[#bad8d1] ml-4 list-disc list-inside my-1 leading-relaxed">
          {renderFormattedText(line.slice(2))}
        </li>
      );
    } else if (/^\d+\.\s/.test(line)) {
      const text = line.replace(/^\d+\.\s/, '');
      elements.push(
        <li key={i} className="text-sm text-[#bad8d1] ml-4 list-decimal list-inside my-1 leading-relaxed">
          {renderFormattedText(text)}
        </li>
      );
    } else if (line.trim() === '') {
      elements.push(<div key={i} className="h-3" />);
    } else {
      elements.push(
        <p key={i} className="text-sm sm:text-base text-[#c5dfd9] leading-relaxed my-2">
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
          className="text-[#5ea898] hover:text-[#84c2b5] underline underline-offset-2 font-medium"
        >
          {linkMatch[1]}
        </a>
      );
    }
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={index} className="font-semibold text-[#dceee9]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code
          key={index}
          className="px-1.5 py-0.5 rounded text-xs font-mono bg-[#142924] text-[#84c2b5] border border-[#254c43]"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    if (part.startsWith('*') && part.endsWith('*')) {
      return (
        <em key={index} className="italic text-[#b5ddd4]">
          {part.slice(1, -1)}
        </em>
      );
    }
    return part;
  });
}

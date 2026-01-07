import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/cjs/styles/prism';

interface CodeBlockProps {
  code: string;
  language?: string;
}

export default function CodeBlock({ code, language = 'bash' }: CodeBlockProps) {
  return (
    <div className="rounded-lg overflow-hidden border border-[#333] my-5">
      {/* 상단 윈도우 바 (장식용) */}
      <div className="bg-[#252526] px-3 py-2 flex gap-1.5 items-center border-b border-[#1e1e1e]">
        <div className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]"></div>
        <div className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]"></div>
        <div className="w-2.5 h-2.5 rounded-full bg-[#27C93F]"></div>
        <span className="ml-2.5 font-sans text-xs text-[#888]">{language}</span>
      </div>

      {/* 실제 코드 영역 */}
      <SyntaxHighlighter
        language={language}
        style={vscDarkPlus}
        customStyle={{
          margin: 0,
          padding: '20px',
          background: '#1E1E1E',
          fontFamily: '"JetBrains Mono", monospace',
          fontSize: '14px',
          lineHeight: '1.5',
        }}
        showLineNumbers={true}
      >
        {code}
      </SyntaxHighlighter>
    </div>
  );
}


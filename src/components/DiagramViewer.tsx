import { useEffect, useRef } from 'react';
import mermaid from 'mermaid';

interface DiagramViewerProps {
  diagram: string;
  title?: string;
}

export default function DiagramViewer({ diagram, title }: DiagramViewerProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (ref.current) {
      mermaid.initialize({
        startOnLoad: false,
        theme: 'dark',
        securityLevel: 'loose',
        fontFamily: 'JetBrains Mono, monospace',
      });
      
      const id = `mermaid-${Math.random().toString(36).substring(2, 11)}`;
      
      mermaid.render(id, diagram).then((result) => {
        if (ref.current) {
          ref.current.innerHTML = result.svg;
        }
      }).catch((error) => {
        console.error('Mermaid rendering error:', error);
      });
    }
  }, [diagram]);

  return (
    <div className="w-full">
      {title && (
        <h3 className="text-lg font-mono text-accent mb-4">{title}</h3>
      )}
      <div
        ref={ref}
        className="bg-[#252526] rounded-lg p-4 border border-border overflow-x-auto"
      />
    </div>
  );
}


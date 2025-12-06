import React from 'react';

interface MarkdownDisplayProps {
  content: string;
}

// A simple custom renderer to avoid heavy dependencies while supporting the specific prompt format
const MarkdownDisplay: React.FC<MarkdownDisplayProps> = ({ content }) => {
  const lines = content.split('\n');
  
  return (
    <div className="space-y-4 text-slate-700 leading-relaxed">
      {lines.map((line, index) => {
        const trimmed = line.trim();
        
        // Horizontal Rule
        if (trimmed.startsWith('---')) {
          return <hr key={index} className="my-6 border-slate-200" />;
        }
        
        // H3 Headers (###)
        if (trimmed.startsWith('###')) {
          const text = trimmed.replace(/^###\s*/, '');
          // Specific styling for the section headers
          let icon = '';
          let colorClass = 'text-slate-800';
          
          if (text.includes('深度解析')) {
            colorClass = 'text-indigo-600';
          } else if (text.includes('建议回复')) {
             colorClass = 'text-emerald-600';
          } else if (text.includes('专家点评')) {
             colorClass = 'text-amber-600';
          }

          return (
            <h3 key={index} className={`text-xl font-bold mt-6 mb-3 ${colorClass}`}>
              {text}
            </h3>
          );
        }

        // Bullet points (*)
        if (trimmed.startsWith('*')) {
          // Check for bold key-value pairs like **Key**: Value
          const content = trimmed.substring(1).trim();
          const parts = content.split('：');
          if (parts.length > 1 && parts[0].startsWith('**') && parts[0].endsWith('**')) {
             const label = parts[0].replace(/\*\*/g, '');
             const value = parts.slice(1).join('：');
             return (
               <div key={index} className="flex gap-2 ml-4 mb-2">
                 <span className="font-bold text-slate-900 shrink-0">• {label}：</span>
                 <span>{value}</span>
               </div>
             );
          }
          return <li key={index} className="ml-5 list-disc mb-1">{content}</li>;
        }

        // Blockquotes (>)
        if (trimmed.startsWith('>')) {
          const quoteText = trimmed.replace(/^>\s*/, '').replace(/^"/, '').replace(/"$/, '');
          return (
            <div key={index} className="bg-slate-100 border-l-4 border-indigo-400 p-4 rounded-r-lg my-3 italic text-slate-800 relative">
               <span className="text-indigo-200 absolute top-0 left-1 text-2xl">“</span>
               <span className="relative z-10 px-2">{quoteText}</span>
            </div>
          );
        }

        // Parenthetical notes (e.g., (适合...))
        if (trimmed.startsWith('(') && trimmed.endsWith(')')) {
            return <p key={index} className="text-sm text-slate-500 mb-2 ml-1">{trimmed}</p>;
        }

        // Empty lines
        if (trimmed === '') {
            return <div key={index} className="h-2"></div>;
        }

        // Regular text
        return <p key={index} className="mb-1">{line}</p>;
      })}
    </div>
  );
};

export default MarkdownDisplay;

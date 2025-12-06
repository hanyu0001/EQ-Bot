import React, { useState } from 'react';
import { MessageCircle, Info, Sparkles } from 'lucide-react';
import { Scenario } from './types';
import InputSection from './components/InputSection';
import MarkdownDisplay from './components/MarkdownDisplay';
import { generateHighEqReply } from './services/geminiService';

const App: React.FC = () => {
  const [inputText, setInputText] = useState('');
  const [scenario, setScenario] = useState<Scenario>(Scenario.WORKPLACE);
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async () => {
    if (!inputText.trim()) return;

    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await generateHighEqReply(inputText, scenario);
      setResult(response);
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row max-w-7xl mx-auto">
      {/* Sidebar - Settings & Info (Simulated sidebar as per request, but focused on Info) */}
      <aside className="w-full md:w-80 bg-white border-r border-slate-200 md:min-h-screen p-6 flex flex-col gap-6 order-2 md:order-1">
        <div className="flex items-center gap-3 pb-6 border-b border-slate-100">
          <div className="p-2 bg-indigo-100 rounded-lg">
            <MessageCircle className="w-6 h-6 text-indigo-600" />
          </div>
          <div>
            <h1 className="font-bold text-slate-900 text-lg leading-tight">高情商嘴替</h1>
            <p className="text-xs text-slate-500 font-medium">AI 沟通教练</p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="p-4 bg-violet-50 rounded-xl border border-violet-100">
            <h3 className="flex items-center gap-2 font-semibold text-violet-800 mb-2 text-sm">
              <Sparkles className="w-4 h-4" />
              功能介绍
            </h3>
            <p className="text-xs text-violet-700 leading-relaxed">
              输入对方的话，选择场景，AI 将分析潜在情绪，并为您生成三种不同风格的高情商回复。
            </p>
          </div>

          <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
            <h3 className="flex items-center gap-2 font-semibold text-slate-700 mb-2 text-sm">
              <Info className="w-4 h-4" />
              使用说明
            </h3>
            <ul className="text-xs text-slate-600 space-y-2 list-disc pl-4">
              <li>输入内容越具体，分析越准确。</li>
              <li>职场场景会偏向专业与防御。</li>
              <li>恋爱场景注重情绪价值。</li>
            </ul>
          </div>
        </div>
        
        <div className="mt-auto pt-6 text-center">
             <span className="inline-block px-3 py-1 bg-green-100 text-green-700 text-xs font-semibold rounded-full border border-green-200">
                System Online
             </span>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-8 lg:p-12 overflow-y-auto order-1 md:order-2 bg-slate-50">
        <div className="max-w-3xl mx-auto space-y-8">
          
          <div className="text-center md:text-left mb-8">
            <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-violet-600 inline-block">
              让每一次沟通都得体
            </h2>
            <p className="text-slate-500 mt-2">
              Deep analysis of subtext & strategic response generation.
            </p>
          </div>

          <InputSection
            inputText={inputText}
            setInputText={setInputText}
            scenario={scenario}
            setScenario={setScenario}
            onSubmit={handleSubmit}
            isLoading={isLoading}
          />

          {error && (
            <div className="p-4 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm">
              🚨 {error}
            </div>
          )}

          {result && (
            <div className="animate-fade-in-up">
              <div className="bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden">
                <div className="bg-gradient-to-r from-indigo-50 to-white px-6 py-4 border-b border-indigo-100 flex items-center justify-between">
                  <h3 className="font-bold text-indigo-900 flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-indigo-500" />
                    AI 分析结果
                  </h3>
                  <span className="text-xs font-mono text-indigo-400">Gemini-2.5-Flash</span>
                </div>
                <div className="p-6 md:p-8">
                  <MarkdownDisplay content={result} />
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default App;

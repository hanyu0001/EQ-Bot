import React from 'react';
import { Send, MessageSquare, Briefcase, Heart, Users, User, Globe } from 'lucide-react';
import { Scenario } from '../types';
import { SCENARIO_OPTIONS } from '../constants';

interface InputSectionProps {
  inputText: string;
  setInputText: (text: string) => void;
  scenario: Scenario;
  setScenario: (s: Scenario) => void;
  onSubmit: () => void;
  isLoading: boolean;
}

const InputSection: React.FC<InputSectionProps> = ({
  inputText,
  setInputText,
  scenario,
  setScenario,
  onSubmit,
  isLoading
}) => {
  
  const getIconForScenario = (s: Scenario) => {
    switch (s) {
      case Scenario.WORKPLACE: return <Briefcase className="w-4 h-4" />;
      case Scenario.DATING: return <Heart className="w-4 h-4" />;
      case Scenario.RELATIVES: return <Users className="w-4 h-4" />;
      case Scenario.FRIEND: return <Users className="w-4 h-4" />;
      case Scenario.STRANGER: return <User className="w-4 h-4" />;
      default: return <Globe className="w-4 h-4" />;
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-slate-100 p-6 md:p-8">
      <div className="mb-6">
        <label className="block text-sm font-semibold text-slate-700 mb-2">
          当前场景 / 关系
        </label>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {SCENARIO_OPTIONS.map((option) => (
            <button
              key={option.value}
              onClick={() => setScenario(option.value)}
              className={`flex items-center justify-center gap-2 px-4 py-3 rounded-lg border text-sm font-medium transition-all duration-200
                ${scenario === option.value
                  ? 'bg-indigo-50 border-indigo-500 text-indigo-700 ring-1 ring-indigo-500'
                  : 'bg-white border-slate-200 text-slate-600 hover:border-indigo-300 hover:bg-slate-50'
                }`}
            >
              {getIconForScenario(option.value)}
              {option.value}
            </button>
          ))}
        </div>
      </div>

      <div className="mb-6">
        <label className="block text-sm font-semibold text-slate-700 mb-2 flex items-center gap-2">
          <MessageSquare className="w-4 h-4 text-indigo-500" />
          对方说的话
        </label>
        <textarea
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="例如：老板说 '你最近工作是不是有点不在状态？' 或者 相亲对象说 '我觉得我们不太合适'..."
          className="w-full h-32 px-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none resize-none text-slate-700 placeholder:text-slate-400 transition-all"
        />
      </div>

      <button
        onClick={onSubmit}
        disabled={isLoading || !inputText.trim()}
        className={`w-full py-4 rounded-xl font-bold text-white shadow-md flex items-center justify-center gap-2 transition-all transform active:scale-[0.98]
          ${isLoading || !inputText.trim()
            ? 'bg-slate-300 cursor-not-allowed'
            : 'bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 hover:shadow-lg'
          }`}
      >
        {isLoading ? (
          <>
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            正在分析情绪与策略...
          </>
        ) : (
          <>
            <Send className="w-5 h-5" />
            ✨ 生成高情商回复
          </>
        )}
      </button>
    </div>
  );
};

export default InputSection;

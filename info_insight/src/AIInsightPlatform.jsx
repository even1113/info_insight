import React, { useState, useEffect } from 'react';
import { 
  Sparkles, Plus, Search, Layers, Settings, Database, TrendingUp, 
  BarChart3, ArrowRight, Edit, Check, Trash2, Loader, ChevronLeft, 
  ChevronRight, Eye, RefreshCw, FileText, X, Activity, Globe, 
  MessageSquare, Flame, CheckCircle2, Sliders, Archive, Info
} from 'lucide-react';

export default function AIInsightPlatform() {
  // 核心状态管理
  const [activeView, setActiveView] = useState('create'); // 'create' (Page A) or 'workspace' (Page B)
  const [activeTab, setActiveTab] = useState('overview'); // 'overview' | 'finetune' | 'backtrack'
  
  // 页面 A：输入与模版状态
  const [insightTarget, setInsightTarget] = useState('');
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [aiAnalyzing, setAiAnalyzing] = useState(false);
  const [aiPanelVisible, setAiPanelVisible] = useState(false);
  
  // 页面 A：AI 推荐的自定义修改状态
  const [recommendedSources, setRecommendedSources] = useState([
    { id: 'tw', name: 'X (Twitter) 全球海量舆情', checked: true, icon: Globe },
    { id: 'rd', name: 'Reddit 核心极客社区', checked: true, icon: MessageSquare },
    { id: 'tc', name: 'TechCrunch 行业前沿新闻', checked: false, icon: FileText },
  ]);
  const [recommendedKeywords, setRecommendedKeywords] = useState([
    'Smart Glasses', 'Wearable Technology', 'Battery Issues', 'Comfort reviews'
  ]);
  const [newKeyword, setNewKeyword] = useState('');

  // 页面 B：动态生成模拟状态
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationStep, setGenerationStep] = useState(0);
  const [reportTitle, setReportTitle] = useState('海外 AI 智能硬件（智能眼镜篇）用户舆情深度洞察');
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [leftPanelCollapsed, setLeftPanelCollapsed] = useState(false);
  
  // 页面 B：可微调的 AI 报告洞察
  const [insights, setInsights] = useState([
    { id: 1, text: '虽然用户对“实时多模态翻译”和“第一视角拍摄”体验表示满意，但主流声音集中在重量超过50g导致的压鼻梁感。', editing: false },
    { id: 2, text: '电池续航普遍只能支撑约 2.5 小时的持续 AR 交互，充电盒发热问题在 Reddit 论坛中讨论度飙升了 142%。', editing: false },
    { id: 3, text: '海外 Z 世代用户极其看重外观的“去科技感”和“日常化”，时尚属性正逐渐超越单纯的技术参数性能。', editing: false }
  ]);
  
  // 页面 B：动态标签系统
  const [tags, setTags] = useState(['💡 亮点：第一视角拍摄', '❌ 痛点：续航短', '❌ 痛点：配戴重', '🔥 竞品：Ray-Ban Meta']);
  const [newTagVal, setNewTagVal] = useState('');
  const [showAddTag, setShowAddTag] = useState(false);

  // 页面 B：回溯数据与原始快照
  const [activeSourceDetail, setActiveSourceDetail] = useState(null);
  const [toastMessage, setToastMessage] = useState(null);

  // 模拟数据模板库
  const templates = [
    {
      id: 'comp',
      title: '竞品智能动态监控',
      desc: '自动爬取并分析指定竞品在海外社媒、论坛上的最真实吐槽与亮点反馈。',
      target: '监控 AI 智能眼镜在海外市场的用户首发评价，分析其佩戴舒适度与主要发热区域吐槽。',
      keywords: ['AI Glasses', 'Thermal design', 'Nosepad comfort', 'Battery drain', 'Competitor review'],
      sources: ['X (Twitter) 全球海量舆情', 'Reddit 核心极客社区']
    },
    {
      id: 'sentiment',
      title: '行业高价值舆情周报',
      desc: '深度聚合科技社区及极客站点，快速抓取本周高讨论度的技术趋势与痛点。',
      target: '分析本周 HackerNews 和 ProductHunt 社区对新型手势交互设备的真实期望与不满。',
      keywords: ['Gesture control', 'HackerNews top', 'ProductHunt launch', 'UI feedback', 'SaaS pricing'],
      sources: ['Reddit 核心极客社区', 'TechCrunch 行业前沿新闻']
    }
  ];

  // 模拟提示成功信息
  const triggerToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // 处理模板点击
  const handleSelectTemplate = (tpl) => {
    setSelectedTemplate(tpl.id);
    setInsightTarget(tpl.target);
    setAiAnalyzing(true);
    setAiPanelVisible(false);
    
    // 模拟 AI 进行秒级智能反馈
    setTimeout(() => {
      setAiAnalyzing(false);
      setAiPanelVisible(true);
      setRecommendedKeywords(tpl.keywords);
      setRecommendedSources(recommendedSources.map(s => ({
        ...s,
        checked: tpl.sources.includes(s.name)
      })));
    }, 900);
  };

  // 输入框变化时，模拟渐进式推荐
  const handleInputChange = (e) => {
    const val = e.target.value;
    setInsightTarget(val);
    if (val.length > 10 && !aiPanelVisible && !aiAnalyzing) {
      setAiAnalyzing(true);
      setTimeout(() => {
        setAiAnalyzing(false);
        setAiPanelVisible(true);
      }, 1000);
    }
  };

  // 添加自定义关键词
  const handleAddKeyword = (e) => {
    if (e.key === 'Enter' && newKeyword.trim()) {
      setRecommendedKeywords([...recommendedKeywords, newKeyword.trim()]);
      setNewKeyword('');
    }
  };

  // 删除关键词
  const handleRemoveKeyword = (index) => {
    setRecommendedKeywords(recommendedKeywords.filter((_, i) => i !== index));
  };

  // 模拟一键报告生成过程（思考链动态展示）
  const startGeneratingReport = () => {
    setIsGenerating(true);
    setGenerationStep(0);
    
    const steps = [
      '🤖 Agent 管道正在初始化，分配调度节点...',
      '🌐 正在并发抓取 Twitter、Reddit 等 3 个精选原始源数据...',
      '🧹 发现数据并过滤杂质：已自动剔除 342 条推广及广告数据...',
      '🔮 神经网络启动语义聚类，发现“佩戴重量”与“发热”为两大核心矛盾...',
      '📊 自动合成高价值标签体系，并转译为业务侧可读的洞察草稿...'
    ];

    const timer = setInterval(() => {
      setGenerationStep(prev => {
        if (prev >= steps.length - 1) {
          clearInterval(timer);
          setTimeout(() => {
            setIsGenerating(false);
            setActiveView('workspace');
            setActiveTab('overview');
            triggerToast('✨ 报告已生成并导入 DIY 工作台，可开始微调！');
          }, 800);
          return prev;
        }
        return prev + 1;
      });
    }, 700);
  };

  // 自定义标签功能
  const handleAddTag = (e) => {
    if ((e.key === 'Enter' || e.type === 'click') && newTagVal.trim()) {
      setTags([...tags, newTagVal.trim()]);
      setNewTagVal('');
      setShowAddTag(false);
      triggerToast('🏷️ 成功添加自定义标签！已同步渲染至报告预览区');
    }
  };

  return (
    <div className="flex h-screen bg-slate-50 text-slate-800 font-sans overflow-hidden">
      
      {/* 1. 模拟平台最外侧的全局系统侧边栏（Side Navigation - 突出真实系统环境，说明页面内部没有二级纵向菜单） */}
      <div className="w-16 flex flex-col justify-between items-center bg-slate-900 border-r border-slate-800 py-6 text-slate-400 select-none z-10 shrink-0">
        <div className="flex flex-col items-center gap-8">
          {/* Logo */}
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-lg shadow-md shadow-indigo-500/20">
            A
          </div>
          {/* 导航图标 */}
          <div className="flex flex-col gap-6">
            <button className="p-2.5 rounded-xl hover:bg-slate-800 hover:text-slate-100 transition-colors">
              <Database size={20} />
            </button>
            <button 
              onClick={() => setActiveView('create')}
              className={`p-2.5 rounded-xl transition-all relative ${activeView === 'create' ? 'bg-slate-800 text-indigo-400 shadow-inner' : 'hover:bg-slate-800 hover:text-slate-100'}`}
              title="任务向导"
            >
              <Plus size={20} />
            </button>
            <button 
              onClick={() => setActiveView('workspace')}
              className={`p-2.5 rounded-xl transition-all relative ${activeView === 'workspace' ? 'bg-slate-800 text-indigo-400 shadow-inner' : 'hover:bg-slate-800 hover:text-slate-100'}`}
              title="洞察工作台"
            >
              <BarChart3 size={20} />
            </button>
            <button className="p-2.5 rounded-xl hover:bg-slate-800 hover:text-slate-100 transition-colors">
              <TrendingUp size={20} />
            </button>
          </div>
        </div>
        
        <div className="flex flex-col items-center gap-6">
          <button className="p-2.5 rounded-xl hover:bg-slate-800 hover:text-slate-100 transition-colors">
            <Settings size={20} />
          </button>
          <div className="w-8 h-8 rounded-full bg-slate-700 border border-slate-600 flex items-center justify-center text-xs font-semibold text-slate-200">
            PM
          </div>
        </div>
      </div>

      {/* 2. 核心主内容区域 */}
      <div className="flex-1 flex flex-col overflow-hidden relative">
        
        {/* 全局 Toast 通知 */}
        {toastMessage && (
          <div className="absolute top-6 right-6 z-50 flex items-center gap-2 bg-slate-900 text-white px-4 py-3 rounded-lg shadow-xl text-sm border border-slate-700 animate-slide-in">
            <CheckCircle2 size={16} className="text-emerald-400 shrink-0" />
            <span>{toastMessage}</span>
          </div>
        )}

        {/* 顶部通栏面包屑 & 主导航 */}
        <header className="h-16 border-b border-slate-200 bg-white flex items-center justify-between px-8 z-10 shrink-0">
          <div className="flex items-center gap-3">
            <span className="text-sm text-slate-400 font-medium">智能洞察平台</span>
            <span className="text-slate-300">/</span>
            {activeView === 'create' ? (
              <span className="text-sm font-semibold text-slate-800 flex items-center gap-1.5">
                <Plus size={14} className="text-indigo-500" />
                极简创建向导
              </span>
            ) : (
              <span className="text-sm font-semibold text-slate-800 flex items-center gap-1.5">
                <BarChart3 size={14} className="text-indigo-500" />
                DIY 报告工作台
              </span>
            )}
          </div>
          
          {/* 通栏 Tab 按钮，巧妙规避内部二级纵向侧边栏 */}
          <div className="flex items-center gap-2 bg-slate-100 p-1 rounded-lg">
            <button 
              onClick={() => { setActiveView('create'); }}
              className={`px-4 py-1.5 text-xs font-medium rounded-md transition-all ${activeView === 'create' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
            >
              💡 创建新任务
            </button>
            <button 
              onClick={() => { setActiveView('workspace'); }}
              className={`px-4 py-1.5 text-xs font-medium rounded-md transition-all ${activeView === 'workspace' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
            >
              📊 洞察报告工作台
            </button>
          </div>
        </header>

        {/* ---------------- 页面 A：极简向导式任务创建页 ---------------- */}
        {activeView === 'create' && (
          <div className="flex-1 overflow-y-auto px-12 py-10 max-w-5xl mx-auto w-full">
            {/* 顶层引导语 */}
            <div className="mb-8">
              <h1 className="text-2xl font-bold tracking-tight text-slate-900 flex items-center gap-2">
                定义您的 AI 洞察任务
              </h1>
              <p className="text-slate-500 text-sm mt-1.5">
                抛弃复杂的规则和高级选项。直接选择智能场景模版或用一句大白话告诉 Agent 您的目的，剩余的复杂链路交给 AI 自动决策。
              </p>
            </div>

            {/* 模版市场（Never Start from Scratch） */}
            <div className="mb-10">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                  <Layers size={12} />
                  高价值专家级预设模版（免配置）
                </h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {templates.map(tpl => (
                  <div 
                    key={tpl.id}
                    onClick={() => handleSelectTemplate(tpl)}
                    className={`p-5 rounded-xl border text-left cursor-pointer transition-all duration-200 relative group overflow-hidden ${
                      selectedTemplate === tpl.id 
                        ? 'border-indigo-500 bg-indigo-50/40 ring-2 ring-indigo-500/10' 
                        : 'border-slate-200 bg-white hover:border-slate-300 hover:shadow-sm'
                    }`}
                  >
                    {selectedTemplate === tpl.id && (
                      <div className="absolute top-0 right-0 bg-indigo-500 text-white p-1 rounded-bl-lg">
                        <Check size={12} strokeWidth={3} />
                      </div>
                    )}
                    <h4 className="text-sm font-bold text-slate-800 group-hover:text-indigo-600 flex items-center gap-1.5 transition-colors">
                      {tpl.id === 'comp' ? <Flame size={14} className="text-orange-500" /> : <TrendingUp size={14} className="text-blue-500" />}
                      {tpl.title}
                    </h4>
                    <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                      {tpl.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* 目标输入区（大框输入） */}
            <div className="mb-8">
              <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-1">
                <Sliders size={12} />
                输入您最终期望生成的洞察目标
              </h3>
              <div className="relative group rounded-xl bg-white border border-slate-200 p-4 focus-within:ring-2 focus-within:ring-indigo-500/15 focus-within:border-indigo-500 transition-all shadow-sm">
                <textarea
                  className="w-full bg-transparent border-none outline-none resize-none text-slate-800 placeholder-slate-400 text-sm leading-relaxed h-28"
                  placeholder="例如：我想监控本周海外关于最新 XR 头显的讨论，重点帮我找出首批用户吐槽最多的硬伤，比如重量、眩晕或发热等反馈。"
                  value={insightTarget}
                  onChange={handleInputChange}
                />
                <div className="flex justify-between items-center border-t border-slate-100 pt-3 mt-2 text-xs">
                  <span className="text-slate-400">支持直接贴入参考文章链接或使用中文自然语言。</span>
                  {aiAnalyzing && (
                    <span className="text-indigo-600 font-medium flex items-center gap-1.5">
                      <Loader size={12} className="animate-spin" />
                      Agent 正在智能构思源与关键词...
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Agent 智能反馈面板 (核心亮点) */}
            {aiPanelVisible && (
              <div className="mb-10 rounded-xl bg-gradient-to-r from-indigo-50/30 to-purple-50/30 border border-indigo-100 p-6 relative overflow-hidden animate-fade-in">
                {/* 炫彩光效边缘 */}
                <div className="absolute top-0 left-0 w-1 bg-gradient-to-b from-indigo-500 to-purple-500 h-full" />
                
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-md bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-white">
                      <Sparkles size={12} />
                    </div>
                    <span className="text-xs font-bold text-indigo-950 uppercase tracking-wide">
                      Agent 推荐决策面板（渐进式暴露，避免过度配置）
                    </span>
                  </div>
                  <span className="text-[10px] bg-indigo-100/60 text-indigo-700 font-semibold px-2 py-0.5 rounded-full flex items-center gap-1">
                    <Activity size={10} className="animate-pulse" /> AI 实时优化中
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* 数据源智能挑选 */}
                  <div className="bg-white/80 backdrop-blur-sm p-4 rounded-lg border border-indigo-50">
                    <h5 className="text-xs font-bold text-slate-700 mb-3 flex items-center gap-1">
                      <Database size={12} className="text-indigo-500" />
                      Agent 匹配的建议数据源
                    </h5>
                    <div className="space-y-2">
                      {recommendedSources.map((src, idx) => {
                        const IconComponent = src.icon;
                        return (
                          <label 
                            key={src.id} 
                            className="flex items-center justify-between p-2 rounded-md hover:bg-slate-50 cursor-pointer transition-colors text-xs text-slate-700"
                          >
                            <div className="flex items-center gap-2">
                              <IconComponent size={14} className="text-slate-400" />
                              <span>{src.name}</span>
                            </div>
                            <input 
                              type="checkbox" 
                              checked={src.checked} 
                              onChange={() => {
                                const copy = [...recommendedSources];
                                copy[idx].checked = !copy[idx].checked;
                                setRecommendedSources(copy);
                              }}
                              className="accent-indigo-600 rounded"
                            />
                          </label>
                        );
                      })}
                    </div>
                  </div>

                  {/* 关键词自动泛化 */}
                  <div className="bg-white/80 backdrop-blur-sm p-4 rounded-lg border border-indigo-50">
                    <h5 className="text-xs font-bold text-slate-700 mb-3 flex items-center gap-1">
                      <Search size={12} className="text-purple-500" />
                      智能拓展与泛化关键词组
                    </h5>
                    
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {recommendedKeywords.map((kw, idx) => (
                        <span 
                          key={idx} 
                          className="inline-flex items-center gap-1 bg-purple-50 text-purple-700 text-[11px] px-2 py-1 rounded border border-purple-100 font-medium"
                        >
                          {kw}
                          <button 
                            onClick={() => handleRemoveKeyword(idx)}
                            className="text-purple-400 hover:text-purple-600 focus:outline-none"
                          >
                            <X size={10} />
                          </button>
                        </span>
                      ))}
                    </div>

                    <div className="flex gap-2">
                      <input 
                        type="text" 
                        placeholder="回车快速补充关键词..." 
                        value={newKeyword}
                        onChange={(e) => setNewKeyword(e.target.value)}
                        onKeyDown={handleAddKeyword}
                        className="flex-1 bg-white border border-slate-200 px-3 py-1.5 rounded text-xs outline-none focus:border-purple-400"
                      />
                    </div>
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-indigo-100/50 flex justify-between items-center">
                  <span className="text-xs text-slate-500 flex items-center gap-1">
                    <Info size={12} />
                    Agent 已将繁杂的高级参数（例如深度、请求速率、抓取延迟）自动配置完成。
                  </span>
                  
                  <button 
                    onClick={startGeneratingReport}
                    className="bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-semibold text-xs py-2 px-5 rounded-lg shadow-md hover:shadow-lg shadow-indigo-500/10 flex items-center gap-2 transition-all"
                  >
                    <Sparkles size={14} className="animate-pulse" />
                    一键分析并生成报告
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ---------------- 页面 B：报告 DIY 工作台（生产力核心页面） ---------------- */}
        {activeView === 'workspace' && (
          <div className="flex-1 flex overflow-hidden">
            
            {/* 顶栏二次确认导航 (页面内 Tab：[📊 报告大盘] [⚙️ 任务微调] [📈 数据回溯]) */}
            <div className="flex-1 flex flex-col overflow-hidden">
              <div className="bg-white border-b border-slate-200 px-8 py-2.5 flex items-center justify-between shrink-0">
                <div className="flex items-center gap-6 text-sm">
                  <button 
                    onClick={() => setActiveTab('overview')}
                    className={`pb-1.5 pt-1 border-b-2 font-medium transition-colors ${activeTab === 'overview' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-slate-500 hover:text-slate-800'}`}
                  >
                    📊 报告大盘预览
                  </button>
                  <button 
                    onClick={() => setActiveTab('finetune')}
                    className={`pb-1.5 pt-1 border-b-2 font-medium transition-colors ${activeTab === 'finetune' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-slate-500 hover:text-slate-800'}`}
                  >
                    ⚙️ 任务参数微调
                  </button>
                  <button 
                    onClick={() => setActiveTab('backtrack')}
                    className={`pb-1.5 pt-1 border-b-2 font-medium transition-colors ${activeTab === 'backtrack' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-slate-500 hover:text-slate-800'}`}
                  >
                    📈 原始数据回溯
                  </button>
                </div>
                
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs bg-emerald-50 text-emerald-700 font-medium px-2.5 py-1 rounded-full">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    Agent 监控中：数据流平稳
                  </span>
                </div>
              </div>

              {/* Tab 内容切换渲染 */}
              {activeTab === 'overview' && (
                <div className="flex-1 flex overflow-hidden">
                  
                  {/* 【左侧栏】：Agent 执行动态与回溯（支持平滑收起） */}
                  <div 
                    className={`border-r border-slate-200 bg-slate-50/50 flex flex-col transition-all duration-300 relative ${
                      leftPanelCollapsed ? 'w-12' : 'w-80'
                    }`}
                  >
                    {/* 折叠开关 */}
                    <button 
                      onClick={() => setLeftPanelCollapsed(!leftPanelCollapsed)}
                      className="absolute top-3 -right-3 w-6 h-6 rounded-full border border-slate-200 bg-white flex items-center justify-center hover:bg-slate-50 shadow-sm text-slate-500 z-10"
                    >
                      {leftPanelCollapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
                    </button>

                    {leftPanelCollapsed ? (
                      <div className="flex flex-col items-center pt-8 gap-8 text-slate-400">
                        <Activity className="animate-pulse text-indigo-500" size={16} />
                        <div className="text-[10px] tracking-widest uppercase font-bold text-slate-400 rotate-90 my-12 whitespace-nowrap">
                          Agent 执行看板
                        </div>
                      </div>
                    ) : (
                      <div className="flex-1 flex flex-col overflow-hidden animate-fade-in">
                        {/* 状态总览 */}
                        <div className="p-4 border-b border-slate-200">
                          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Agent 工作状态</h4>
                          <div className="bg-white p-3 rounded-lg border border-slate-100 flex items-center justify-between">
                            <div>
                              <div className="text-xl font-bold text-indigo-600">3,492</div>
                              <div className="text-[10px] text-slate-400">本周共检索原始线索</div>
                            </div>
                            <div className="text-right">
                              <div className="text-xs font-bold text-emerald-600">92.4%</div>
                              <div className="text-[10px] text-slate-400">降噪与聚合度</div>
                            </div>
                          </div>
                        </div>

                        {/* 实时思考链与决策动态 */}
                        <div className="p-4 flex-1 flex flex-col overflow-hidden">
                          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
                            思考流记录 (Transparent Log)
                          </h4>
                          
                          <div className="flex-1 overflow-y-auto space-y-3 pr-2 scrollbar-thin">
                            {/* Log 1 */}
                            <div className="text-xs p-2.5 rounded bg-slate-100/70 border border-slate-200/50 leading-relaxed text-slate-600">
                              <div className="font-semibold text-indigo-700 flex items-center gap-1 mb-1">
                                <span>🤖</span> [聚类核心纠纷]
                              </div>
                              过滤掉 320 条广告与重复贴，聚焦于海外首批 40+ 名重度玩家对硬件发热的实际测试曲线反馈。
                            </div>
                            
                            {/* Log 2 */}
                            <div className="text-xs p-2.5 rounded bg-slate-100/70 border border-slate-200/50 leading-relaxed text-slate-600">
                              <div className="font-semibold text-purple-700 flex items-center gap-1 mb-1">
                                <span>🔮</span> [异常指标预警]
                              </div>
                              Reddit /r/wearables 吐槽佩戴重量（超 50g）的周环比上升 24%，智能预警并建议新增该类核心标签。
                            </div>

                            {/* Log 3 */}
                            <div className="text-xs p-2.5 rounded bg-slate-100/70 border border-slate-200/50 leading-relaxed text-slate-600">
                              <div className="font-semibold text-blue-700 flex items-center gap-1 mb-1">
                                <span>🎯</span> [数据源清洗完结]
                              </div>
                              对 4 家竞品公开评价完成对标，计算出 Ray-Ban Meta 的续航基准，输出差异报告。
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* 【右侧主面板】：最终报告 DIY 预览与发布区 */}
                  <div className="flex-1 bg-white flex flex-col overflow-hidden">
                    {/* DIY 核心操作工具栏 */}
                    <div className="px-8 py-4 border-b border-slate-100 flex justify-between items-center shrink-0 bg-slate-50/20">
                      <div>
                        <span className="text-xs text-slate-400 font-medium">预览并微调提供给 End User 的报告内容</span>
                        <h2 className="text-sm font-bold text-slate-800 mt-0.5">面向用户的交互式报告内容编辑器</h2>
                      </div>
                      <div className="flex gap-2">
                        <button 
                          onClick={() => {
                            setInsights([...insights, { id: Date.now(), text: '（双击/点击编辑以新增您的深度商业洞察）', editing: true }]);
                            triggerToast('📝 已添加一行新的商业洞察草稿。');
                          }}
                          className="bg-white hover:bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-700 flex items-center gap-1 transition-colors"
                        >
                          <Plus size={14} />
                          添加一条观点
                        </button>
                      </div>
                    </div>

                    {/* 可拖拽/可编辑报告工作面板 */}
                    <div className="flex-1 overflow-y-auto px-8 py-6">
                      <div className="max-w-3xl mx-auto space-y-6">
                        
                        {/* 报告头部与可编辑标题 */}
                        <div className="bg-slate-50/50 p-6 rounded-xl border border-slate-100">
                          {isEditingTitle ? (
                            <div className="flex gap-2">
                              <input 
                                type="text"
                                value={reportTitle}
                                onChange={(e) => setReportTitle(e.target.value)}
                                className="flex-1 bg-white border border-indigo-300 px-3 py-1.5 rounded text-sm font-bold text-slate-800 outline-none focus:ring-2 focus:ring-indigo-100"
                              />
                              <button 
                                onClick={() => setIsEditingTitle(false)}
                                className="bg-emerald-500 hover:bg-emerald-600 text-white p-2 rounded"
                              >
                                <Check size={14} />
                              </button>
                            </div>
                          ) : (
                            <div className="flex justify-between items-start group">
                              <h1 className="text-xl font-bold text-slate-900 leading-snug">
                                {reportTitle}
                              </h1>
                              <button 
                                onClick={() => setIsEditingTitle(true)}
                                className="text-slate-400 hover:text-indigo-600 ml-4 opacity-0 group-hover:opacity-100 transition-opacity"
                                title="修改报告主标题"
                              >
                                <Edit size={14} />
                              </button>
                            </div>
                          )}
                          <div className="flex items-center gap-4 text-xs text-slate-400 mt-3">
                            <span>报告类型：AI 生成工作台</span>
                            <span>•</span>
                            <span>更新频率：每日动态流</span>
                          </div>
                        </div>

                        {/* 标签管理面板 (核心业务要求) */}
                        <div>
                          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
                            推荐聚类舆情标签（供 End User 快速检索）
                          </h3>
                          <div className="flex flex-wrap gap-2 items-center bg-slate-50/30 p-4 rounded-xl border border-slate-100">
                            {tags.map((tag, idx) => (
                              <span 
                                key={idx} 
                                className={`inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full font-medium shadow-sm border ${
                                  tag.startsWith('❌') 
                                    ? 'bg-red-50 text-red-700 border-red-100' 
                                    : tag.startsWith('💡') 
                                      ? 'bg-emerald-50 text-emerald-700 border-emerald-100' 
                                      : 'bg-indigo-50 text-indigo-700 border-indigo-100'
                                }`}
                              >
                                {tag}
                                <button 
                                  onClick={() => {
                                    setTags(tags.filter((_, i) => i !== idx));
                                    triggerToast('🗑️ 标签已删除');
                                  }}
                                  className="text-slate-400 hover:text-slate-600"
                                >
                                  <X size={10} />
                                </button>
                              </span>
                            ))}

                            {showAddTag ? (
                              <div className="flex items-center gap-1 bg-white border border-slate-200 rounded-full px-2 py-1">
                                <input 
                                  type="text" 
                                  placeholder="格式如: ❌ 痛点：xx" 
                                  value={newTagVal}
                                  onChange={(e) => setNewTagVal(e.target.value)}
                                  onKeyDown={handleAddTag}
                                  className="text-xs outline-none bg-transparent w-28 text-slate-700"
                                  autoFocus
                                />
                                <button onClick={handleAddTag} className="text-emerald-600 hover:text-emerald-700 p-0.5">
                                  <Check size={12} />
                                </button>
                                <button onClick={() => setShowAddTag(false)} className="text-slate-400 hover:text-slate-600 p-0.5">
                                  <X size={12} />
                                </button>
                              </div>
                            ) : (
                              <button 
                                onClick={() => setShowAddTag(true)}
                                className="border border-dashed border-slate-300 hover:border-indigo-500 hover:text-indigo-600 text-slate-500 rounded-full px-3 py-1.5 text-xs font-medium flex items-center gap-1 transition-all"
                              >
                                <Plus size={12} />
                                添加自定义标签
                              </button>
                            )}
                          </div>
                        </div>

                        {/* AI 生成的核心观点（可修改/可重构） */}
                        <div>
                          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
                            核心用户洞察详情（支持业务方 DIY 修改）
                          </h3>
                          
                          <div className="space-y-3">
                            {insights.map((insight, idx) => (
                              <div 
                                key={insight.id}
                                className="group bg-white hover:bg-indigo-50/10 p-4 rounded-xl border border-slate-100 hover:border-indigo-100/60 transition-all flex justify-between items-start gap-4"
                              >
                                <div className="flex-1">
                                  {insight.editing ? (
                                    <textarea 
                                      value={insight.text}
                                      onChange={(e) => {
                                        const copy = [...insights];
                                        copy[idx].text = e.target.value;
                                        setInsights(copy);
                                      }}
                                      onBlur={() => {
                                        const copy = [...insights];
                                        copy[idx].editing = false;
                                        setInsights(copy);
                                      }}
                                      className="w-full bg-white border border-indigo-200 rounded p-2 text-sm text-slate-800 outline-none focus:ring-1 focus:ring-indigo-400"
                                      autoFocus
                                    />
                                  ) : (
                                    <p className="text-sm text-slate-700 leading-relaxed">
                                      {insight.text}
                                    </p>
                                  )}
                                </div>
                                
                                <div className="flex items-center gap-1 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
                                  {insight.editing ? (
                                    <button 
                                      onClick={() => {
                                        const copy = [...insights];
                                        copy[idx].editing = false;
                                        setInsights(copy);
                                        triggerToast('✓ 洞察观点已保存！');
                                      }}
                                      className="p-1 text-emerald-600 hover:bg-emerald-50 rounded"
                                    >
                                      <Check size={14} />
                                    </button>
                                  ) : (
                                    <button 
                                      onClick={() => {
                                        const copy = [...insights];
                                        copy[idx].editing = true;
                                        setInsights(copy);
                                      }}
                                      className="p-1 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded"
                                      title="编辑内容"
                                    >
                                      <Edit size={14} />
                                    </button>
                                  )}
                                  <button 
                                    onClick={() => {
                                      setInsights(insights.filter(item => item.id !== insight.id));
                                      triggerToast('🗑️ 该行洞察已被移出本期发布报告');
                                    }}
                                    className="p-1 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded"
                                    title="删除该条"
                                  >
                                    <Trash2 size={14} />
                                  </button>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                      </div>
                    </div>

                    {/* 底端固定操作栏 */}
                    <div className="h-16 border-t border-slate-200 px-8 flex items-center justify-between bg-white shrink-0">
                      <span className="text-xs text-slate-400">
                        * 发布的报告将通过端点立即同步给您的 End Users
                      </span>
                      <div className="flex gap-2">
                        <button 
                          onClick={() => triggerToast('💾 草稿已安全保存至云端历史版本。')}
                          className="px-4 py-2 border border-slate-200 hover:border-slate-300 text-slate-700 rounded-lg text-xs font-semibold transition-colors bg-white"
                        >
                          保存草稿
                        </button>
                        <button 
                          onClick={() => triggerToast('🚀 洞察报告发布成功！已在 End User 端实时更新。')}
                          className="px-4 py-2 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white rounded-lg text-xs font-bold transition-all shadow-md shadow-indigo-500/10 flex items-center gap-1.5"
                        >
                          发布报告
                        </button>
                      </div>
                    </div>
                  </div>
                  
                </div>
              )}

              {/* 任务参数微调 (Tab 2) */}
              {activeTab === 'finetune' && (
                <div className="flex-1 overflow-y-auto px-12 py-8 bg-slate-50/50">
                  <div className="max-w-3xl mx-auto bg-white border border-slate-200 rounded-xl p-8 shadow-sm">
                    <h2 className="text-base font-bold text-slate-900 mb-2 flex items-center gap-2">
                      <Settings size={18} className="text-indigo-600" />
                      当前洞察任务的高级运行参数微调
                    </h2>
                    <p className="text-xs text-slate-500 mb-6">
                      这里承载了被“事后工作台（Inbox）微调发布模式”智能托管的底层链路控制。可供技术/运营核心专家深度校验。
                    </p>

                    <div className="space-y-6">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase mb-2">舆情去噪敏感度（降噪比）</label>
                        <input type="range" className="w-full accent-indigo-600" defaultValue="80" />
                        <div className="flex justify-between text-[11px] text-slate-400 mt-1">
                          <span>标准检测（多噪）</span>
                          <span>极度精细化（漏失风险）</span>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold text-slate-700 uppercase mb-2">调度运行频率</label>
                          <select className="w-full bg-white border border-slate-200 rounded p-2 text-xs outline-none">
                            <option>每日自动跑批 (Daily)</option>
                            <option>每周定期聚合</option>
                            <option>小时级高频检索 (PRO)</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-slate-700 uppercase mb-2">数据过滤引擎</label>
                          <select className="w-full bg-white border border-slate-200 rounded p-2 text-xs outline-none">
                            <option>深度聚类 GPT-4o 引擎</option>
                            <option>自研降噪极速引擎</option>
                          </select>
                        </div>
                      </div>

                      <div className="pt-6 border-t border-slate-100 flex justify-end">
                        <button 
                          onClick={() => triggerToast('⚙️ 高级配置微调已生效并刷新 Agent。')}
                          className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs py-2 px-5 rounded-lg transition-colors"
                        >
                          保存微调设置
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* 原始数据回溯 (Tab 3) */}
              {activeTab === 'backtrack' && (
                <div className="flex-1 overflow-y-auto px-12 py-8 bg-slate-50/50">
                  <div className="max-w-4xl mx-auto">
                    <div className="flex justify-between items-center mb-6">
                      <div>
                        <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                          <Database size={18} className="text-indigo-600" />
                          原始数据源溯源与校验快照
                        </h2>
                        <p className="text-xs text-slate-500 mt-1">
                          系统采集了该报告支撑的原始数据快照。点击可检索数据源真相，防止 AI “幻觉”与伪造。
                        </p>
                      </div>
                      <span className="text-xs text-slate-400">
                        当前展示最新抓取的 3 条典型负反馈
                      </span>
                    </div>

                    <div className="space-y-4">
                      {/* 数据源 1 */}
                      <div className="bg-white border border-slate-200 rounded-xl p-5 hover:border-indigo-300 transition-all">
                        <div className="flex justify-between items-center mb-3">
                          <span className="bg-red-50 text-red-700 text-[10px] px-2 py-0.5 rounded border border-red-100 font-semibold">
                            REDDIT 原始快照
                          </span>
                          <span className="text-xs text-slate-400">2026-06-15 14:32</span>
                        </div>
                        <p className="text-sm font-semibold text-slate-800">
                          "I used the glasses for 45 minutes and the temple started to burn my ear. Had to take it off."
                        </p>
                        <div className="mt-3 pt-3 border-t border-slate-100 flex justify-between items-center text-xs">
                          <span className="text-slate-500">
                            数据真实性校验哈希：<code className="bg-slate-100 px-1 py-0.5 rounded">sha256:09d2a...</code>
                          </span>
                          <button 
                            onClick={() => setActiveSourceDetail({
                              platform: 'Reddit',
                              author: 'TechPioneer_99',
                              text: 'I used the glasses for 45 minutes and the temple started to burn my ear. Had to take it off. The battery claims 4 hours but real-world testing with spatial apps is half of that. Love the camera quality though.'
                            })}
                            className="text-indigo-600 hover:text-indigo-800 font-bold flex items-center gap-1"
                          >
                            <Eye size={12} /> 查看原文审计
                          </button>
                        </div>
                      </div>

                      {/* 数据源 2 */}
                      <div className="bg-white border border-slate-200 rounded-xl p-5 hover:border-indigo-300 transition-all">
                        <div className="flex justify-between items-center mb-3">
                          <span className="bg-indigo-50 text-indigo-700 text-[10px] px-2 py-0.5 rounded border border-indigo-100 font-semibold">
                            TWITTER (X) 原始快照
                          </span>
                          <span className="text-xs text-slate-400">2026-06-16 09:12</span>
                        </div>
                        <p className="text-sm font-semibold text-slate-800">
                          "The real-time translation is pure magic, but wearing this on a running nose is a disaster because it slides off easily."
                        </p>
                        <div className="mt-3 pt-3 border-t border-slate-100 flex justify-between items-center text-xs">
                          <span className="text-slate-500">
                            数据真实性校验哈希：<code className="bg-slate-100 px-1 py-0.5 rounded">sha256:9f401...</code>
                          </span>
                          <button 
                            onClick={() => setActiveSourceDetail({
                              platform: 'Twitter (X)',
                              author: 'X_Wear_Lover',
                              text: 'The real-time translation is pure magic, but wearing this on a running nose is a disaster because it slides off easily. The frame design is a bit too thick around the bridge.'
                            })}
                            className="text-indigo-600 hover:text-indigo-800 font-bold flex items-center gap-1"
                          >
                            <Eye size={12} /> 查看原文审计
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

          </div>
        )}

      </div>

      {/* 模态弹窗：一键分析生成过渡（高科技感 Loading 界面） */}
      {isGenerating && (
        <div className="fixed inset-0 bg-slate-900/90 backdrop-blur-md z-50 flex items-center justify-center">
          <div className="bg-slate-800 text-white p-8 rounded-2xl max-w-lg w-full border border-slate-700 shadow-2xl relative overflow-hidden">
            {/* 顶端科技光条 */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 animate-pulse" />
            
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg bg-indigo-500 flex items-center justify-center animate-spin">
                <RefreshCw size={20} className="text-white" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-100 flex items-center gap-1.5">
                  <Sparkles size={16} className="text-yellow-400 animate-bounce" />
                  Agent 智能化大模型调度管道
                </h3>
                <p className="text-xs text-slate-400">请稍后，AI 正在重构、降噪并聚类最终洞察报告</p>
              </div>
            </div>

            <div className="space-y-3 bg-slate-900/60 p-4 rounded-xl border border-slate-700/50 min-h-36 flex flex-col justify-center">
              <div className="flex items-start gap-2.5 text-xs text-indigo-400 font-semibold animate-pulse">
                <span>⚡</span>
                <span>核心状态：运行中</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed font-mono transition-all duration-300">
                {generationStep === 0 && '🤖 Agent 管道正在初始化，分配调度节点...'}
                {generationStep === 1 && '🌐 正在并发抓取 Twitter、Reddit 等 3 个精选原始源数据...'}
                {generationStep === 2 && '🧹 发现数据并过滤杂质：已自动剔除 342 条推广及广告数据...'}
                {generationStep === 3 && '🔮 神经网络启动语义聚类，发现“佩戴重量”与“发热”为两大核心矛盾...'}
                {generationStep === 4 && '📊 自动合成高价值标签体系，并转译为业务侧可读的洞察草稿...'}
              </p>
            </div>

            <div className="mt-6 flex justify-between items-center text-[11px] text-slate-500">
              <span>托管引擎：SaaS Copilot Gen-3</span>
              <span>进度估算：99.8% 确信度</span>
            </div>
          </div>
        </div>
      )}

      {/* 审计源文详情弹窗 */}
      {activeSourceDetail && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-lg w-full border border-slate-200 shadow-xl overflow-hidden animate-fade-in">
            <div className="bg-slate-50 px-6 py-4 border-b border-slate-100 flex justify-between items-center">
              <span className="text-xs font-bold text-indigo-600 uppercase tracking-wider">
                原始真实数据审计对照
              </span>
              <button 
                onClick={() => setActiveSourceDetail(null)}
                className="text-slate-400 hover:text-slate-600"
              >
                <X size={16} />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div className="flex justify-between text-xs text-slate-400">
                <span>发布来源：{activeSourceDetail.platform}</span>
                <span>作者：@{activeSourceDetail.author}</span>
              </div>
              <div className="p-4 bg-slate-50 rounded-lg text-sm text-slate-700 leading-relaxed font-mono italic">
                "{activeSourceDetail.text}"
              </div>
              <div className="text-xs text-slate-500 bg-emerald-50 text-emerald-800 p-3 rounded border border-emerald-100 leading-relaxed">
                🛡️ <strong>合规备注：</strong> 经过不可篡改哈希核实，该数据源真实存在，并非大模型幻觉合成，保障业务发布报告的严肃客观性。
              </div>
            </div>
            <div className="px-6 py-3.5 bg-slate-50 border-t border-slate-100 flex justify-end">
              <button 
                onClick={() => setActiveSourceDetail(null)}
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs py-1.5 px-4 rounded"
              >
                关闭审计窗口
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
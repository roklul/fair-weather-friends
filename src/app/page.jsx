'use client';

import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import CowSvgMap from '../components/CowDiagram/CowSvgMap';
import PrimalDetailPanel from '../components/CowDiagram/PrimalDetailPanel';
import PorkSvgMap from '../components/CowDiagram/PorkSvgMap';
import PorkDetailPanel from '../components/CowDiagram/PorkDetailPanel';
import FishSvgMap from '../components/CowDiagram/FishSvgMap';
import FishDetailPanel from '../components/CowDiagram/FishDetailPanel';
import ChickenSvgMap from '../components/CowDiagram/ChickenSvgMap';
import ChickenDetailPanel from '../components/CowDiagram/ChickenDetailPanel';
import TasteWizard from '../components/Wizard/TasteWizard';
import Link from 'next/link';
import CutsLibrary from '../components/CutCard/CutsLibrary';
import WinePairingSection from '../components/WineSection/WinePairingSection';
import CocktailSection from '../components/CocktailSection/CocktailSection';
import CocktailModal from '../components/CocktailSection/CocktailModal';
import FullCutTable from '../components/DataTable/FullCutTable';
import FaqSection from '../components/Faq/FaqSection';
import Footer from '../components/Footer';
import CutModal from '../components/CutCard/CutModal';
import DemoDisclaimer from '../components/Compliance/DemoDisclaimer';
import { Compass, Sparkles, ArrowRight } from '../components/Icons';
import { useLanguage } from '../context/LanguageContext';

// 資料庫引入
import {
  PRIMAL_AREAS as BEEF_PRIMALS,
  BEEF_CUTS_DATA,
  WINE_PAIRING_PRINCIPLES as BEEF_WINE_PRINCIPLES,
  WIZARD_DATA as BEEF_WIZARD_DATA,
  FAQS_DATA as BEEF_FAQS
} from '../data/beefData';

import {
  PORK_PRIMAL_AREAS as PORK_PRIMALS,
  PORK_CUTS_DATA,
  PORK_WINE_PRINCIPLES,
  PORK_WIZARD_DATA,
  PORK_FAQS_DATA as PORK_FAQS
} from '../data/porkData';

import {
  CHICKEN_PRIMAL_AREAS as CHICKEN_PRIMALS,
  CHICKEN_CUTS_DATA,
  CHICKEN_WINE_PRINCIPLES,
  CHICKEN_WIZARD_DATA,
  CHICKEN_FAQS_DATA as CHICKEN_FAQS
} from '../data/chickenData';

import {
  FISH_PRIMAL_AREAS as FISH_PRIMALS,
  FISH_CUTS_DATA,
  FISH_WINE_PRINCIPLES,
  FISH_WIZARD_DATA,
  FISH_FAQS_DATA as FISH_FAQS
} from '../data/fishData';

export default function HomePage() {
  const [activeCategory, setActiveCategory] = useState('beef'); // 'beef' | 'pork' | 'chicken' | 'fish'
  const { currentLang, setCurrentLang, t } = useLanguage();

  const categoryTitle = t.categories[activeCategory]?.shortLabel || activeCategory;
  
  // 各品類選中之部位 ID
  const [selectedBeefPrimal, setSelectedBeefPrimal] = useState('rib');
  const [selectedPorkPrimal, setSelectedPorkPrimal] = useState('pork-shoulder');
  const [selectedChickenPrimal, setSelectedChickenPrimal] = useState('chicken-thigh');
  const [selectedFishPrimal, setSelectedFishPrimal] = useState('fish-dorsal');

  // Wizard 選項狀態 (受控狀態)
  const [beefTexture, setBeefTexture] = useState(BEEF_WIZARD_DATA.textures[0].id);
  const [beefCooking, setBeefCooking] = useState(BEEF_WIZARD_DATA.cookingMethods[0].id);

  const [porkTexture, setPorkTexture] = useState(PORK_WIZARD_DATA.textures[0].id);
  const [porkCooking, setPorkCooking] = useState(PORK_WIZARD_DATA.cookingMethods[0].id);

  const [chickenTexture, setChickenTexture] = useState(CHICKEN_WIZARD_DATA.textures[0].id);
  const [chickenCooking, setChickenCooking] = useState(CHICKEN_WIZARD_DATA.cookingMethods[0].id);

  const [fishTexture, setFishTexture] = useState(FISH_WIZARD_DATA.textures[0].id);
  const [fishCooking, setFishCooking] = useState(FISH_WIZARD_DATA.cookingMethods[0].id);

  // Modal 彈窗狀態
  const [activeModalCut, setActiveModalCut] = useState(null);
  const [activeModalCocktail, setActiveModalCocktail] = useState(null);

  // 當前品類資料映射
  const currentData = {
    beef: {
      title: categoryTitle,
      primals: BEEF_PRIMALS,
      cuts: BEEF_CUTS_DATA,
      winePrinciples: BEEF_WINE_PRINCIPLES,
      wizard: BEEF_WIZARD_DATA,
      faqs: BEEF_FAQS,
      activePrimal: selectedBeefPrimal,
      setActivePrimal: setSelectedBeefPrimal,
      selectedTexture: beefTexture,
      setSelectedTexture: setBeefTexture,
      selectedCooking: beefCooking,
      setSelectedCooking: setBeefCooking,
    },
    pork: {
      title: categoryTitle,
      primals: PORK_PRIMALS,
      cuts: PORK_CUTS_DATA,
      winePrinciples: PORK_WINE_PRINCIPLES,
      wizard: PORK_WIZARD_DATA,
      faqs: PORK_FAQS,
      activePrimal: selectedPorkPrimal,
      setActivePrimal: setSelectedPorkPrimal,
      selectedTexture: porkTexture,
      setSelectedTexture: setPorkTexture,
      selectedCooking: porkCooking,
      setSelectedCooking: setPorkCooking,
    },
    chicken: {
      title: categoryTitle,
      primals: CHICKEN_PRIMALS,
      cuts: CHICKEN_CUTS_DATA,
      winePrinciples: CHICKEN_WINE_PRINCIPLES,
      wizard: CHICKEN_WIZARD_DATA,
      faqs: CHICKEN_FAQS,
      activePrimal: selectedChickenPrimal,
      setActivePrimal: setSelectedChickenPrimal,
      selectedTexture: chickenTexture,
      setSelectedTexture: setChickenTexture,
      selectedCooking: chickenCooking,
      setSelectedCooking: setChickenCooking,
    },
    fish: {
      title: categoryTitle,
      primals: FISH_PRIMALS,
      cuts: FISH_CUTS_DATA,
      winePrinciples: FISH_WINE_PRINCIPLES,
      wizard: FISH_WIZARD_DATA,
      faqs: FISH_FAQS,
      activePrimal: selectedFishPrimal,
      setActivePrimal: setSelectedFishPrimal,
      selectedTexture: fishTexture,
      setSelectedTexture: setFishTexture,
      selectedCooking: fishCooking,
      setSelectedCooking: setFishCooking,
    }
  }[activeCategory];

  const [activeGuideTab, setActiveGuideTab] = useState('diagram'); // 'diagram' | 'wizard'

  // 監聽網址 hash 錨點以自動切換 Tab
  React.useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash;
      if (hash === '#diagram-section') {
        setActiveGuideTab('diagram');
      } else if (hash === '#wizard') {
        setActiveGuideTab('wizard');
      }
    };
    handleHash();
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  // 處理由名稱或 ID 開啟 Modal
  const handleOpenCutModalById = (cutId) => {
    const targetCut = currentData.cuts.find((c) => c.id === cutId);
    if (targetCut) {
      setActiveModalCut(targetCut);
    }
  };

  // 處理 Hero 快速意圖按鈕點擊（精確連動 Wizard 選項與滾動）
  const handleQuickFilter = (filter) => {
    if (filter.type === 'anchor') {
      if (filter.val === 'diagram-section') {
        setActiveGuideTab('diagram');
      } else if (filter.val === 'wizard') {
        setActiveGuideTab('wizard');
      }
      setTimeout(() => {
        const el = document.getElementById(filter.val) || document.getElementById('guide-section');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 50);
    } else if (filter.type === 'wizard') {
      setActiveGuideTab('wizard');
      if (filter.cookingId) {
        currentData.setSelectedCooking(filter.cookingId);
      }
      if (filter.textureId) {
        currentData.setSelectedTexture(filter.textureId);
      }
      setTimeout(() => {
        const wizardEl = document.getElementById('wizard') || document.getElementById('guide-section');
        if (wizardEl) wizardEl.scrollIntoView({ behavior: 'smooth' });
      }, 50);
    }
  };

  return (
    <div className="min-h-screen flex flex-col paper-texture">
      {/* 全站展示型免責與合規告示橫幅 */}
      <DemoDisclaimer currentLang={currentLang} />

      {/* 頂部導覽列 (含品類切換器與多語系選擇) */}
      <Navbar
        activeCategory={activeCategory}
        onSelectCategory={(cat) => {
          setActiveCategory(cat);
          setActiveModalCut(null);
        }}
        currentLang={currentLang}
        onSelectLang={setCurrentLang}
      />

      {/* 首屏 Hero */}
      <Hero
        activeCategory={activeCategory}
        onQuickFilter={handleQuickFilter}
        currentLang={currentLang}
      />

      {/* 肉品百科與決策中心 (Tab 整合精緻收納) */}
      <section id="guide-section" className="py-12 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        
        {/* 雙 Tab 切換控制列 */}
        <div className="flex flex-col items-center mb-8">
          <div className="inline-flex p-1.5 rounded-2xl bg-parchment-200 border border-parchment-300 shadow-inner max-w-md w-full sm:w-auto">
            <button
              onClick={() => setActiveGuideTab('diagram')}
              className={`flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                activeGuideTab === 'diagram'
                  ? 'bg-charcoal text-white shadow-md'
                  : 'text-charcoal-muted hover:text-charcoal hover:bg-parchment-100'
              }`}
            >
              <Compass className="w-4 h-4" />
              <span>{t.nav.tabDiagram || (currentLang === 'en' ? 'Anatomical Diagram Map' : currentLang === 'ja' ? '部位解剖図マップ' : '互動部位解剖地圖')}</span>
            </button>
            <button
              onClick={() => setActiveGuideTab('wizard')}
              className={`flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                activeGuideTab === 'wizard'
                  ? 'bg-beef-burgundy text-white shadow-md'
                  : 'text-charcoal-muted hover:text-charcoal hover:bg-parchment-100'
              }`}
            >
              <Sparkles className="w-4 h-4" />
              <span>{t.nav.tabWizard || (currentLang === 'en' ? 'Taste & Cooking Wizard' : currentLang === 'ja' ? '食感・調理診断ウィザード' : '口感與料理決策助手')}</span>
            </button>
          </div>
        </div>

        {/* Tab 1: 互動式部位解剖向量圖 */}
        {activeGuideTab === 'diagram' && (
          <div id="diagram-section" className="animate-fadeIn">
            <div className="text-center max-w-3xl mx-auto mb-8 space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 border border-amber-300 text-amber-900 text-xs font-semibold tracking-wider uppercase">
                <Compass className="w-3.5 h-3.5 text-amber-800" />
                <span>{t.anatomy.badge} · {currentData.title}</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-charcoal tracking-tight">
                {t.anatomy.title} ({currentData.title})
              </h2>
              <p className="text-charcoal-muted text-sm sm:text-base">
                {t.anatomy.subtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              {/* 左側向量地圖 (7 欄) */}
              <div className="lg:col-span-7 flex flex-col justify-center">
                {activeCategory === 'beef' && (
                  <CowSvgMap
                    selectedPrimalId={selectedBeefPrimal}
                    onSelectPrimal={(id) => setSelectedBeefPrimal(id)}
                    currentLang={currentLang}
                  />
                )}
                {activeCategory === 'pork' && (
                  <PorkSvgMap
                    selectedPrimalId={selectedPorkPrimal}
                    onSelectPrimal={(id) => setSelectedPorkPrimal(id)}
                    currentLang={currentLang}
                  />
                )}
                {activeCategory === 'chicken' && (
                  <ChickenSvgMap
                    selectedPrimalId={selectedChickenPrimal}
                    onSelectPrimal={(id) => setSelectedChickenPrimal(id)}
                    currentLang={currentLang}
                  />
                )}
                {activeCategory === 'fish' && (
                  <FishSvgMap
                    selectedPrimalId={selectedFishPrimal}
                    onSelectPrimal={(id) => setSelectedFishPrimal(id)}
                    currentLang={currentLang}
                  />
                )}
              </div>

              {/* 右側部位資訊面板 (5 欄) */}
              <div className="lg:col-span-5">
                {activeCategory === 'beef' && (
                  <PrimalDetailPanel
                    selectedPrimalId={selectedBeefPrimal}
                    onOpenCutModalById={handleOpenCutModalById}
                    currentLang={currentLang}
                  />
                )}
                {activeCategory === 'pork' && (
                  <PorkDetailPanel
                    selectedPrimalId={selectedPorkPrimal}
                    onOpenCutModalById={handleOpenCutModalById}
                    currentLang={currentLang}
                  />
                )}
                {activeCategory === 'chicken' && (
                  <ChickenDetailPanel
                    selectedPrimalId={selectedChickenPrimal}
                    onOpenCutModalById={handleOpenCutModalById}
                    currentLang={currentLang}
                  />
                )}
                {activeCategory === 'fish' && (
                  <FishDetailPanel
                    selectedPrimalId={selectedFishPrimal}
                    onOpenCutModalById={handleOpenCutModalById}
                    currentLang={currentLang}
                  />
                )}
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: 選肉決策助手小工具 */}
        {activeGuideTab === 'wizard' && (
          <div className="animate-fadeIn">
            <TasteWizard
              activeCategory={activeCategory}
              wizardData={currentData.wizard}
              cutsData={currentData.cuts}
              selectedTexture={currentData.selectedTexture}
              setSelectedTexture={currentData.setSelectedTexture}
              selectedCooking={currentData.selectedCooking}
              setSelectedCooking={currentData.setSelectedCooking}
              onOpenCutModal={(cut) => setActiveModalCut(cut)}
              onOpenCocktailModal={(cocktail) => setActiveModalCocktail(cocktail)}
              currentLang={currentLang}
            />
          </div>
        )}

      </section>

      {/* AI 侍酒師專屬快速入口橫幅卡片 (可一鍵連動當前品類至獨立工作台 /ai-sommelier) */}
      <section id="ai-sommelier" className="py-12 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-charcoal via-[#231518] to-charcoal border-2 border-beef-burgundy/40 shadow-xl p-8 sm:p-12 text-parchment-100 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-4 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-beef-burgundy/60 border border-amber-300/30 text-amber-200 text-xs font-semibold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>{t.nav.aiSommelier}</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-serif font-bold text-white tracking-tight leading-snug">
              {currentLang === 'en'
                ? `Custom Sommelier Consultation for ${currentData[activeCategory]?.title}`
                : currentLang === 'ja'
                ? `専属 AI ソムリエによる【${currentData[activeCategory]?.title}】ペアリング提案`
                : `為今晚的【${currentData[activeCategory]?.title}】呼叫 AI 侍酒師專屬搭配`}
            </h2>
            <p className="text-sm text-parchment-300 leading-relaxed font-sans">
              {currentLang === 'en'
                ? `Input guest count, occasion, and preferences to generate a Michelin-grade pairing report with exact temperature controls and flavor science.`
                : currentLang === 'ja'
                ? `人数、シーン、お好みのドリンク（ワイン・カクテル・地酒・ノンアル）を指定するだけで、科学的根拠に基づいたフルコース提案を即座に出力します。`
                : `依據用餐人數、聚餐情境（商務/約會/朋友）、烹調火候與飲品偏好，即時產生融合四大報告維度（部位推薦、熟度參數、經典調酒/在地名酒、零酒精特調）的專業侍酒解析。`}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2 text-xs text-amber-200/90 font-mono">
              {(currentLang === 'en'
                ? ['🥩 Recommended Cuts', '🔥 Heat Control', '🍸 Cocktails & Spirits', '🌱 0.0% Zero-Proof Guardrail']
                : currentLang === 'ja'
                ? ['🥩 おすすめ部位', '🔥 火入れ温度管理', '🍸 カクテルと銘酒', '🌱 0.0% ノンアル保護']
                : ['🥩 推薦部位', '🔥 火候溫控', '🍸 調酒與名酒', '🌱 0.0% 零酒精護欄']
              ).map((chip) => (
                <span key={chip} className="px-2.5 py-1 rounded-lg bg-white/10 border border-white/10">{chip}</span>
              ))}
            </div>
          </div>

          <div className="shrink-0 flex flex-col items-center sm:items-end gap-3 w-full md:w-auto">
            <Link
              href={`/ai-sommelier?category=${activeCategory}&cooking=${currentData[activeCategory]?.selectedCooking}`}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-beef-burgundy hover:bg-beef-red text-white font-bold text-sm sm:text-base shadow-lg hover:shadow-beef-burgundy/50 transition-all transform hover:-translate-y-0.5 whitespace-nowrap border border-amber-300/30"
            >
              <span>{currentLang === 'en' ? 'Launch AI Sommelier Studio →' : currentLang === 'ja' ? 'AI ソムリエを起動する →' : '開啟 AI 侍酒師獨立工作台 →'}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <span className="text-[11px] text-parchment-400 font-sans">
              {currentLang === 'en' ? 'BYOK Mode · Zero Data Storage · Guardrails' : currentLang === 'ja' ? 'BYOK対応・データ非保持・未成年保護' : '支援自備 API Key (BYOK) · 嚴格未成年安全護欄'}
            </span>
          </div>
        </div>
      </section>

      {/* 12 款精選細切部位卡片庫 */}
      <CutsLibrary
        activeCategory={activeCategory}
        cutsData={currentData.cuts}
        onOpenModal={(cut) => setActiveModalCut(cut)}
        currentLang={currentLang}
      />

      {/* 餐酒搭配科學專題與料理速查（含啤酒與在地名酒） */}
      <WinePairingSection
        activeCategory={activeCategory}
        winePrinciples={currentData.winePrinciples}
        currentLang={currentLang}
      />

      {/* 經典調酒搭餐專題（10 款調酒 × 料理雙向配對） */}
      <CocktailSection
        onOpenCocktailModal={(cocktail) => setActiveModalCocktail(cocktail)}
        currentLang={currentLang}
      />

      {/* 規格比較表 */}
      <FullCutTable
        activeCategory={activeCategory}
        cutsData={currentData.cuts}
        primalAreas={currentData.primals}
        onOpenModal={(cut) => setActiveModalCut(cut)}
        currentLang={currentLang}
      />

      {/* 常見問答 FAQ */}
      <FaqSection
        activeCategory={activeCategory}
        faqsData={currentData.faqs}
        currentLang={currentLang}
      />

      {/* 頁尾 */}
      <Footer
        activeCategory={activeCategory}
        currentLang={currentLang}
      />

      {/* 部位詳情 Modal 彈窗 */}
      <CutModal
        cut={activeModalCut}
        onClose={() => setActiveModalCut(null)}
        currentLang={currentLang}
      />

      {/* 調酒詳情 Modal 彈窗 */}
      <CocktailModal
        cocktail={activeModalCocktail}
        onClose={() => setActiveModalCocktail(null)}
        currentLang={currentLang}
      />

    </div>
  );
}

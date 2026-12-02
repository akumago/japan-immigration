import React from 'react';
import { Link } from 'react-router-dom';
import newsData from '../data/newsData.json';

export const CrimeStatsQuickSummary: React.FC = () => {
  const totalIncidents = Array.isArray(newsData) ? newsData.length : 489;

  return (
    <aside
      aria-label="外国人犯罪率・検挙件数・割合の公的統計早見表"
      className="mb-12 rounded-2xl bg-slate-900/90 border border-blue-500/30 p-6 md:p-8 shadow-xl"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-blue-500/20 text-blue-300 border border-blue-500/30">
          公的統計・国会答弁 結論早見表
        </span>
        <span className="text-xs text-gray-400">出典：警察庁犯罪統計・参議院内閣委員会／法務委員会答弁</span>
      </div>

      <h2 className="text-xl md:text-2xl font-bold text-white mb-3">
        外国人犯罪率・検挙件数・国籍別割合の要点（日本人比較）
      </h2>

      <p className="text-sm md:text-base text-gray-300 leading-relaxed mb-5">
        警察庁の参議院内閣委員会答弁（2025年11月）によると、短期滞在者を除く<strong>定住外国人の刑法犯検挙率は0.323%</strong>であり、<strong>日本人の0.188%と比べて約1.72倍</strong>です。また外国人検挙人員の国籍別割合では<strong>ベトナム（32.6%）・中国（16.1%）</strong>で全体の約半数を占めています。
      </p>

      <div className="overflow-x-auto rounded-xl border border-white/10 mb-5">
        <table className="w-full text-left border-collapse text-xs md:text-sm">
          <thead>
            <tr className="bg-white/5 text-gray-200 border-b border-white/10">
              <th className="py-3 px-4 font-bold">統計項目（検索キーワード対応）</th>
              <th className="py-3 px-4 font-bold">公的データ・数値</th>
              <th className="py-3 px-4 font-bold">統計上の意味・出典区分</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10 text-gray-300">
            <tr>
              <td className="py-3 px-4 font-semibold text-white">外国人犯罪率（対日本人比）</td>
              <td className="py-3 px-4 font-bold text-red-400">0.323%（日本人の約1.72倍）</td>
              <td className="py-3 px-4">日本人0.188%との比較（2025年11月 警察庁参院答弁）</td>
            </tr>
            <tr>
              <td className="py-3 px-4 font-semibold text-white">犯罪に占める外国人割合（国籍別）</td>
              <td className="py-3 px-4 font-bold text-amber-300">ベトナム32.6%・中国16.1%</td>
              <td className="py-3 px-4">在留構成比18.2%のベトナムが検挙人員の約3分の1を占める（参院法務委質疑）</td>
            </tr>
            <tr>
              <td className="py-3 px-4 font-semibold text-white">外国人犯罪件数・人員の傾向</td>
              <td className="py-3 px-4 font-bold text-white">コロナ後急増・凶悪犯で高倍率</td>
              <td className="py-3 px-4">令和6年警察庁統計試算で殺人約3.5倍・強盗約3.3倍・傷害約2.1倍（人口比）</td>
            </tr>
            <tr>
              <td className="py-3 px-4 font-semibold text-white">移民・定住層／不法滞在（不法移民）区分</td>
              <td className="py-3 px-4 font-bold text-blue-300">定住層・不法残留とも別枠集計</td>
              <td className="py-3 px-4">観光客で分母を薄めた「低い説」と異なり、中長期在留・不法滞在では高リスクが顕在化</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="flex flex-wrap gap-3 text-xs md:text-sm">
        <Link
          to="/analysis/crime-news/"
          className="inline-flex items-center px-4 py-2 rounded-lg bg-red-600/20 hover:bg-red-600/30 text-red-300 border border-red-500/30 font-bold transition-colors"
        >
          最新の外国人逮捕記事データベース（全{totalIncidents}件）を見る →
        </Link>
        <Link
          to="/analysis/non-prosecution/"
          className="inline-flex items-center px-4 py-2 rounded-lg bg-amber-600/20 hover:bg-amber-600/30 text-amber-300 border border-amber-500/30 font-bold transition-colors"
        >
          外国人不起訴一覧と理由の解説を見る →
        </Link>
        <Link
          to="/analysis/crime-rate-factcheck/"
          className="inline-flex items-center px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-gray-200 border border-white/15 font-semibold transition-colors"
        >
          「犯罪率が低い説」の計算トリック検証 →
        </Link>
      </div>
    </aside>
  );
};

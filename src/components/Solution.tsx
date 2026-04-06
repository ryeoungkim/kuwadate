import React from 'react';
import { CheckCircle2, Award, Users, FileText } from 'lucide-react';
import './Solution.css';

const Solution: React.FC = () => {
  return (
    <section className="solution">
      <div className="container">
        <div className="solution-layout">
          <div className="solution-content">
            <h2 className="solution-title">
              経験豊富な建築士が、<br />
              <span>あなたの図面</span>を徹底診断
            </h2>
            <p className="solution-lead">
              ハウスメーカーや工務店とは異なる「完全中立」な立場から、
              あなたの生活スタイルに最適な間取りへとブラッシュアップします。
            </p>
            
            <ul className="solution-list">
              <li>
                <CheckCircle2 className="list-icon" />
                <div>
                  <strong>10年以上のキャリアを持つ一級建築士</strong>
                  <p>住宅設計の最前線で活躍するプロフェッショナルが担当します。</p>
                </div>
              </li>
              <li>
                <CheckCircle2 className="list-icon" />
                <div>
                  <strong>生活動線・家事動線の最適化</strong>
                  <p>1日の動きをシミュレーションし、無駄のない動線を提案します。</p>
                </div>
              </li>
              <li>
                <CheckCircle2 className="list-icon" />
                <div>
                  <strong>具体的な「修正案」の提示</strong>
                  <p>ただの指摘ではなく、どのように変えれば良くなるかを具体的に示します。</p>
                </div>
              </li>
            </ul>
          </div>
          
          <div className="solution-stats">
            <div className="stat-card">
              <Award className="stat-icon" />
              <span className="stat-number">98%</span>
              <span className="stat-label">お客様満足度</span>
            </div>
            <div className="stat-card">
              <Users className="stat-icon" />
              <span className="stat-number">500+</span>
              <span className="stat-label">相談実績（年間）</span>
            </div>
            <div className="stat-card">
              <FileText className="stat-icon" />
              <span className="stat-number">1,200+</span>
              <span className="stat-label">改善提案数</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Solution;

import React from 'react';
import { MousePointer2, Box, Layout, CheckCircle } from 'lucide-react';
import './Features.css';

const features = [
  {
    icon: <MousePointer2 size={40} />,
    title: "生活動線シミュレーション",
    description: "朝の忙しい時間帯や、帰宅後の家事の流れを詳細にシミュレーション。無駄な歩数を減らし、ストレスのない暮らしを提案します。",
    details: ["家事動線の短縮", "回遊性のチェック", "家族のプライバシー確保"]
  },
  {
    icon: <Box size={40} />,
    title: "収納計画の最適化",
    description: "単に「広い収納」を作るのではなく、何を・どこに・どう置くかを具体的にアドバイス。生活に合わせた適材適所の収納を実現します。",
    details: ["持ち物に応じた棚割り", "扉の開き勝手チェック", "外部収納・土間収納の活用"]
  },
  {
    icon: <Layout size={40} />,
    title: "家具配置アドバイス",
    description: "図面上の「空間」を「居場所」へ。お手持ちの家具や、購入予定のインテリアが最適に収まる配置をプロの視点で検討します。",
    details: ["有効寸法の確認", "コンセント位置の最適化", "視線の抜け・開放感の演出"]
  }
];

const Features: React.FC = () => {
  return (
    <section className="features">
      <div className="container">
        <div className="features-header text-center">
          <h2 className="section-title">
            <span>プロの視点</span>で、<br />
            あなたの家をより良くする
          </h2>
          <p className="section-subtitle">
            診断結果は、具体的な改善案とともにわかりやすいレポート形式でお届けします。
          </p>
        </div>
        
        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card">
              <div className="feature-icon">{feature.icon}</div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-description">{feature.description}</p>
              <ul className="feature-details">
                {feature.details.map((detail, idx) => (
                  <li key={idx}>
                    <CheckCircle size={16} color="var(--color-secondary)" />
                    {detail}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;

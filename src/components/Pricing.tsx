import React from 'react';
import { Check } from 'lucide-react';
import './Pricing.css';

const plans = [
  {
    name: "ライトプラン",
    price: "9,800",
    description: "まずは気軽にプロの意見を聞きたい方に",
    features: [
      "間取り図の基本診断",
      "生活動線チェック",
      "改善ポイントのテキスト回答",
      "納期：1週間以内"
    ],
    cta: "ライトプランで申し込む",
    popular: false
  },
  {
    name: "スタンダードプラン",
    price: "19,800",
    description: "後悔しない家づくりを確実なものにしたい方に",
    features: [
      "ライトプランの全内容",
      "修正案の図面作成（アノテーション付）",
      "収納計画アドバイス",
      "家具配置シミュレーション",
      "オンライン面談（30分）",
      "納期：5日以内"
    ],
    cta: "スタンダードプランで申し込む",
    popular: true
  },
  {
    name: "プレミアムプラン",
    price: "34,800",
    description: "細部まで徹底的にこだわり抜きたい方に",
    features: [
      "スタンダードプランの全内容",
      "採光・通風シミュレーション",
      "コンセント・スイッチ位置診断",
      "無制限のチャット質問（1ヶ月）",
      "納期：3日以内（優先対応）"
    ],
    cta: "プレミアムプランで申し込む",
    popular: false
  }
];

const Pricing: React.FC = () => {
  return (
    <section className="pricing">
      <div className="container">
        <h2 className="section-title text-center">
          選べる<span>料金プラン</span>
        </h2>
        <p className="section-subtitle text-center">
          あなたの状況に合わせて、3つのプランからお選びいただけます。
        </p>
        
        <div className="pricing-grid">
          {plans.map((plan, index) => (
            <div key={index} className={`pricing-card ${plan.popular ? 'popular' : ''}`}>
              {plan.popular && <div className="popular-badge">一番人気</div>}
              <div className="pricing-header">
                <h3 className="plan-name">{plan.name}</h3>
                <div className="plan-price">
                  <span className="currency">¥</span>
                  <span className="amount">{plan.price}</span>
                  <span className="tax">（税込）</span>
                </div>
                <p className="plan-description">{plan.description}</p>
              </div>
              
              <ul className="plan-features">
                {plan.features.map((feature, idx) => (
                  <li key={idx}>
                    <Check size={18} className="check-icon" />
                    {feature}
                  </li>
                ))}
              </ul>
              
              <div className="plan-cta">
                <button className={`btn ${plan.popular ? 'btn-primary' : 'btn-outline'} full-width`}>
                  {plan.cta}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;

import React from 'react';
import { AlertCircle, Ruler, Sun, ShoppingBag } from 'lucide-react';
import './PainPoints.css';

const points = [
  {
    icon: <Ruler size={32} />,
    title: "家事動線の悪さ",
    description: "キッチンから洗濯機、物干し場への移動が遠く、毎日の家事が負担になっていませんか？"
  },
  {
    icon: <ShoppingBag size={32} />,
    title: "収納不足の不安",
    description: "図面では十分に見えても、実際に住み始めると「入れる場所がない」という失敗は非常に多いです。"
  },
  {
    icon: <Sun size={32} />,
    title: "採光・風通しの見落とし",
    description: "隣家の状況や季節による太陽の動きを考慮しないと、昼間でも暗い部屋になってしまう可能性があります。"
  },
  {
    icon: <AlertCircle size={32} />,
    title: "家具が置けない",
    description: "お気に入りのソファやダイニングテーブルが、ドアの干渉やスペース不足で置けないことも。"
  }
];

const PainPoints: React.FC = () => {
  return (
    <section className="pain-points">
      <div className="container">
        <h2 className="section-title text-center">
          一生に一度の家づくり、<br />
          <span>こんな不安</span>はありませんか？
        </h2>
        <div className="points-grid">
          {points.map((point, index) => (
            <div key={index} className="point-card">
              <div className="point-icon">{point.icon}</div>
              <h3 className="point-title">{point.title}</h3>
              <p className="point-description">{point.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PainPoints;

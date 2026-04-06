import React from 'react';
import { Upload, MessageSquare, FileCheck, ArrowRight } from 'lucide-react';
import './HowItWorks.css';

const steps = [
  {
    icon: <Upload size={32} />,
    title: "図面の送付",
    description: "お手元の間取り図（PDFや写真）を専用フォームからアップロードしてください。"
  },
  {
    icon: <MessageSquare size={32} />,
    title: "ヒアリング",
    description: "家族構成や理想のライフスタイルについて、簡単なアンケートまたはオンライン面談でお伺いします。"
  },
  {
    icon: <FileCheck size={32} />,
    title: "診断レポート",
    description: "最短3日〜1週間で、具体的な改善案をまとめたアドバイスレポートをお届けします。"
  }
];

const HowItWorks: React.FC = () => {
  return (
    <section className="how-it-works">
      <div className="container">
        <h2 className="section-title text-center">
          ご利用の<span>ステップ</span>
        </h2>
        
        <div className="steps-container">
          {steps.map((step, index) => (
            <React.Fragment key={index}>
              <div className="step-card">
                <div className="step-number">{index + 1}</div>
                <div className="step-icon">{step.icon}</div>
                <h3 className="step-title">{step.title}</h3>
                <p className="step-description">{step.description}</p>
              </div>
              {index < steps.length - 1 && (
                <div className="step-arrow">
                  <ArrowRight size={24} />
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
        
        <div className="step-cta text-center">
          <button className="btn btn-primary btn-large">
            今すぐ診断を申し込む
          </button>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;

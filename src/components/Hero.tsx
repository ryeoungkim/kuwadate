import React from 'react';
import { Home, ArrowRight } from 'lucide-react';
import './Hero.css';

const Hero: React.FC = () => {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              その間取り、本当に<br />後悔しませんか？
            </h1>
            <p className="hero-description">
              一生に一度の家づくり。建築のプロによる「客観的な視点」で、
              あなたの理想を、より確かな現実に変えます。
            </p>
            <div className="hero-cta">
              <button className="btn btn-primary">
                無料で相談する <ArrowRight size={18} />
              </button>
              <button className="btn btn-outline">
                サービス詳細をみる
              </button>
            </div>
          </div>
          <div className="hero-image">
            <div className="placeholder-image">
              <Home size={120} strokeWidth={0.5} color="var(--color-primary)" />
              <div className="grid-overlay"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

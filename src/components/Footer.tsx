import React from 'react';
import { Mail, Phone, Link, Share2 } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <h2 className="footer-logo">間取りの<span>セカンドオピニオン</span></h2>
            <p className="footer-description">
              あなたの理想の住まいを、プロの知見でより確かなものに。
              後悔しない家づくりのパートナーとして、全国対応しています。
            </p>
            <div className="social-links">
              <a href="#"><Link size={20} /></a>
              <a href="#"><Share2 size={20} /></a>
            </div>
          </div>
          
          <div className="footer-links">
            <h4 className="footer-heading">サービス</h4>
            <ul>
              <li><a href="#">ご利用の流れ</a></li>
              <li><a href="#">料金プラン</a></li>
              <li><a href="#">よくある質問</a></li>
              <li><a href="#">事例紹介</a></li>
            </ul>
          </div>
          
          <div className="footer-links">
            <h4 className="footer-heading">会社情報</h4>
            <ul>
              <li><a href="#">運営会社</a></li>
              <li><a href="#">プライバシーポリシー</a></li>
              <li><a href="#">特定商取引法に基づく表記</a></li>
              <li><a href="#">お問い合わせ</a></li>
            </ul>
          </div>
          
          <div className="footer-contact">
            <h4 className="footer-heading">お問い合わせ</h4>
            <div className="contact-item">
              <Mail size={18} />
              <span>info@madori-second.example.com</span>
            </div>
            <div className="contact-item">
              <Phone size={18} />
              <span>03-1234-5678</span>
            </div>
            <p className="contact-note">受付時間：平日 10:00 - 18:00</p>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; 2026 間取りのセカンドオピニオン. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

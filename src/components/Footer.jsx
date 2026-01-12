import React from 'react';
import '../styles/main.scss';

const Footer = () => {
  return (
    <footer className="main-footer">
      <div className="footer-links">
        <span>Pravna obaviještenja</span>
        <span>Politika privatnosti</span>
        <span>Kolačići</span>
        <span>Opšti podaci o kompaniji</span>
      </div>
      <div className="footer-copyright">
        © CarAuto-Srbija
      </div>
    </footer>
  );
};

export default Footer;
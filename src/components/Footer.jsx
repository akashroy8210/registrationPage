import { Globe, Mail } from 'lucide-react';
import { FaInstagram } from 'react-icons/fa';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="reg-footer">
      <div className="reg-footer-links">
        <a href="mailto:technothlon@iitg.ac.in">
          <Mail size={18} aria-hidden="true" />
          <span>technothlon@iitg.ac.in</span>
        </a>
        <a
          href="https://technothlon.techniche.org.in"
          target="_blank"
          rel="noreferrer"
        >
          <Globe size={18} aria-hidden="true" />
          <span>technothlon.techniche.org.in</span>
        </a>
        <a
          href="https://instagram.com/technothlon.iitg"
          target="_blank"
          rel="noreferrer"
        >
          <FaInstagram size={18} aria-hidden="true" />
          <span>technothlon.iitg</span>
        </a>
      </div>
    </footer>
  );
}

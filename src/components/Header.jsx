import iitgLogo from '../assets/iitg-logo.png';
import obBanner from '../assets/ob-banner.png';
import technicheLogo from '../assets/techniche-logo.png';
import technothlonWordmark from '../assets/technothlon-wordmark.png';
import './Header.css';

export default function Header({ onLogoClick }) {
  return (
    <header className="reg-header">
      <div className="reg-header-inner">
        <img
          src={iitgLogo}
          alt="Indian Institute of Technology Guwahati"
          className="reg-logo-iitg"
        />

        <button
          type="button"
          className="reg-logo-badge"
          onClick={onLogoClick}
          style={{ backgroundImage: `url(${obBanner})` }}
          aria-label="Technothlon Home"
        >
          <img
            src={technothlonWordmark}
            alt="Technothlon"
            className="reg-logo-technothlon"
          />
        </button>

        <img
          src={technicheLogo}
          alt="Techniche IIT Guwahati"
          className="reg-logo-techniche"
        />
      </div>
    </header>
  );
}


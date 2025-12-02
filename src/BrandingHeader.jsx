import React from 'react';
import './BrandingHeader.css';
import logo from './assets/pioneer-logo.png';
function BrandingHeader() {
  return (
    <header className="branding-header">
      <img src={logo} alt="Pioneer Event Logo" className="branding-logo" />
      <h1 className="branding-title">Pioneer Event</h1>
      <p className="branding-slogan">Your Trusted Partner</p>
    </header>
  );
}

export default BrandingHeader;

import React, { useState, useEffect } from 'react';
import './App.css';
import heroBg from './assets/hero_background.png';
import logoImg from './assets/logo.png';

// ==========================================================================
// 1. CUSTOM DETAILED SVG PRODUCT ILLUSTRATIONS (Retina & Performance Friendly)
// ==========================================================================

const SVGModularSwitch = () => (
  <svg width="80" height="80" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="15" y="15" width="70" height="70" rx="12" fill="#0f172a" stroke="rgba(255, 107, 0, 0.15)" strokeWidth="2"/>
    <rect x="20" y="20" width="60" height="60" rx="8" fill="rgba(3, 7, 18, 0.6)" stroke="rgba(255, 107, 0, 0.2)" strokeWidth="1.5"/>
    <rect x="35" y="30" width="30" height="40" rx="4" fill="#0b1329" stroke="var(--accent)" strokeWidth="2"/>
    <circle cx="50" cy="50" r="3" fill="var(--accent)">
      <animate attributeName="opacity" values="0.3;1;0.3" dur="2s" repeatCount="indefinite" />
    </circle>
    <line x1="45" y1="62" x2="55" y2="62" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round"/>
  </svg>
);

const SVGElectricalWires = () => (
  <svg width="80" height="80" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M15 50 Q35 25 50 50 T85 50" stroke="#ef4444" strokeWidth="4" strokeLinecap="round"/>
    <path d="M15 35 Q35 10 50 35 T85 35" stroke="#3b82f6" strokeWidth="4" strokeLinecap="round"/>
    <path d="M15 65 Q35 40 50 65 T85 65" stroke="var(--accent)" strokeWidth="4" strokeLinecap="round"/>
    <circle cx="85" cy="50" r="4" fill="#ffd700"/>
    <circle cx="85" cy="35" r="4" fill="#ffd700"/>
    <circle cx="85" cy="65" r="4" fill="#ffd700"/>
  </svg>
);

const SVGIndustrialCables = () => (
  <svg width="80" height="80" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="15" y="40" width="55" height="20" rx="4" fill="#1e293b" stroke="rgba(255, 255, 255, 0.2)" strokeWidth="2"/>
    <rect x="70" y="43" width="15" height="14" rx="2" fill="var(--accent)"/>
    <line x1="15" y1="50" x2="70" y2="50" stroke="#334155" strokeWidth="18"/>
    <circle cx="78" cy="47" r="2" fill="#ef4444"/>
    <circle cx="78" cy="50" r="2" fill="#3b82f6"/>
    <circle cx="78" cy="53" r="2" fill="#ffd700"/>
    <line x1="15" y1="42" x2="70" y2="42" stroke="rgba(255,255,255,0.08)" strokeWidth="1"/>
  </svg>
);

const SVGLEDLightBulb = () => (
  <svg width="80" height="80" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M50 20 C35 20 28 32 28 45 C28 55 35 60 40 65 L40 75 L60 75 L60 65 C65 60 72 55 72 45 C72 32 65 20 50 20 Z" fill="rgba(255, 107, 0, 0.05)" stroke="var(--accent)" strokeWidth="2.5"/>
    <rect x="44" y="75" width="12" height="8" rx="2" fill="#475569" stroke="rgba(255,255,255,0.2)"/>
    <path d="M47 83 C47 86 53 86 53 83" stroke="#475569" strokeWidth="2"/>
    <path d="M45 45 L50 35 L55 45" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <circle cx="50" cy="35" r="3" fill="#fff" filter="drop-shadow(0 0 8px var(--accent))"/>
    <circle cx="50" cy="45" r="8" fill="var(--accent)" opacity="0.15"/>
  </svg>
);

const SVGMcbBoard = () => (
  <svg width="80" height="80" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="15" y="15" width="70" height="70" rx="8" fill="#1e293b" stroke="rgba(255,255,255,0.15)" strokeWidth="2"/>
    <rect x="25" y="25" width="12" height="50" rx="3" fill="#0f172a" stroke="rgba(255, 255, 255, 0.05)"/>
    <rect x="44" y="25" width="12" height="50" rx="3" fill="#0f172a" stroke="rgba(255, 255, 255, 0.05)"/>
    <rect x="63" y="25" width="12" height="50" rx="3" fill="#0f172a" stroke="rgba(255, 255, 255, 0.05)"/>
    {/* MCB Toggles */}
    <rect x="28" y="35" width="6" height="15" rx="1" fill="var(--accent)"/>
    <rect x="47" y="45" width="6" height="15" rx="1" fill="#ef4444"/>
    <rect x="66" y="32" width="6" height="15" rx="1" fill="var(--accent)"/>
  </svg>
);

const SVGCeilingFan = () => (
  <svg width="80" height="80" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="50" cy="50" r="12" fill="#0f172a" stroke="rgba(255,107,0,0.4)" strokeWidth="2"/>
    <circle cx="50" cy="50" r="6" fill="var(--accent)"/>
    {/* Blades */}
    <g>
      <path d="M50 38 L47 15 C47 12 53 12 53 15 Z" fill="#334155" stroke="rgba(255,255,255,0.1)"/>
      <path d="M39 53 L16 56 C13 56 13 50 16 50 Z" fill="#334155" stroke="rgba(255,255,255,0.1)"/>
      <path d="M59 53 L82 56 C85 56 85 50 82 50 Z" fill="#334155" stroke="rgba(255,255,255,0.1)"/>
      <animateTransform attributeName="transform" type="rotate" from="0 50 50" to="360 50 50" dur="4s" repeatCount="indefinite"/>
    </g>
  </svg>
);

const SVGCctvCamera = () => (
  <svg width="80" height="80" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M30 35 L40 25 L60 25 L70 35 L65 55 L35 55 Z" fill="#1e293b" stroke="rgba(255,255,255,0.2)" strokeWidth="2"/>
    <path d="M35 55 C35 65 42 72 50 72 C58 72 65 65 65 55 Z" fill="#0f172a" stroke="rgba(255,107,0,0.3)" strokeWidth="2"/>
    <circle cx="50" cy="62" r="6" fill="#020617" stroke="var(--accent)" strokeWidth="1.5"/>
    <circle cx="50" cy="62" r="2" fill="#ef4444">
      <animate attributeName="opacity" values="0.2;1;0.2" dur="1s" repeatCount="indefinite" />
    </circle>
    {/* Wall Mount */}
    <path d="M50 25 L50 12 L70 12" stroke="#475569" strokeWidth="4" strokeLinecap="round"/>
  </svg>
);

const SVGUpsSystem = () => (
  <svg width="80" height="80" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="20" y="15" width="60" height="70" rx="6" fill="#0f172a" stroke="rgba(255,255,255,0.15)" strokeWidth="2"/>
    <line x1="20" y1="35" x2="80" y2="35" stroke="rgba(255,255,255,0.1)" strokeWidth="1"/>
    {/* Screen */}
    <rect x="30" y="22" width="40" height="8" rx="2" fill="#020617" stroke="rgba(255,107,0,0.3)" strokeWidth="1"/>
    <line x1="34" y1="26" x2="55" y2="26" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round"/>
    {/* Grid elements */}
    <rect x="30" y="45" width="40" height="2" fill="#334155"/>
    <rect x="30" y="52" width="40" height="2" fill="#334155"/>
    <rect x="30" y="59" width="40" height="2" fill="#334155"/>
    {/* LED Indicators */}
    <circle cx="34" cy="72" r="3" fill="#22c55e"/>
    <circle cx="44" cy="72" r="3" fill="var(--accent)"/>
    <circle cx="54" cy="72" r="3" fill="#3b82f6"/>
  </svg>
);

const SVGInverter = () => (
  <svg width="80" height="80" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="15" y="25" width="70" height="50" rx="8" fill="#1e293b" stroke="rgba(255,107,0,0.1)" strokeWidth="2"/>
    {/* Digital display */}
    <rect x="28" y="35" width="44" height="15" rx="3" fill="#020617" stroke="var(--accent)" strokeWidth="1"/>
    {/* Sine Wave */}
    <path d="M34 42 Q39 37 44 42 T54 42 T64 42" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round">
      <animate attributeName="stroke-dasharray" values="0,100;100,0" dur="2s" repeatCount="indefinite" />
    </path>
    <circle cx="30" cy="62" r="3" fill="#22c55e"/>
    <circle cx="40" cy="62" r="3" fill="#22c55e"/>
    <rect x="60" y="58" width="12" height="7" rx="1.5" fill="#475569"/>
  </svg>
);

const SVGPowerAdapter = () => (
  <svg width="80" height="80" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="30" y="25" width="40" height="50" rx="10" fill="#0f172a" stroke="rgba(255,255,255,0.15)" strokeWidth="2"/>
    <rect x="42" y="15" width="4" height="10" rx="2" fill="#64748b"/>
    <rect x="54" y="15" width="4" height="10" rx="2" fill="#64748b"/>
    <rect x="42" y="60" width="16" height="8" rx="2" fill="#020617" stroke="rgba(255,107,0,0.4)" strokeWidth="1"/>
    <circle cx="50" cy="64" r="1.5" fill="var(--accent)"/>
  </svg>
);

const SVGSmpsSupply = () => (
  <svg width="80" height="80" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="15" y="20" width="70" height="60" rx="4" fill="#334155" stroke="rgba(255,255,255,0.2)" strokeWidth="2"/>
    {/* Perforated grid details */}
    <circle cx="28" cy="32" r="1.5" fill="#0f172a"/>
    <circle cx="36" cy="32" r="1.5" fill="#0f172a"/>
    <circle cx="44" cy="32" r="1.5" fill="#0f172a"/>
    <circle cx="52" cy="32" r="1.5" fill="#0f172a"/>
    <circle cx="60" cy="32" r="1.5" fill="#0f172a"/>
    <circle cx="28" cy="42" r="1.5" fill="#0f172a"/>
    <circle cx="36" cy="42" r="1.5" fill="#0f172a"/>
    <circle cx="44" cy="42" r="1.5" fill="#0f172a"/>
    <circle cx="52" cy="42" r="1.5" fill="#0f172a"/>
    <circle cx="60" cy="42" r="1.5" fill="#0f172a"/>
    {/* Copper coils */}
    <rect x="25" y="55" width="22" height="15" rx="3" fill="#b45309" stroke="#ea580c" strokeWidth="1"/>
    {/* Connector terminals */}
    <rect x="58" y="65" width="22" height="10" rx="1" fill="#0f172a"/>
    <line x1="62" y1="65" x2="62" y2="75" stroke="#fbbf24" strokeWidth="2"/>
    <line x1="69" y1="65" x2="69" y2="75" stroke="#fbbf24" strokeWidth="2"/>
    <line x1="76" y1="65" x2="76" y2="75" stroke="#fbbf24" strokeWidth="2"/>
  </svg>
);

const SVGIndustrialSensor = () => (
  <svg width="80" height="80" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="25" y="35" width="50" height="20" rx="2" fill="#475569" stroke="rgba(255,255,255,0.1)" strokeWidth="1.5"/>
    <rect x="75" y="32" width="10" height="26" rx="2" fill="var(--accent)"/>
    <circle cx="80" cy="45" r="3" fill="#fff" filter="drop-shadow(0 0 8px var(--accent))"/>
    {/* Range rays */}
    <path d="M85 30 A15 15 0 0 1 85 60" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" opacity="0.4"/>
    <path d="M88 23 A22 22 0 0 1 88 67" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" opacity="0.2"/>
    {/* Cables */}
    <path d="M25 45 Q15 45 10 55" stroke="#020617" strokeWidth="6" strokeLinecap="round"/>
  </svg>
);

const SVGWiringHarness = () => (
  <svg width="80" height="80" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Core sleeve */}
    <path d="M15 50 C30 50 40 40 55 40 M55 40 C65 40 70 25 80 20 M55 40 C65 40 70 55 80 65 M15 50 Q20 52 25 50" stroke="#111827" strokeWidth="12" strokeLinecap="round"/>
    {/* Individual wire branches */}
    <path d="M78 20 C82 18 84 15 88 15" stroke="#ef4444" strokeWidth="3"/>
    <path d="M78 22 C82 23 84 26 88 28" stroke="#3b82f6" strokeWidth="3"/>
    <path d="M78 63 C82 61 84 58 88 56" stroke="#fbbf24" strokeWidth="3"/>
    <path d="M78 65 C82 67 84 70 88 72" stroke="#10b981" strokeWidth="3"/>
    {/* Cable bindings */}
    <rect x="25" y="44" width="6" height="12" rx="1.5" fill="var(--accent)"/>
    <rect x="46" y="38" width="6" height="12" rx="1.5" fill="var(--accent)" transform="rotate(-5 46 38)"/>
  </svg>
);

const SVGCableAssembly = () => (
  <svg width="80" height="80" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M15 35 Q45 35 55 45 T85 45" stroke="#ef4444" strokeWidth="5"/>
    <path d="M15 50 Q45 50 55 50 T85 50" stroke="#10b981" strokeWidth="5"/>
    <path d="M15 65 Q45 65 55 55 T85 55" stroke="#3b82f6" strokeWidth="5"/>
    <rect x="20" y="30" width="10" height="40" rx="2" fill="#0f172a" stroke="rgba(255,255,255,0.1)"/>
    <rect x="70" y="35" width="10" height="30" rx="2" fill="#0f172a" stroke="rgba(255,255,255,0.1)"/>
  </svg>
);

const SVGConnectorWires = () => (
  <svg width="80" height="80" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="15" y="35" width="20" height="30" rx="4" fill="#1e293b" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5"/>
    <rect x="65" y="35" width="20" height="30" rx="4" fill="#1e293b" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5"/>
    {/* Multi wires */}
    <line x1="35" y1="42" x2="65" y2="42" stroke="#ef4444" strokeWidth="3"/>
    <line x1="35" y1="48" x2="65" y2="48" stroke="#3b82f6" strokeWidth="3"/>
    <line x1="35" y1="54" x2="65" y2="54" stroke="#fbbf24" strokeWidth="3"/>
    <line x1="35" y1="60" x2="65" y2="60" stroke="#10b981" strokeWidth="3"/>
  </svg>
);

const SVGFlexibleCables = () => (
  <svg width="80" height="80" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M15 50 Q23 35 32 50 T49 50 T66 50 T83 50" stroke="#475569" strokeWidth="12" fill="none" strokeLinecap="round"/>
    {/* Metal Spiral details */}
    <path d="M20 42 L25 58 M29 42 L34 58 M38 42 L43 58 M47 42 L52 58 M56 42 L61 58 M65 42 L70 58 M74 42 L79 58" stroke="rgba(255, 255, 255, 0.15)" strokeWidth="2"/>
  </svg>
);

const SVGCopperCables = () => (
  <svg width="80" height="80" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M15 50 H85" stroke="#b45309" strokeWidth="22" strokeLinecap="round"/>
    {/* Strands */}
    <path d="M15 44 H85" stroke="#ea580c" strokeWidth="2" strokeDasharray="5 3"/>
    <path d="M15 48 H85" stroke="#f97316" strokeWidth="2" strokeDasharray="7 2"/>
    <path d="M15 52 H85" stroke="#fdba74" strokeWidth="2" strokeDasharray="4 4"/>
    <path d="M15 56 H85" stroke="#ea580c" strokeWidth="2" strokeDasharray="6 3"/>
  </svg>
);

// General UI Icons for UI consistency
const IconChevronRight = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="9 18 15 12 9 6"></polyline>
  </svg>
);

const IconPhone = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
  </svg>
);

const IconMail = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
    <polyline points="22,6 12,13 2,6"></polyline>
  </svg>
);

const IconMapPin = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
    <circle cx="12" cy="10" r="3"></circle>
  </svg>
);

const IconWhatsApp = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
  </svg>
);

const IconSend = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="22" y1="2" x2="11" y2="13"></line>
    <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
  </svg>
);

// Icon components mapping for categories/features
const IconIndustrial = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="8" rx="2" ry="2"></rect>
    <rect x="2" y="14" width="20" height="8" rx="2" ry="2"></rect>
    <line x1="6" y1="6" x2="6.01" y2="6"></line>
    <line x1="6" y1="18" x2="6.01" y2="18"></line>
  </svg>
);

const IconElectronic = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
    <line x1="8" y1="21" x2="16" y2="21"></line>
    <line x1="12" y1="17" x2="12" y2="21"></line>
  </svg>
);

const IconHarness = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
  </svg>
);

const IconCable = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2 12h20M12 2v20"></path>
  </svg>
);

const IconGenuine = () => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
    <polyline points="9 11 11 13 15 9"></polyline>
  </svg>
);

const IconDelivery = () => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="1" y="3" width="15" height="13"></rect>
    <polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon>
    <circle cx="5.5" cy="18.5" r="2.5"></circle>
    <circle cx="18.5" cy="18.5" r="2.5"></circle>
  </svg>
);

const IconQuality = () => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="8" r="7"></circle>
    <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline>
  </svg>
);

const IconPrice = () => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"></path>
    <line x1="7" y1="7" x2="7.01" y2="7"></line>
  </svg>
);

const IconSupport = () => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
  </svg>
);

function App() {
  const [activeTab, setActiveTab] = useState('All');
  const [navbarScrolled, setNavbarScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [enquiryModalOpen, setEnquiryModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [activeSection, setActiveSection] = useState('home');

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    quantity: '1',
    message: ''
  });

  // Track scroll position to update navbar style & active section
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setNavbarScrolled(true);
      } else {
        setNavbarScrolled(false);
      }

      // Scroll Spy
      const sections = ['home', 'products', 'about', 'brands', 'contact'];
      const scrollPos = window.scrollY + 120;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const offsetTop = el.offsetTop;
          const offsetHeight = el.offsetHeight;
          if (scrollPos >= offsetTop && scrollPos < offsetTop + offsetHeight) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleEnquiryTrigger = (product) => {
    setSelectedProduct(product);
    setFormData((prev) => ({
      ...prev,
      message: `Hello iTech Enterprise, I am interested in inquiring about "${product.title}". Please share pricing and technical catalog details.`
    }));
    setEnquiryModalOpen(true);
  };

  const closeEnquiryModal = () => {
    setEnquiryModalOpen(false);
    setSelectedProduct(null);
  };

  const handleWhatsAppSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) {
      alert('Please fill in your Name and Phone Number to submit.');
      return;
    }

    const textMessage = `*iTech Enterprise Product Inquiry*%0A%0A` +
      `*Product:* ${selectedProduct ? selectedProduct.title : 'General'}%0A` +
      `*Category:* ${selectedProduct ? selectedProduct.category : 'General'}%0A` +
      `*Customer Name:* ${formData.name}%0A` +
      `*Phone Number:* ${formData.phone}%0A` +
      `*Email:* ${formData.email || 'Not Provided'}%0A` +
      `*Quantity Needed:* ${formData.quantity}%0A%0A` +
      `*Message:* ${formData.message}`;

    const whatsappUrl = `https://wa.me/919600998419?text=${textMessage}`;
    window.open(whatsappUrl, '_blank');
    closeEnquiryModal();
  };

  const handleEmailSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) {
      alert('Please fill in your Name and Phone Number to submit.');
      return;
    }

    const subject = `Enquiry for ${selectedProduct ? selectedProduct.title : 'Electrical/Electronics Products'}`;
    const body = `iTech Enterprise Enquiry Details:\n\n` +
      `Product: ${selectedProduct ? selectedProduct.title : 'General'}\n` +
      `Category: ${selectedProduct ? selectedProduct.category : 'General'}\n` +
      `Customer Name: ${formData.name}\n` +
      `Phone Number: ${formData.phone}\n` +
      `Email: ${formData.email}\n` +
      `Quantity Needed: ${formData.quantity}\n\n` +
      `Message:\n${formData.message}`;

    const mailtoUrl = `mailto:itech.cpi@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.open(mailtoUrl, '_self');
    closeEnquiryModal();
  };

  // Products Data Array (17 items)
  const products = [
    // Electrical Products
    {
      id: 'p1',
      title: 'Modular Switches',
      category: 'Electrical',
      desc: 'Elegant modular switch designs with high flame-retardant safety ratings and smooth tactile feedback.',
      icon: <SVGModularSwitch />
    },
    {
      id: 'p2',
      title: 'Electrical Wires',
      category: 'Electrical',
      desc: 'FR/FRLS insulated copper conductors providing excellent conductivity and anti-aging safety.',
      icon: <SVGElectricalWires />
    },
    {
      id: 'p3',
      title: 'Industrial Cables',
      category: 'Electrical',
      desc: 'Armored heavy-duty power and control cables engineered for harsh industrial power distribution.',
      icon: <SVGIndustrialCables />
    },
    {
      id: 'p4',
      title: 'LED Bulbs',
      category: 'Electrical',
      desc: 'High-lumen, energy-efficient eco bulbs with robust built-in surge protectors.',
      icon: <SVGLEDLightBulb />
    },
    {
      id: 'p5',
      title: 'MCB Distribution Boards',
      category: 'Electrical',
      desc: 'Modular metal-clad enclosures for optimal load balance and lightning circuit breaker protection.',
      icon: <SVGMcbBoard />
    },
    {
      id: 'p6',
      title: 'Ceiling Fans',
      category: 'Electrical',
      desc: 'Aero-dynamically balanced blades with high-speed copper motors and silent operation.',
      icon: <SVGCeilingFan />
    },

    // Electronic Products
    {
      id: 'p7',
      title: 'CCTV Cameras',
      category: 'Electronic',
      desc: 'Full HD smart surveillance cameras equipped with color night vision and optical tracking.',
      icon: <SVGCctvCamera />
    },
    {
      id: 'p8',
      title: 'UPS Systems',
      category: 'Electronic',
      desc: 'Line-interactive desktop & rackmount backup systems with automatic voltage stabilizers.',
      icon: <SVGUpsSystem />
    },
    {
      id: 'p9',
      title: 'Inverters',
      category: 'Electronic',
      desc: 'Pure sine wave power converters supporting fast battery charging and silent emergency backups.',
      icon: <SVGInverter />
    },
    {
      id: 'p10',
      title: 'Power Adapters',
      category: 'Electronic',
      desc: 'Multi-port USB-C and standard DC switching adaptors with overcurrent thermal cutoffs.',
      icon: <SVGPowerAdapter />
    },
    {
      id: 'p11',
      title: 'SMPS Power Supplies',
      category: 'Electronic',
      desc: 'Regulated switching power modules with high efficiency and metal mesh cooling ventilation.',
      icon: <SVGSmpsSupply />
    },
    {
      id: 'p12',
      title: 'Industrial Sensors',
      category: 'Electronic',
      desc: 'Highly precise proximity, optical, and pressure detection sensors for machinery automation.',
      icon: <SVGIndustrialSensor />
    },

    // Wiring Products
    {
      id: 'p13',
      title: 'Wiring Harness',
      category: 'Wiring',
      desc: 'Fully customized wire layouts bundled and sleeve-shielded for complex machinery systems.',
      icon: <SVGWiringHarness />
    },
    {
      id: 'p14',
      title: 'Cable Assemblies',
      category: 'Wiring',
      desc: 'Ready-to-use custom wire systems matching precise electronic connector terminals.',
      icon: <SVGCableAssembly />
    },
    {
      id: 'p15',
      title: 'Connector Wires',
      category: 'Wiring',
      desc: 'Pre-crimped wire jumpers and terminal connectors for high-integrity power interfaces.',
      icon: <SVGConnectorWires />
    },
    {
      id: 'p16',
      title: 'Flexible Cables',
      category: 'Wiring',
      desc: 'Multicore flexible control wires designed for constant bending and robotic drag chain lines.',
      icon: <SVGFlexibleCables />
    },
    {
      id: 'p17',
      title: 'Copper Cables',
      category: 'Wiring',
      desc: 'Thick annealed flexible bare copper cords built for high current earthing systems.',
      icon: <SVGCopperCables />
    }
  ];

  const filteredProducts = activeTab === 'All' 
    ? products 
    : products.filter(p => p.category === activeTab);

  return (
    <>
      {/* Background Aurora Blobs */}
      <div className="aurora-blobs-container">
        <div className="aurora-blob blob-1"></div>
        <div className="aurora-blob blob-2"></div>
        <div className="aurora-blob blob-3"></div>
      </div>

      {/* 1. STICKY NAVBAR */}
      <nav className={`navbar-wrapper ${navbarScrolled ? 'scrolled' : ''}`}>
        <div className="container navbar">
          <div className="logo-container">
            <img src={logoImg} className="logo-img" alt="iTech Enterprise Logo" />
            <div className="logo-text">
              iTech Enterprise
              <span className="logo-sub">Electrical & Electronics</span>
            </div>
          </div>

          <ul className="nav-links">
            <li className={`nav-item ${activeSection === 'home' ? 'active' : ''}`}>
              <a href="#home">Home</a>
            </li>
            <li className={`nav-item ${activeSection === 'products' ? 'active' : ''}`}>
              <a href="#products">Products</a>
            </li>
            <li className={`nav-item ${activeSection === 'about' ? 'active' : ''}`}>
              <a href="#about">About</a>
            </li>
            <li className={`nav-item ${activeSection === 'brands' ? 'active' : ''}`}>
              <a href="#brands">Brands</a>
            </li>
            <li className={`nav-item ${activeSection === 'contact' ? 'active' : ''}`}>
              <a href="#contact">Contact</a>
            </li>
          </ul>

          <div className="nav-cta">
            <a href="#contact" className="glowing-btn hero-btn" style={{ padding: '8px 20px', borderRadius: '6px', fontSize: '14px' }}>
              Enquire Now
            </a>
          </div>

          <button 
            className={`hamburger ${mobileMenuOpen ? 'open' : ''}`} 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </nav>

      {/* Mobile Drawer Menu */}
      <div className={`mobile-menu ${mobileMenuOpen ? 'open' : ''}`}>
        <ul className="mobile-nav-links">
          <li className={`mobile-nav-item ${activeSection === 'home' ? 'active' : ''}`} onClick={() => setMobileMenuOpen(false)}>
            <a href="#home">Home</a>
          </li>
          <li className={`mobile-nav-item ${activeSection === 'products' ? 'active' : ''}`} onClick={() => setMobileMenuOpen(false)}>
            <a href="#products">Products</a>
          </li>
          <li className={`mobile-nav-item ${activeSection === 'about' ? 'active' : ''}`} onClick={() => setMobileMenuOpen(false)}>
            <a href="#about">About</a>
          </li>
          <li className={`mobile-nav-item ${activeSection === 'brands' ? 'active' : ''}`} onClick={() => setMobileMenuOpen(false)}>
            <a href="#brands">Brands</a>
          </li>
          <li className={`mobile-nav-item ${activeSection === 'contact' ? 'active' : ''}`} onClick={() => setMobileMenuOpen(false)}>
            <a href="#contact">Contact</a>
          </li>
        </ul>
        <a href="#contact" className="glowing-btn hero-btn" style={{ textAlign: 'center', marginTop: '20px' }} onClick={() => setMobileMenuOpen(false)}>
          Get in Touch
        </a>
      </div>
      <div className={`mobile-overlay ${mobileMenuOpen ? 'open' : ''}`} onClick={() => setMobileMenuOpen(false)}></div>

      {/* 2. HERO SECTION */}
      <header id="home" className="hero-section">
        <img src={heroBg} className="hero-bg-image" alt="Futuristic Electrical Background" />
        
        {/* Local Network Grid SVG */}
        <div className="section-network-bg">
          <svg width="100%" height="100%" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M-50 150 Q150 50 300 200 T700 100 T1100 300 T1500 150" stroke="url(#heroLineGrad)" strokeWidth="1.5" strokeDasharray="10, 15">
              <animate attributeName="stroke-dashoffset" values="500;0" dur="25s" repeatCount="indefinite" />
            </path>
            <path d="M-50 350 Q200 450 450 300 T950 400 T1500 250" stroke="url(#heroLineGrad2)" strokeWidth="1" strokeDasharray="6, 12">
              <animate attributeName="stroke-dashoffset" values="-400;0" dur="20s" repeatCount="indefinite" />
            </path>
            {/* Pulsing nodes */}
            <circle cx="300" cy="200" r="4" fill="var(--accent)" filter="drop-shadow(0 0 6px var(--accent))">
              <animate attributeName="r" values="3;5;3" dur="3s" repeatCount="indefinite"/>
            </circle>
            <circle cx="700" cy="100" r="5" fill="var(--accent-cyan)" filter="drop-shadow(0 0 6px var(--accent-cyan))">
              <animate attributeName="r" values="3;6;3" dur="4s" repeatCount="indefinite"/>
            </circle>
            <circle cx="1100" cy="300" r="4" fill="var(--accent-purple)" filter="drop-shadow(0 0 6px var(--accent-purple))">
              <animate attributeName="r" values="2;5;2" dur="2.5s" repeatCount="indefinite"/>
            </circle>
            <defs>
              <linearGradient id="heroLineGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.02" />
                <stop offset="50%" stopColor="var(--accent-cyan)" stopOpacity="0.2" />
                <stop offset="100%" stopColor="var(--accent)" stopOpacity="0.02" />
              </linearGradient>
              <linearGradient id="heroLineGrad2" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="var(--accent-purple)" stopOpacity="0.02" />
                <stop offset="50%" stopColor="var(--accent)" stopOpacity="0.15" />
                <stop offset="100%" stopColor="var(--accent-cyan)" stopOpacity="0.02" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        <div className="container hero-grid">
          <div className="hero-content">
            <div className="hero-title-badge">
              <span></span> Industrial Trading Partner
            </div>
            
            <div className="hero-brand-block">
              <div className="hero-logo-wrapper">
                <img src={logoImg} className="hero-logo-large" alt="iTech Enterprise Brand Logo" />
              </div>
              <div className="hero-brand-text">
                <h1 className="hero-title">
                  iTech Enterprise
                </h1>
                <span className="hero-brand-tagline">Electrical & Electronics</span>
              </div>
            </div>

            <p className="hero-subtitle">
              Trading in premium Electrical & Electronics Products. Discover high-performance industrial supplies, wiring systems, and custom accessories.
            </p>
            <div className="hero-ctas">
              <a href="#products" className="glowing-btn hero-btn">
                View Products <IconChevronRight />
              </a>
              <a href="#contact" className="hero-btn hero-btn-outline">
                Contact Now
              </a>
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-glowing-ring"></div>
            <div className="visual-glowing-ring-2"></div>
            <div className="visual-core">
              <div className="visual-display-card glassmorphism">
                <span style={{ fontSize: '10px', textTransform: 'uppercase', color: 'var(--accent)', fontWeight: '600', letterSpacing: '0.1em' }}>Live Inventory Status</span>
                <h3 style={{ fontSize: '18px', marginTop: '4px', marginBottom: '12px' }}>Trading Catalog</h3>
                <div style={{ height: '1px', background: 'var(--border)', margin: '10px 0' }}></div>
                
                <div className="tech-stat-grid">
                  <div className="tech-stat-box">
                    <div className="num">3+</div>
                    <div className="label">Product Lines</div>
                  </div>
                  <div className="tech-stat-box">
                    <div className="num">17+</div>
                    <div className="label">Core Categories</div>
                  </div>
                </div>
                <div className="tech-stat-box" style={{ marginTop: '12px', textAlign: 'center' }}>
                  <span className="glow-text-orange" style={{ color: 'var(--accent)', fontWeight: '700', fontSize: '13px' }}>100% Genuine Certified</span>
                </div>
              </div>
            </div>
            
            <div className="floating-element float-1">
              <span style={{ color: 'var(--accent)' }}>⚡</span> Industrial Quality
            </div>
            <div className="floating-element float-2">
              <span style={{ color: '#25d366' }}>✔</span> WhatsApp Enquiry Ready
            </div>
          </div>
        </div>
      </header>

      {/* 3. ABOUT SECTION */}
      <section id="about" className="glassmorphism-section">
        {/* Local Circuit Path Network */}
        <div className="section-network-bg">
          <svg width="100%" height="100%" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M100 100 H300 V300 H500 V600 H900" stroke="url(#aboutCircuit)" strokeWidth="2" strokeLinecap="round" strokeDasharray="15, 10">
              <animate attributeName="stroke-dashoffset" values="300;0" dur="15s" repeatCount="indefinite" />
            </path>
            <path d="M1200 150 H1000 V400 H800 V200 H400" stroke="url(#aboutCircuit2)" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="8, 12">
              <animate attributeName="stroke-dashoffset" values="-200;0" dur="20s" repeatCount="indefinite" />
            </path>
            <rect x="296" y="296" width="8" height="8" rx="2" fill="var(--accent)" filter="drop-shadow(0 0 4px var(--accent))"/>
            <rect x="496" y="296" width="8" height="8" rx="2" fill="var(--accent-cyan)" filter="drop-shadow(0 0 4px var(--accent-cyan))"/>
            <rect x="796" y="196" width="8" height="8" rx="2" fill="var(--accent-purple)" filter="drop-shadow(0 0 4px var(--accent-purple))"/>
            <defs>
              <linearGradient id="aboutCircuit" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.25" />
                <stop offset="100%" stopColor="var(--accent-cyan)" stopOpacity="0.05" />
              </linearGradient>
              <linearGradient id="aboutCircuit2" x1="1" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--accent-purple)" stopOpacity="0.2" />
                <stop offset="100%" stopColor="var(--accent)" stopOpacity="0.02" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        <div className="container about-grid">
          <div className="about-cards bento-grid">
            <div className="category-card bento-card-large glassmorphism">
              <div className="category-icon-box">
                <IconIndustrial />
              </div>
              <h3 className="category-title">Industrial Products</h3>
              <p className="category-desc">Heavy-duty power cables, distribution boards, circuit breakers, and switches engineered for manufacturing hubs.</p>
              <div className="bento-badge">Premium</div>
            </div>
            
            <div className="category-card bento-card-medium glassmorphism">
              <div className="category-icon-box">
                <IconElectronic />
              </div>
              <h3 className="category-title">Electronic Accessories</h3>
              <p className="category-desc">Surveillance CCTV configurations, UPS, stabilizers, power adapters, SMPS, and industrial sensors.</p>
            </div>
            
            <div className="category-card bento-card-medium glassmorphism">
              <div className="category-icon-box">
                <IconHarness />
              </div>
              <h3 className="category-title">Wiring Harness</h3>
              <p className="category-desc">Precise custom wiring harnesses designed for specific layout needs, automotive and machinery assemblies.</p>
            </div>
            
            <div className="category-card bento-card-wide glassmorphism">
              <div className="category-icon-box">
                <IconCable />
              </div>
              <h3 className="category-title">Cable Solutions</h3>
              <p className="category-desc">High current copper cables, flexible multicore cords, and connector sets for seamless interfaces.</p>
            </div>
          </div>

          <div className="about-text">
            <span className="section-tag">About Our Company</span>
            <h2 className="section-title">Reliable Trade in Industrial Technologies</h2>
            <p className="highlight">
              “We supply all kinds of Electrical and Electronics Industrial Products, Accessories, All Types of Cables and Wiring Harness Solutions.”
            </p>
            <p>
              Located in Chennai, India, iTech Enterprise has built a stellar reputation as a dedicated distributor of high-integrity industrial materials. By bridging top-tier manufacturers with end-point engineering facilities, we assure prompt distribution of safety-standard compliant electrical gear.
            </p>
            <div className="about-stat-row">
              <div className="about-stat-item">
                <span className="about-stat-val">100%</span>
                <span className="about-stat-lbl">Certified Products</span>
              </div>
              <div className="about-stat-item">
                <span className="about-stat-val">Fast</span>
                <span className="about-stat-lbl">Pan-India Logistics</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. PRODUCTS SECTION */}
      <section id="products">
        {/* Dotted network flow */}
        <div className="section-network-bg">
          <svg width="100%" height="100%" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M-50 200 H1500" stroke="url(#prodLine)" strokeWidth="1" strokeDasharray="5, 10">
              <animate attributeName="stroke-dashoffset" values="100;0" dur="10s" repeatCount="indefinite" />
            </path>
            <path d="M-50 400 H1500" stroke="url(#prodLine2)" strokeWidth="1.5" strokeDasharray="10, 15">
              <animate attributeName="stroke-dashoffset" values="-150;0" dur="14s" repeatCount="indefinite" />
            </path>
            <defs>
              <linearGradient id="prodLine" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="var(--accent-cyan)" stopOpacity="0.02" />
                <stop offset="50%" stopColor="var(--accent-cyan)" stopOpacity="0.2" />
                <stop offset="100%" stopColor="var(--accent-cyan)" stopOpacity="0.02" />
              </linearGradient>
              <linearGradient id="prodLine2" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="var(--accent-purple)" stopOpacity="0.02" />
                <stop offset="50%" stopColor="var(--accent)" stopOpacity="0.15" />
                <stop offset="100%" stopColor="var(--accent-purple)" stopOpacity="0.02" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        <div className="container">
          <div className="section-header">
            <span className="section-tag">Product Catalog</span>
            <h2 className="section-title">Explore Our Range</h2>
            <p className="section-desc">
              Browse our diverse list of premium electrical gear, components, and wiring harness solutions. Click 'Enquiry Now' to get dynamic pricing and specifications.
            </p>
          </div>

          {/* Tab Filter */}
          <div className="products-filter">
            {['All', 'Electrical', 'Electronic', 'Wiring'].map((tab) => (
              <button 
                key={tab}
                className={`filter-btn ${activeTab === tab ? 'active' : ''}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab} {tab !== 'All' ? 'Products' : ''}
              </button>
            ))}
          </div>

          {/* Product Cards Grid */}
          <div className="products-grid">
            {filteredProducts.map((product) => (
              <div key={product.id} className="product-card glassmorphism">
                <div className="product-image-container">
                  <span className="product-tag">{product.category}</span>
                  <div className="product-illus-box">
                    {product.icon}
                  </div>
                </div>
                <div className="product-body">
                  <h3 className="product-title">{product.title}</h3>
                  <p className="product-desc">{product.desc}</p>
                  <button 
                    className="product-btn" 
                    onClick={() => handleEnquiryTrigger(product)}
                  >
                    Enquiry Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. WHY CHOOSE US SECTION */}
      <section id="why-choose-us" className="glassmorphism-section">
        {/* High tech node mesh */}
        <div className="section-network-bg">
          <svg width="100%" height="100%" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M100 150 L500 250 L900 180 L1300 220" stroke="url(#whyMesh)" strokeWidth="1.5" strokeDasharray="12, 8">
              <animate attributeName="stroke-dashoffset" values="200;0" dur="12s" repeatCount="indefinite" />
            </path>
            {/* Pulse nodes */}
            <circle cx="500" cy="250" r="4" fill="var(--accent)" filter="drop-shadow(0 0 5px var(--accent))"/>
            <circle cx="900" cy="180" r="4" fill="var(--accent-cyan)" filter="drop-shadow(0 0 5px var(--accent-cyan))"/>
            <defs>
              <linearGradient id="whyMesh" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.05" />
                <stop offset="50%" stopColor="var(--accent-cyan)" stopOpacity="0.25" />
                <stop offset="100%" stopColor="var(--accent-purple)" stopOpacity="0.05" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        <div className="container">
          <div className="section-header">
            <span className="section-tag">Why iTech Enterprise</span>
            <h2 className="section-title">Engineered For Reliability</h2>
            <p className="section-desc">
              We focus on delivering excellent products on-time, giving industrial companies the tools they need to stay productive.
            </p>
          </div>

          <div className="why-grid">
            <div className="why-card glassmorphism">
              <div className="why-icon-box">
                <IconGenuine />
              </div>
              <h3 className="why-title">Genuine Products</h3>
              <p className="why-desc">We trade only in authentic, certified electrical components from reputed national and global manufacturers.</p>
            </div>

            <div className="why-card glassmorphism">
              <div className="why-icon-box">
                <IconDelivery />
              </div>
              <h3 className="why-title">Fast Delivery</h3>
              <p className="why-desc">Our optimized shipping pipeline ensures that all parts reach your factory floors on or ahead of time.</p>
            </div>

            <div className="why-card glassmorphism">
              <div className="why-icon-box">
                <IconQuality />
              </div>
              <h3 className="why-title">Industrial Quality</h3>
              <p className="why-desc">Tested products with high thermal efficiency, surge protection, and robust insulation ratings.</p>
            </div>

            <div className="why-card glassmorphism">
              <div className="why-icon-box">
                <IconPrice />
              </div>
              <h3 className="why-title">Affordable Price</h3>
              <p className="why-desc">Competitive commercial trading rates that maximize utility value for bulk industry orders.</p>
            </div>

            <div className="why-card glassmorphism">
              <div className="why-icon-box">
                <IconSupport />
              </div>
              <h3 className="why-title">Customer Support</h3>
              <p className="why-desc">Direct technical assistance, order tracking help, and tailored cabling design consulting.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. BRANDS SLIDER */}
      <section id="brands" className="brands-section">
        <div className="container brands-container">
          <h3 className="brands-title">Authorized Brands</h3>
          <div className="brands-slider">
            <div className="brands-track">
              {/* Set of brands repeated for infinite scrolling effect */}
              {['Havells', 'Philips', 'Anchor', 'Syska', 'V-Guard', 'Havells', 'Philips', 'Anchor', 'Syska', 'V-Guard'].map((brand, idx) => (
                <div key={idx} className="brand-item">
                  <span style={{ color: 'white', marginRight: '6px' }}>♦</span>
                  {brand.toUpperCase()}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. CONTACT SECTION */}
      <section id="contact">
        {/* Local network connectors */}
        <div className="section-network-bg">
          <svg width="100%" height="100%" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M150 100 Q450 300 700 200 T1300 450" stroke="url(#contactGrad)" strokeWidth="1.5" strokeDasharray="8, 12">
              <animate attributeName="stroke-dashoffset" values="300;0" dur="18s" repeatCount="indefinite" />
            </path>
            <defs>
              <linearGradient id="contactGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.05" />
                <stop offset="50%" stopColor="var(--accent-cyan)" stopOpacity="0.2" />
                <stop offset="100%" stopColor="var(--accent-purple)" stopOpacity="0.05" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        <div className="container">
          <div className="section-header">
            <span className="section-tag">Get In Touch</span>
            <h2 className="section-title">Contact Our Sales Team</h2>
            <p className="section-desc">
              Have questions or want to request custom wiring harness assemblies? Connect with us via Call, WhatsApp, Email, or visit our office.
            </p>
          </div>

          <div className="contact-grid">
            <div className="contact-info">
              {/* Call Card */}
              <div className="contact-card glassmorphism">
                <div className="contact-icon">
                  <IconPhone />
                </div>
                <div className="contact-details">
                  <h3>Call Support</h3>
                  <p style={{ fontSize: '18px', fontWeight: '700', color: 'var(--accent)', marginTop: '4px' }}>
                    +91 9600998419
                  </p>
                  <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginTop: '2px' }}>
                    Available Mon - Sat, 9:00 AM - 7:00 PM IST
                  </p>
                </div>
              </div>

              {/* Email Card */}
              <div className="contact-card glassmorphism">
                <div className="contact-icon">
                  <IconMail />
                </div>
                <div className="contact-details">
                  <h3>Email Enquiry</h3>
                  <p style={{ fontSize: '16px', fontWeight: '600', marginTop: '4px' }}>
                    itech.cpi@gmail.com
                  </p>
                  <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginTop: '2px' }}>
                    Expect response times within 24 business hours.
                  </p>
                </div>
              </div>

              {/* Address Card */}
              <div className="contact-card glassmorphism">
                <div className="contact-icon">
                  <IconMapPin />
                </div>
                <div className="contact-details">
                  <h3>Registered Office Address</h3>
                  <p style={{ fontSize: '14px', lineHeight: '1.6', marginTop: '4px' }}>
                    No.77, 2nd Street, Krishnaveni Ammal Nagar,<br />
                    Iyyappanthangal, Chennai - 600056
                  </p>
                </div>
              </div>

              {/* Fast Action Buttons */}
              <div className="contact-actions">
                <a 
                  href="https://wa.me/919600998419?text=Hello%20iTech%20Enterprise,%20I%20have%20an%20enquiry%20regarding%20electrical%20and%20electronics%20products." 
                  target="_blank" 
                  className="action-btn action-btn-whatsapp"
                  rel="noopener noreferrer"
                >
                  <IconWhatsApp /> WhatsApp
                </a>
                <a href="tel:+919600998419" className="action-btn action-btn-call">
                  <IconPhone /> Call Now
                </a>
                <a href="mailto:itech.cpi@gmail.com?subject=Product%20Enquiry%20-%20iTech%20Enterprise" className="action-btn action-btn-email">
                  <IconMail /> Email Us
                </a>
              </div>
            </div>

            {/* Google Map Card */}
            <div className="map-card glassmorphism">
              {/* Google Maps Iframe matching address */}
              <iframe 
                title="iTech Enterprise Location Map"
                src="https://maps.google.com/maps?q=Krishnaveni+Ammal+Nagar,+Iyyappanthangal,+Chennai&t=&z=15&ie=UTF8&iwloc=&output=embed" 
                allowFullScreen="" 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* 8. FOOTER */}
      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <div className="logo-container footer-logo">
                <img src={logoImg} className="logo-img" alt="iTech Enterprise Logo" />
                <div className="logo-text">
                  iTech Enterprise
                  <span className="logo-sub">Electrical & Electronics</span>
                </div>
              </div>
              <p className="footer-desc">
                Leading distributor and trader of top-tier industrial cables, electronic adapters, modular breakers, and tailored wiring harness setups.
              </p>
            </div>

            <div>
              <h3 className="footer-title">Quick Links</h3>
              <ul className="footer-links">
                <li><a href="#home">Home</a></li>
                <li><a href="#products">Products Range</a></li>
                <li><a href="#about">About Company</a></li>
                <li><a href="#brands">Partner Brands</a></li>
                <li><a href="#contact">Contact Details</a></li>
              </ul>
            </div>

            <div>
              <h3 className="footer-title">Contact details</h3>
              <ul className="footer-contact-list">
                <li className="footer-contact-item">
                  <IconMapPin />
                  <span>No.77, 2nd Street, Krishnaveni Ammal Nagar, Iyyappanthangal, Chennai - 600056</span>
                </li>
                <li className="footer-contact-item">
                  <IconPhone />
                  <span>+91 9600998419</span>
                </li>
                <li className="footer-contact-item">
                  <IconMail />
                  <span>itech.cpi@gmail.com</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <p className="copyright">
              © {new Date().getFullYear()} iTech Enterprise. All Rights Reserved. Designed for Industrial Excellence.
            </p>
            <div className="social-links">
              <a href="https://wa.me/919600998419" className="social-icon" aria-label="WhatsApp Link" target="_blank" rel="noopener noreferrer">
                <IconWhatsApp />
              </a>
              <a href="tel:+919600998419" className="social-icon" aria-label="Call Link">
                <IconPhone />
              </a>
              <a href="mailto:itech.cpi@gmail.com" className="social-icon" aria-label="Email Link">
                <IconMail />
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* 9. ENQUIRY MODAL */}
      <div className={`modal-overlay ${enquiryModalOpen ? 'open' : ''}`} onClick={closeEnquiryModal}>
        <div className="modal-container glassmorphism" onClick={(e) => e.stopPropagation()}>
          <button className="close-btn" onClick={closeEnquiryModal} aria-label="Close modal">×</button>
          
          <h3 className="modal-title">Request Quotation</h3>
          <p className="modal-subtitle">
            Product: <span style={{ color: 'var(--accent)', fontWeight: '600' }}>{selectedProduct?.title}</span>
          </p>

          <form onSubmit={handleWhatsAppSubmit}>
            <div className="form-group">
              <label className="form-label" htmlFor="custName">Your Name *</label>
              <input 
                type="text" 
                id="custName"
                name="name" 
                className="form-input" 
                value={formData.name} 
                onChange={handleInputChange} 
                placeholder="e.g. John Doe"
                required 
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="custPhone">Phone Number *</label>
              <input 
                type="tel" 
                id="custPhone"
                name="phone" 
                className="form-input" 
                value={formData.phone} 
                onChange={handleInputChange} 
                placeholder="e.g. +91 98765 43210"
                required 
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="custEmail">Email Address</label>
              <input 
                type="email" 
                id="custEmail"
                name="email" 
                className="form-input" 
                value={formData.email} 
                onChange={handleInputChange} 
                placeholder="e.g. name@company.com" 
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="custQty">Estimated Quantity Required</label>
              <input 
                type="number" 
                id="custQty"
                name="quantity" 
                className="form-input" 
                value={formData.quantity} 
                onChange={handleInputChange} 
                min="1" 
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="custMsg">Inquiry Message</label>
              <textarea 
                id="custMsg"
                name="message" 
                className="form-input" 
                value={formData.message} 
                onChange={handleInputChange}
              />
            </div>

            <div className="submit-btn-row">
              <button 
                type="submit" 
                className="modal-submit-btn modal-submit-btn-whatsapp"
              >
                <IconWhatsApp /> Send via WhatsApp
              </button>
              <button 
                type="button" 
                className="modal-submit-btn modal-submit-btn-email"
                onClick={handleEmailSubmit}
              >
                <IconSend /> Send via Email
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}

export default App;

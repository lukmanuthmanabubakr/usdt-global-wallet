const fontLink = document.createElement('link')
fontLink.href = 'https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&family=Sora:wght@400;600;700;800&display=swap'
fontLink.rel = 'stylesheet'
document.head.appendChild(fontLink)

const styleTag = document.createElement('style')
styleTag.textContent = `
  @keyframes pulse {
    0%, 80%, 100% { transform: scale(0.6); opacity: 0.4; }
    40% { transform: scale(1); opacity: 1; }
  }
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(28px); }
    to { opacity: 1; transform: translateY(0); }
  }
  @keyframes scaleIn {
    from { opacity: 0; transform: scale(0.92); }
    to { opacity: 1; transform: scale(1); }
  }
  @keyframes waveFlow1 {
    0%, 100% { d: path("M0,60 C180,110 360,20 540,70 C720,120 900,15 1080,65 C1260,115 1380,40 1440,55 L1440,130 L0,130 Z"); }
    50% { d: path("M0,75 C200,25 380,115 560,60 C740,5 920,100 1100,55 C1240,22 1370,90 1440,65 L1440,130 L0,130 Z"); }
  }
  @keyframes waveFlow2 {
    0%, 100% { d: path("M0,80 C200,30 400,120 600,75 C800,30 1000,105 1200,60 C1310,38 1390,85 1440,70 L1440,130 L0,130 Z"); }
    50% { d: path("M0,65 C220,115 420,30 620,80 C820,130 1020,25 1220,72 C1320,95 1400,48 1440,58 L1440,130 L0,130 Z"); }
  }
  @keyframes waveFlow3 {
    0%, 100% { d: path("M0,100 C150,60 320,125 520,90 C720,55 900,115 1100,78 C1260,50 1370,102 1440,88 L1440,130 L0,130 Z"); }
    50% { d: path("M0,88 C170,128 340,60 540,100 C740,140 940,68 1120,92 C1280,112 1380,72 1440,80 L1440,130 L0,130 Z"); }
  }
  @keyframes floatPhone {
    0%, 100% { transform: translateY(0px) rotate(-4deg); }
    50% { transform: translateY(-12px) rotate(-4deg); }
  }
  @keyframes floatPhone2 {
    0%, 100% { transform: translateY(-8px) rotate(3deg); }
    50% { transform: translateY(8px) rotate(3deg); }
  }
  @keyframes chartPulse {
    0%, 100% { opacity: 0.7; }
    50% { opacity: 1; }
  }
  .fade-up { animation: fadeUp 0.7s ease both; }
  .fade-up-2 { animation: fadeUp 0.7s ease 0.15s both; }
  .fade-up-3 { animation: fadeUp 0.7s ease 0.3s both; }
  .fade-up-4 { animation: fadeUp 0.7s ease 0.45s both; }
  .scale-in { animation: scaleIn 0.8s ease 0.2s both; }
  .float-phone-1 { animation: floatPhone 4s ease-in-out infinite; }
  .float-phone-2 { animation: floatPhone2 5s ease-in-out infinite; }
  .wave-path-1 { animation: waveFlow1 8s ease-in-out infinite; }
  .wave-path-2 { animation: waveFlow2 10s ease-in-out 1s infinite; }
  .wave-path-3 { animation: waveFlow3 7s ease-in-out 2s infinite; }
`
document.head.appendChild(styleTag)
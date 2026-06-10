import React, { useState, useEffect } from 'react';
import { Users, Mail, FileText, Database, ArrowLeft, BarChart3 } from 'lucide-react';

function App() {
  const [view, setView] = useState('main'); // 'main' or 'vendors'
  const [stats, setStats] = useState({ emails: '...', offers: '...', database: '...' });

  useEffect(() => {
    if (view === 'vendors') {
      fetch('http://localhost:5000/api/stats/vendors')
        .then(res => res.json())
        .then(data => setStats(data))
        .catch(err => console.error("Chyba při načítání statistik:", err));
    }
  }, [view]);

  const MainMenu = () => (
    <div className="grid">
      <div className="button-card" onClick={() => setView('vendors')}>
        <Users size={24} color="#800020" />
        <p>Vendoři</p>
      </div>
      <div className="button-card">
        <BarChart3 size={24} color="#a1a1aa" />
        <p>Statistiky</p>
      </div>
      <div className="button-card">
        <Mail size={24} color="#a1a1aa" />
        <p>Maily</p>
      </div>
      <div className="button-card">
        <Database size={24} color="#a1a1aa" />
        <p>Databáze</p>
      </div>
      {/* Placeholder pady pro DJ look */}
      {[...Array(28)].map((_, i) => (
        <div key={i} className="button-card" style={{opacity: 0.3}}>
          <div style={{width: 4, height: 4, borderRadius: '50%', backgroundColor: '#333'}}></div>
        </div>
      ))}
    </div>
  );

  const VendorMenu = () => (
    <>
      <button className="back-btn" onClick={() => setView('main')}>
        <ArrowLeft size={14} style={{marginRight: '8px'}}/> BACK_TO_ROOT
      </button>
      <div className="stats-display">
        <div>MAILS: {stats.emails}</div>
        <div>OFFERS: {stats.offers}</div>
        <div>DB_EXP: {stats.database}</div>
      </div>
      <div className="grid">
        <div className="button-card"><Mail size={24} color="#800020" /><p>Maily</p></div>
        <div className="button-card"><FileText size={24} color="#800020" /><p>Nabídka</p></div>
        <div className="button-card"><Database size={24} color="#800020" /><p>DB_EML</p></div>
        {[...Array(29)].map((_, i) => (
          <div key={i} className="button-card" style={{opacity: 0.1}}></div>
        ))}
      </div>
    </>
  );


  return (
    <div id="dashboard-container">
      <h1 className="title">
        {view === 'main' ? 'Modern AI Dashboard' : 'Správa Vendorů'}
      </h1>
      {view === 'main' ? <MainMenu /> : <VendorMenu />}
    </div>
  );
}

export default App;

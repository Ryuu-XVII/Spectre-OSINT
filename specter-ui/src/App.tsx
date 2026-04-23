import { useState } from 'react';
import { Search, Radar, Download, ShieldAlert, SlidersHorizontal, User, ExternalLink, Zap } from 'lucide-react';

interface AccountResult {
  platform: string;
  url: string;
  intel?: {
    bio: string;
    image: string;
  };
}

function App() {
  const [username, setUsername] = useState('');
  const [results, setResults] = useState<AccountResult[]>([]);
  const [isScanning, setIsScanning] = useState(false);
  const [error, setError] = useState('');
  const [timeoutSec, setTimeoutSec] = useState(5);
  const [nsfw, setNsfw] = useState(false);

  const [selectedIntel, setSelectedIntel] = useState<AccountResult | null>(null);
  const [pivotUrls, setPivotUrls] = useState<Record<string, string> | null>(null);

  const fetchPivots = async (imageUrl: string) => {
    try {
      const response = await fetch(`/api/intel/visual-pivot?url=${encodeURIComponent(imageUrl)}`);
      const data = await response.json();
      setPivotUrls(data);
    } catch (e) {
      console.error("Pivot fetch failed", e);
    }
  };

  const handleSearch = async (e?: React.FormEvent, overrideUsername?: string) => {
    if (e) e.preventDefault();
    const targetUser = overrideUsername || username;
    if (!targetUser.trim() || isScanning) return;

    if (overrideUsername) setUsername(overrideUsername);
    setResults([]);
    setError('');
    setIsScanning(true);
    setSelectedIntel(null);

    try {
      const response = await fetch(`/api/search/${targetUser}?timeout=${timeoutSec}&nsfw=${nsfw}`);
      
      if (!response.body) throw new Error('No readable stream');
      const reader = response.body.getReader();
      const decoder = new TextDecoder('utf-8');

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value, { stream: true });
        const lines = chunk.split('\n');

        for (const line of lines) {
          if (line.startsWith('data: ')) {
            const data = line.replace('data: ', '').trim();
            
            if (data === '[DONE]') {
              setIsScanning(false);
              break;
            }

            // Handle Enriched Intel Data
            if (data.startsWith('INTEL:')) {
              try {
                const enriched = JSON.parse(data.replace('INTEL:', ''));
                setResults(prev => {
                  if (prev.find(r => r.platform === enriched.platform)) return prev;
                  return [...prev, { 
                    platform: enriched.platform, 
                    url: enriched.url, 
                    intel: enriched.intel 
                  }];
                });
                continue;
              } catch (e) {
                console.error("Failed to parse intel", e);
              }
            }

            // Handle Errors from Stream
            if (data.startsWith('[STREAM ERROR]') || data.startsWith('[INTERNAL ERROR]')) {
              setError(data);
              continue;
            }

            // Handle Standard Spectre Output
            if (data.includes('[+]')) {
              const cleaned = data.replace('[+]', '').trim();
              const splitIndex = cleaned.indexOf(':');
              if (splitIndex > -1) {
                const platform = cleaned.substring(0, splitIndex).trim();
                const url = cleaned.substring(splitIndex + 1).trim();
                
                setResults(prev => {
                  if (prev.find(r => r.platform === platform)) return prev;
                  return [...prev, { platform, url }];
                });
              }
            }
          }
        }
      }
      setIsScanning(false);
    } catch (err) {
      console.error(err);
      setError('Connection to backend failed. Make sure Specter API is running.');
      setIsScanning(false);
    }
  };

  const getDomain = (url: string) => {
    try {
      return new URL(url).hostname;
    } catch {
      return '';
    }
  };

  const exportCSV = () => {
    if (results.length === 0) return;
    const csvContent = "data:text/csv;charset=utf-8," + 
      "Platform,URL,Bio\n" + 
      results.map(r => `"${r.platform}","${r.url}","${r.intel?.bio || ''}"`).join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `specter_${username}_results.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const getCategory = (platform: string, url: string) => {
    const p = platform.toLowerCase();
    const u = url.toLowerCase();
    
    // Social Media / Mainstream (Prioritize Safe Platforms)
    if (p.includes('twitter') || p.includes('facebook') || p.includes('instagram') || p.includes('tiktok') || p.includes('snapchat') || p.includes('reddit') || p.includes('bsky') || p.includes('mastodon') || p.includes('vk') || p.includes('weibo') || p.includes('pinterest') || p.includes('youtube') || p.includes('telegram') || p.includes('threads') || p.includes('rumble') || p.includes('truth social') || p.includes('kick') || p.includes('bereal') || p.includes('lemon8')) return 'Social Media';

    // Explicit known NSFW platforms
    if (p.includes('porn') || p.includes('cam') || (p.includes('tube') && !p.includes('youtube')) || p.includes('xvideos') || p.includes('nude') || p.includes('onlyfans') || p.includes('fansly') || p.includes('fap') || p.includes('spank') || p.includes('erome') || p.includes('rule34') || p.includes('pornhub') || p.includes('brazzers') || p.includes('chaturbate') || p.includes('redtube')) return 'NSFW';
    
    // Explicit known dating platforms
    if (p.includes('tinder') || p.includes('bumble') || p.includes('okcupid') || p.includes('match') || p.includes('badoo') || p.includes('dating') || p.includes('coffee') || p.includes('hinge') || p.includes('poF')) return 'Dating';
    
    // Financial & Crypto
    if (p.includes('crypto') || p.includes('bitcoin') || p.includes('coin') || p.includes('binance') || p.includes('opensea') || p.includes('paypal') || p.includes('venmo') || p.includes('cashapp') || p.includes('trading') || p.includes('robinhood') || p.includes('revolut') || p.includes('stripe') || p.includes('wise') || p.includes('monzo') || p.includes('wallet') || u.includes('tradingview')) return 'Finance & Crypto';

    // Freelancing & Professional
    if (p.includes('fiverr') || p.includes('upwork') || p.includes('freelance') || p.includes('linkedin') || p.includes('resume') || p.includes('portfolio') || p.includes('patreon') || p.includes('glassdoor') || p.includes('indeed') || p.includes('career') || p.includes('job')) return 'Freelance & Pro';

    // Writing & Blogging
    if (p.includes('blog') || p.includes('write') || p.includes('medium') || p.includes('substack') || p.includes('wordpress') || p.includes('wattpad') || p.includes('fanfiction') || p.includes('archive') || p.includes('author') || p.includes('quora')) return 'Writing & Blogs';

    // Education & Research
    if (p.includes('edu') || p.includes('academia') || p.includes('learning') || p.includes('skill') || p.includes('course') || p.includes('student') || p.includes('university') || p.includes('research') || p.includes('science')) return 'Education & Research';

    // Shopping & Marketplace
    if (p.includes('shop') || p.includes('amazon') || p.includes('ebay') || p.includes('store') || p.includes('market') || p.includes('sale') || p.includes('bazaar') || p.includes('classified')) return 'Shopping & Market';

    // Forums & Communities
    if (p.includes('forum') || p.includes('board') || p.includes('community') || p.includes('discuss') || u.includes('forum') || u.includes('community') || p.includes('chan') || p.includes('bbs') || p.includes('thread')) return 'Forums';
    
    // Developer & Tech
    if (p.includes('code') || p.includes('dev') || p.includes('git') || p.includes('hack') || p.includes('stack') || p.includes('program') || p.includes('linux') || p.includes('tech') || p.includes('cyber') || p.includes('bug')) return 'Developer & Tech';
    
    // Gaming
    if (p.includes('game') || p.includes('play') || p.includes('xbox') || p.includes('psn') || p.includes('steam') || p.includes('twitch') || p.includes('chess') || p.includes('craft') || p.includes('blitz') || p.includes('roblox') || p.includes('discord')) return 'Gaming';
    
    // Creativity, Music & Design
    if (p.includes('art') || p.includes('design') || p.includes('photo') || p.includes('music') || p.includes('sound') || p.includes('video') || p.includes('draw') || p.includes('behance') || p.includes('dribbble') || p.includes('audio') || p.includes('spotify') || p.includes('bandcamp') || p.includes('mixcloud') || p.includes('soundcloud') || p.includes('figma') || p.includes('canva') || p.includes('vimeo')) return 'Creative & Media';
    
    return 'Other';
  };

  const groupedResults = results.reduce((acc, result) => {
    const category = getCategory(result.platform, result.url);
    if (!acc[category]) acc[category] = [];
    acc[category].push(result);
    return acc;
  }, {} as Record<string, AccountResult[]>);

  const detectHandles = (text: string) => {
    const matches = text.match(/@[\w.]+/g);
    return matches ? matches.map(m => m.substring(1)) : [];
  };

  const renderGroup = (category: string, items: AccountResult[]) => (
    <div key={category} className="category-group">
      <h2 className="category-title">{category} <span className="category-count">{items.length}</span></h2>
      <div className="results-grid">
        {items.map((result, index) => {
          const handles = result.intel?.bio ? detectHandles(result.intel.bio) : [];
          return (
            <div 
              className="result-card-wrapper" 
              key={result.platform} 
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <div className="result-card-actions">
                {result.intel?.image && (
                  <button 
                    className="icon-action-btn" 
                    title="Visual Pivot Analysis"
                    onClick={() => {
                      setSelectedIntel(result);
                      fetchPivots(result.intel!.image);
                    }}
                  >
                    <Radar size={14} />
                  </button>
                )}
              </div>
              <a 
                href={result.url} 
                target="_blank" 
                rel="noreferrer" 
                className="result-card"
              >
                <div className="card-top">
                  <div className="site-icon">
                    <img 
                      src={result.intel?.image || `https://www.google.com/s2/favicons?domain=${getDomain(result.url)}&sz=64`} 
                      alt={result.platform} 
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.src = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiM2Njc3ODgiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIj48Y2lyY2xlIGN4PSIxMiIgY3k9IjEyIiByPSIxMCIvPjwvc3ZnPg==';
                      }}
                    />
                  </div>
                  <div className="result-info">
                    <div className="platform-name">{result.platform}</div>
                    <div className="profile-url mono">{result.url.replace(/^https?:\/\/(www\.)?/, '')}</div>
                  </div>
                  <ExternalLink size={16} className="ext-icon" />
                </div>
                
                {result.intel?.bio && (
                  <div className="card-bio">
                    <p>{result.intel.bio}</p>
                  </div>
                )}
              </a>

              {handles.length > 0 && (
                <div className="pivot-controls">
                  <span className="pivot-label"><Zap size={12} /> Detected Handles:</span>
                  <div className="handle-badges">
                    {handles.map(h => (
                      <button 
                        key={h} 
                        className="handle-badge" 
                        onClick={(e) => {
                          e.stopPropagation();
                          handleSearch(undefined, h);
                        }}
                      >
                        @{h}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );

  return (
    <>
      <div className="app-bg">
        <div className="mesh-circle circle-1"></div>
        <div className="mesh-circle circle-2"></div>
        <div className="mesh-circle circle-3"></div>
      </div>

      <div className="app-container">
        {isScanning && <div className="scan-line"></div>}
        
        <header>
          <h1 className="title">SPECTER</h1>
        </header>

        <main>
          <div className="search-glass">
            <form className="input-group" onSubmit={(e) => handleSearch(e)}>
              <div className="label-row">
                <label className="input-label">Target Identity / Username</label>
                {isScanning && <div className="scanning-pulse">ACTIVE TRACE</div>}
              </div>
              <div className="controls-grid">
                <div className="search-wrapper">
                  <div className="search-input-box">
                    <Search size={22} className="search-icon" />
                    <input 
                      type="text" 
                      placeholder="Enter target username..." 
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      disabled={isScanning}
                      autoFocus
                    />
                  </div>
                </div>
                <button type="submit" disabled={isScanning || !username.trim()} className="primary-btn">
                  {isScanning ? <><Radar className="radar-spinner" size={24} /> Tracing...</> : 'Initiate Trace'}
                </button>
              </div>
            </form>

            <div className="settings-row">
              <div className="setting-item">
                <SlidersHorizontal size={18} />
                <span>Timeout:</span>
                <input 
                  type="range" 
                  min="1" max="15" 
                  value={timeoutSec} 
                  onChange={(e) => setTimeoutSec(Number(e.target.value))}
                  disabled={isScanning}
                />
                <span className="setting-value">{timeoutSec}s</span>
              </div>
              <label className="setting-item">
                <ShieldAlert size={18} />
                <input 
                  type="checkbox" 
                  className="cyber-checkbox"
                  checked={nsfw} 
                  onChange={(e) => setNsfw(e.target.checked)}
                  disabled={isScanning}
                />
                <span>Include NSFW</span>
              </label>
              <div className="setting-item disabled">
                <User size={18} />
                <span>Intel Scraper: Active</span>
              </div>
              {results.length > 0 && !isScanning && (
                <button className="action-btn" onClick={exportCSV}>
                  <Download size={16} /> Export CSV
                </button>
              )}
            </div>

            {(isScanning || results.length > 0) && (
              <>
                <div className="status-bar">
                  <div className="status-content">
                    {isScanning ? <Radar className="radar-spinner" size={20} /> : <span>Scan Complete</span>}
                    <span>{isScanning ? `Tracing footprint for ${username}...` : `Target: ${username}`}</span>
                  </div>
                  <span className="stats-counter">{results.length} Identities Found</span>
                </div>
                {isScanning && (
                  <div className="progress-container">
                    <div className="progress-bar"></div>
                  </div>
                )}
              </>
            )}

            {error && <div style={{ color: 'var(--accent-color)', fontFamily: 'monospace', marginTop: '1rem' }}>[ERROR] {error}</div>}
          </div>

          <div className="results-container">
            {Object.entries(groupedResults).sort((a,b) => {
              if (a[0] === 'Other') return 1;
              if (b[0] === 'Other') return -1;
              return a[0].localeCompare(b[0]);
            }).map(([category, items]) => renderGroup(category, items))}
          </div>
        </main>
      </div>

      {selectedIntel && (
        <div className="modal-overlay" onClick={() => setSelectedIntel(null)}>
          <div className="modal-content glass-morphism" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3><Radar size={20} /> Visual Pivot Intelligence</h3>
              <button className="close-btn" onClick={() => setSelectedIntel(null)}>×</button>
            </div>
            <div className="modal-body">
              <div className="intel-preview">
                <div className="intel-img-container">
                  <img src={selectedIntel.intel?.image} alt="Target Profile" className="focus-img" />
                  <div className="img-glow"></div>
                </div>
                <div className="intel-meta">
                  <div className="intel-platform">{selectedIntel.platform}</div>
                  <div className="intel-url mono">{selectedIntel.url}</div>
                  <p className="intel-bio">{selectedIntel.intel?.bio || "No biographical metadata extracted."}</p>
                </div>
              </div>
              
              <div className="pivot-grid">
                <div className="pivot-section">
                  <label className="pivot-label">Global Multi-Engine Pivot</label>
                  <div className="pivot-buttons">
                    {pivotUrls ? (
                      <>
                        <a href={pivotUrls.google} target="_blank" rel="noreferrer" className="pivot-btn google">
                          <img src="https://www.google.com/favicon.ico" alt="" /> Google Lens
                        </a>
                        <a href={pivotUrls.yandex} target="_blank" rel="noreferrer" className="pivot-btn yandex">
                          <img src="https://yandex.com/favicon.ico" alt="" /> Yandex Visual
                        </a>
                        <a href={pivotUrls.bing} target="_blank" rel="noreferrer" className="pivot-btn bing">
                          <img src="https://www.bing.com/favicon.ico" alt="" /> Bing Visual
                        </a>
                        <a href={pivotUrls.tineye} target="_blank" rel="noreferrer" className="pivot-btn tineye">
                          <img src="https://tineye.com/favicon.ico" alt="" /> TinEye
                        </a>
                      </>
                    ) : (
                      <div className="pivot-loading">
                        <Radar className="radar-spinner" size={16} /> Generating pivot vectors...
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <p className="footer-note mono">OSINT Pivot Suite v1.0 // SPECTER CORE</p>
            </div>
          </div>
        </div>
      )}

      <svg style={{ position: 'fixed', pointerEvents: 'none', opacity: 0 }}>
        <filter id="refraction">
          <feTurbulence type="fractalNoise" baseFrequency="0.01" numOctaves="3" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="5" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>
    </>
  )
}

export default App;

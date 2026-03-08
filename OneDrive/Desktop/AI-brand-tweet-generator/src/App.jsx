import { useState } from "react";

const STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Mono:ital,wght@0,300;0,400;1,300&display=swap');

  * { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg: #0a0a0f;
    --surface: #12121a;
    --surface2: #1a1a26;
    --border: rgba(255,255,255,0.08);
    --accent: #7c6dfa;
    --accent2: #fa6d8e;
    --text: #f0eeff;
    --muted: #7a7896;
    --tag-bg: rgba(124,109,250,0.12);
  }

  body { background: var(--bg); color: var(--text); font-family: 'Syne', sans-serif; }

  .app {
    min-height: 100vh;
    background: var(--bg);
    position: relative;
    overflow-x: hidden;
  }

  .noise {
    position: fixed; inset: 0; pointer-events: none; z-index: 0;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E");
    opacity: 0.4;
  }

  .glow-orb {
    position: fixed; border-radius: 50%; filter: blur(120px); pointer-events: none; z-index: 0;
  }
  .orb1 { width: 600px; height: 600px; background: rgba(124,109,250,0.08); top: -200px; right: -100px; }
  .orb2 { width: 400px; height: 400px; background: rgba(250,109,142,0.06); bottom: -100px; left: -100px; }

  .container {
    max-width: 780px; margin: 0 auto; padding: 60px 24px 80px;
    position: relative; z-index: 1;
  }

  header { text-align: center; margin-bottom: 56px; }

  .logo-badge {
    display: inline-flex; align-items: center; gap: 8px;
    background: var(--tag-bg); border: 1px solid rgba(124,109,250,0.3);
    border-radius: 100px; padding: 6px 16px; margin-bottom: 28px;
    font-family: 'DM Mono', monospace; font-size: 11px; letter-spacing: 0.12em;
    color: var(--accent); text-transform: uppercase;
  }
  .logo-dot { width: 6px; height: 6px; background: var(--accent); border-radius: 50%; animation: pulse 2s infinite; }
  @keyframes pulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:0.5;transform:scale(0.8)} }

  h1 {
    font-size: clamp(36px, 6vw, 58px); font-weight: 800; line-height: 1.05;
    letter-spacing: -0.03em;
  }
  h1 em { font-style: normal; color: var(--accent); }
  .subtitle { color: var(--muted); margin-top: 14px; font-size: 15px; font-weight: 400; line-height: 1.6; }

  .card {
    background: var(--surface); border: 1px solid var(--border);
    border-radius: 20px; padding: 32px; margin-bottom: 20px;
    backdrop-filter: blur(8px);
  }

  .section-label {
    font-family: 'DM Mono', monospace; font-size: 10px; letter-spacing: 0.15em;
    text-transform: uppercase; color: var(--muted); margin-bottom: 20px;
    display: flex; align-items: center; gap: 10px;
  }
  .section-label::after { content:''; flex:1; height:1px; background: var(--border); }

  .field { margin-bottom: 18px; }
  label { display: block; font-size: 13px; color: var(--muted); margin-bottom: 8px; font-weight: 600; letter-spacing: 0.02em; }

  input, select, textarea {
    width: 100%; background: var(--surface2); border: 1px solid var(--border);
    border-radius: 10px; padding: 12px 16px; color: var(--text);
    font-family: 'Syne', sans-serif; font-size: 14px;
    transition: border-color 0.2s, box-shadow 0.2s; outline: none;
  }
  input:focus, select:focus, textarea:focus {
    border-color: rgba(124,109,250,0.5);
    box-shadow: 0 0 0 3px rgba(124,109,250,0.08);
  }
  textarea { resize: vertical; min-height: 80px; line-height: 1.6; }
  select option { background: var(--surface2); }
  input::placeholder, textarea::placeholder { color: var(--muted); opacity: 0.6; }

  .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; }
  @media(max-width:560px){ .grid-2 { grid-template-columns: 1fr; } }

  .tone-grid {
    display: flex; flex-wrap: wrap; gap: 8px; margin-top: 8px;
  }
  .tone-chip {
    padding: 6px 14px; border-radius: 100px; font-size: 12px; font-weight: 600;
    cursor: pointer; border: 1px solid var(--border); background: transparent;
    color: var(--muted); transition: all 0.15s; font-family: 'Syne', sans-serif;
  }
  .tone-chip:hover { border-color: rgba(124,109,250,0.4); color: var(--text); }
  .tone-chip.selected {
    background: var(--tag-bg); border-color: rgba(124,109,250,0.5); color: var(--accent);
  }

  .btn-generate {
    width: 100%; padding: 16px; background: var(--accent);
    border: none; border-radius: 12px; color: #fff;
    font-family: 'Syne', sans-serif; font-size: 16px; font-weight: 700;
    cursor: pointer; transition: all 0.2s; letter-spacing: 0.01em;
    position: relative; overflow: hidden;
  }
  .btn-generate:hover:not(:disabled) { background: #6a5ce0; transform: translateY(-1px); box-shadow: 0 8px 32px rgba(124,109,250,0.35); }
  .btn-generate:disabled { opacity: 0.6; cursor: not-allowed; transform: none; }

  .loading-state {
    text-align: center; padding: 48px; color: var(--muted);
  }
  .spinner {
    width: 36px; height: 36px; border: 2px solid var(--border);
    border-top-color: var(--accent); border-radius: 50%;
    animation: spin 0.8s linear infinite; margin: 0 auto 16px;
  }
  @keyframes spin { to { transform: rotate(360deg); } }
  .loading-steps { font-family: 'DM Mono', monospace; font-size: 12px; margin-top: 8px; }
  .loading-step { opacity: 0; animation: fadeIn 0.5s forwards; margin-top: 6px; }
  .loading-step:nth-child(1){animation-delay:0.3s}
  .loading-step:nth-child(2){animation-delay:1.2s}
  .loading-step:nth-child(3){animation-delay:2.4s}
  @keyframes fadeIn { to { opacity: 1; } }

  .results { animation: slideUp 0.4s ease; }
  @keyframes slideUp { from { opacity:0; transform:translateY(20px); } to { opacity:1; transform:none; } }

  .voice-section { margin-bottom: 24px; }
  .voice-title {
    font-size: 18px; font-weight: 700; margin-bottom: 16px;
    display: flex; align-items: center; gap: 10px;
  }
  .voice-title span { font-size: 20px; }

  .voice-pills { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 16px; }
  .voice-pill {
    padding: 5px 12px; border-radius: 100px; font-size: 12px; font-weight: 600;
    background: var(--tag-bg); border: 1px solid rgba(124,109,250,0.25); color: var(--accent);
  }

  .voice-bullets { list-style: none; }
  .voice-bullets li {
    padding: 10px 0; border-bottom: 1px solid var(--border);
    font-size: 14px; line-height: 1.6; color: var(--text);
    display: flex; gap: 10px;
  }
  .voice-bullets li:last-child { border-bottom: none; }
  .bullet-icon { color: var(--accent); flex-shrink: 0; margin-top: 2px; }

  .tweets-header {
    display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px;
  }
  .tweets-title { font-size: 18px; font-weight: 700; display: flex; align-items: center; gap: 10px; }
  .tweet-count {
    font-family: 'DM Mono', monospace; font-size: 11px; color: var(--muted);
    background: var(--surface2); padding: 4px 10px; border-radius: 100px;
  }

  .tweet-card {
    background: var(--surface2); border: 1px solid var(--border);
    border-radius: 14px; padding: 18px; margin-bottom: 12px;
    transition: border-color 0.2s, transform 0.2s;
    cursor: default; position: relative;
  }
  .tweet-card:hover { border-color: rgba(124,109,250,0.3); transform: translateX(3px); }

  .tweet-meta {
    display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px;
  }
  .tweet-num {
    font-family: 'DM Mono', monospace; font-size: 10px; color: var(--muted);
    letter-spacing: 0.1em;
  }
  .tweet-type-badge {
    font-size: 10px; font-weight: 600; padding: 3px 10px; border-radius: 100px;
    letter-spacing: 0.05em; text-transform: uppercase;
  }
  .type-engaging { background: rgba(109,250,180,0.1); color: #6dfab4; border: 1px solid rgba(109,250,180,0.2); }
  .type-promotional { background: rgba(250,180,109,0.1); color: #fab46d; border: 1px solid rgba(250,180,109,0.2); }
  .type-witty { background: rgba(250,109,142,0.1); color: var(--accent2); border: 1px solid rgba(250,109,142,0.2); }
  .type-informative { background: rgba(109,180,250,0.1); color: #6db4fa; border: 1px solid rgba(109,180,250,0.2); }

  .tweet-text { font-size: 15px; line-height: 1.65; color: var(--text); }

  .copy-btn {
    position: absolute; top: 14px; right: 14px;
    background: transparent; border: 1px solid var(--border);
    border-radius: 8px; padding: 5px 10px; color: var(--muted);
    font-size: 11px; cursor: pointer; font-family: 'DM Mono', monospace;
    transition: all 0.15s; opacity: 0;
  }
  .tweet-card:hover .copy-btn { opacity: 1; }
  .copy-btn:hover { border-color: rgba(124,109,250,0.4); color: var(--accent); }
  .copy-btn.copied { color: #6dfab4; border-color: rgba(109,250,180,0.3); }

  .btn-reset {
    display: block; margin: 28px auto 0; padding: 12px 28px;
    background: transparent; border: 1px solid var(--border);
    border-radius: 10px; color: var(--muted); font-family: 'Syne', sans-serif;
    font-size: 13px; cursor: pointer; transition: all 0.2s;
  }
  .btn-reset:hover { border-color: rgba(124,109,250,0.4); color: var(--text); }

  .error-box {
    background: rgba(250,109,142,0.08); border: 1px solid rgba(250,109,142,0.2);
    border-radius: 12px; padding: 16px; color: var(--accent2); font-size: 14px;
    margin-top: 16px;
  }
`;

const TONES = ["Witty", "Bold", "Minimal", "Premium", "Humorous", "Informative", "Playful", "Inspirational", "Edgy", "Warm"];
const OBJECTIVES = ["Brand Awareness", "Product Promotion", "Engagement & Community", "Education", "Event / Launch", "Customer Retention"];

function TweetCard({ tweet, index }) {
  const [copied, setCopied] = useState(false);
  const typeMap = {
    engaging: "type-engaging",
    promotional: "type-promotional",
    witty: "type-witty",
    informative: "type-informative",
  };
  const typeClass = typeMap[tweet.type] || "type-engaging";

  const copy = () => {
    navigator.clipboard.writeText(tweet.text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="tweet-card">
      <div className="tweet-meta">
        <span className="tweet-num">TWEET {String(index + 1).padStart(2, "0")}</span>
        <span className={`tweet-type-badge ${typeClass}`}>{tweet.type}</span>
      </div>
      <p className="tweet-text">{tweet.text}</p>
      <button className={`copy-btn ${copied ? "copied" : ""}`} onClick={copy}>
        {copied ? "✓ copied" : "copy"}
      </button>
    </div>
  );
}

export default function App() {
  const [form, setForm] = useState({
    brandName: "", industry: "", objective: "", products: "", tones: [],
  });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const toggleTone = (t) => {
    setForm(f => ({
      ...f,
      tones: f.tones.includes(t) ? f.tones.filter(x => x !== t) : [...f.tones, t].slice(0, 4),
    }));
  };

  const generateMockTweets = (brandName, industry, objective, products, tones) => {
    const brandLower = brandName.toLowerCase();
    
    const brandProfiles = {
      nike: { tones: ["Bold", "Motivational", "Energetic", "Aspirational"], audience: "Athletes and fitness enthusiasts seeking inspiration and performance gear", voice: ["Just Do It mentality", "Empowerment through sport", "Performance-driven", "Community-focused"] },
      zomato: { tones: ["Witty", "Relatable", "Food-lover", "Playful"], audience: "Young professionals and food enthusiasts who value convenience and variety", voice: ["Food obsessed", "Quick-witted humor", "Relatable moments", "Celebration of flavors"] },
      apple: { tones: ["Minimal", "Premium", "Innovative", "Elegant"], audience: "Tech-savvy professionals and creatives seeking elegant solutions", voice: ["Simplicity and elegance", "Innovation without compromise", "Design-focused", "Future-forward thinking"] },
      tesla: { tones: ["Bold", "Innovative", "Disruptive", "Futuristic"], audience: "Early adopters and environmentally conscious tech enthusiasts", voice: ["Electric revolution", "Sustainable future", "Tech innovation", "Bold vision"] },
      starbucks: { tones: ["Warm", "Community-focused", "Inspirational", "Relatable"], audience: "Coffee lovers seeking connection and daily inspiration", voice: ["Moments of connection", "Coffee culture", "Third place philosophy", "Community builders"] },
    };
    
    const profile = brandProfiles[brandLower] || {
      tones: tones.length ? tones : ["Professional", "Engaging", "Innovative", "Authentic"],
      audience: `Customers interested in ${industry || "quality products and services"}`,
      voice: [
        `${brandName} brings innovation and quality to every interaction`,
        `Customer-centric approach with focus on ${objective || "excellence"}`,
        `Committed to delivering value and building trust`,
        `${brandName}: Where quality meets customer satisfaction`
      ]
    };

    const tweets = [
      { type: "engaging", text: `What keeps ${brandName} customers coming back? Quality, consistency, and real care. That's the ${brandName} promise. 💙` },
      { type: "promotional", text: `New season, new energy! ${brandName} is ready to serve you better. Check out what's new this week! 🚀` },
      { type: "witty", text: `People say ${brandName} is too good to be true. We're like "thanks for noticing!" 😎` },
      { type: "informative", text: `Did you know? ${brandName}'s ${objective ? objective.toLowerCase() : "commitment to quality"} has helped thousands achieve their goals. Learn more → [link]` },
      { type: "engaging", text: `Your feedback shapes ${brandName}. Today we're celebrating one of your favorite features! Tell us what's next. 👂` },
      { type: "promotional", text: `Limited time offer: Experience ${brandName} with new benefits. ${form.industry ? `Designed for ${form.industry} enthusiasts.` : "Made for you."}` },
      { type: "witty", text: `${brandName}: Because life's too short for mediocre experiences. 🎯` },
      { type: "informative", text: `Here's how ${form.products || `${brandName}`} makes a difference: proven results, trusted by thousands, built for real life.` },
      { type: "engaging", text: `${brandName} community spotlight: Your stories inspire us every single day. Share your moment #${brandName.replace(/\\s+/g, "")}` },
      { type: "witty", text: `Some brands make promises. ${brandName} makes memories. 🌟` }
    ];

    return {
      brandVoice: {
        toneWords: profile.tones,
        targetAudience: profile.audience,
        bullets: profile.voice
      },
      tweets: tweets
    };
  };

  const generate = async () => {
    if (!form.brandName.trim()) { setError("Please enter a brand name."); return; }
    setError(""); setLoading(true); setResult(null);

    setTimeout(() => {
      try {
        const mockResult = generateMockTweets(form.brandName, form.industry, form.objective, form.products, form.tones);
        setResult(mockResult);
        setLoading(false);
      } catch (e) {
        setError("Something went wrong generating tweets. Please try again.");
        setLoading(false);
      }
    }, 2000);
  };

  return (
    <>
      <style>{STYLES}</style>
      <div className="app">
        <div className="noise" />
        <div className="glow-orb orb1" />
        <div className="glow-orb orb2" />
        <div className="container">
          <header>
            <div className="logo-badge">
              <span className="logo-dot" />
              AI Tweet Generator
            </div>
            <h1>Generate <em>on-brand</em><br />tweets instantly</h1>
            <p className="subtitle">Input your brand details — we'll analyse the voice<br />and craft 10 tweets that actually sound like you.</p>
          </header>

          {!result && (
            <div className="card">
              <div className="section-label">Brand Details</div>

              <div className="grid-2">
                <div className="field">
                  <label>Brand Name *</label>
                  <input placeholder="e.g. Zomato, Nike, Notion…" value={form.brandName}
                    onChange={e => setForm(f => ({ ...f, brandName: e.target.value }))} />
                </div>
                <div className="field">
                  <label>Industry / Category</label>
                  <input placeholder="e.g. Food tech, Sportswear…" value={form.industry}
                    onChange={e => setForm(f => ({ ...f, industry: e.target.value }))} />
                </div>
              </div>

              <div className="field">
                <label>Campaign Objective</label>
                <select value={form.objective} onChange={e => setForm(f => ({ ...f, objective: e.target.value }))}>
                  <option value="">Select objective…</option>
                  {OBJECTIVES.map(o => <option key={o}>{o}</option>)}
                </select>
              </div>

              <div className="field">
                <label>About the Brand's Products / Services</label>
                <textarea placeholder="Briefly describe what the brand offers, its USPs, or anything that defines it…"
                  value={form.products} onChange={e => setForm(f => ({ ...f, products: e.target.value }))} />
              </div>

              <div className="field">
                <label>Brand Tone (pick up to 4)</label>
                <div className="tone-grid">
                  {TONES.map(t => (
                    <button key={t} className={`tone-chip ${form.tones.includes(t) ? "selected" : ""}`}
                      onClick={() => toggleTone(t)}>{t}</button>
                  ))}
                </div>
              </div>

              {error && <div className="error-box">{error}</div>}

              <button className="btn-generate" onClick={generate} disabled={loading} style={{ marginTop: 8 }}>
                {loading ? "Generating…" : "Generate 10 Tweets →"}
              </button>
            </div>
          )}

          {loading && (
            <div className="card loading-state">
              <div className="spinner" />
              <p style={{ fontWeight: 700 }}>Analysing brand voice…</p>
              <div className="loading-steps">
                <div className="loading-step">→ Inferring tone & personality</div>
                <div className="loading-step">→ Mapping content themes</div>
                <div className="loading-step">→ Crafting 10 on-brand tweets</div>
              </div>
            </div>
          )}

          {result && (
            <div className="results">
              <div className="card voice-section">
                <div className="section-label">Brand Voice Analysis</div>
                <div className="voice-title"><span>🎯</span>{form.brandName} — Voice Profile</div>
                <div className="voice-pills">
                  {result.brandVoice.toneWords?.map(w => <span key={w} className="voice-pill">{w}</span>)}
                </div>
                <p style={{ fontSize: 13, color: "var(--muted)", marginBottom: 14 }}>
                  <strong style={{ color: "var(--text)" }}>Target audience: </strong>{result.brandVoice.targetAudience}
                </p>
                <ul className="voice-bullets">
                  {result.brandVoice.bullets?.map((b, i) => (
                    <li key={i}><span className="bullet-icon">◆</span>{b}</li>
                  ))}
                </ul>
              </div>

              <div className="card">
                <div className="tweets-header">
                  <div className="tweets-title"><span>✦</span> Generated Tweets</div>
                  <span className="tweet-count">10 tweets</span>
                </div>
                {result.tweets?.map((tw, i) => <TweetCard key={i} tweet={tw} index={i} />)}
              </div>

              <button className="btn-reset" onClick={() => { setResult(null); setError(""); }}>
                ← Try another brand
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

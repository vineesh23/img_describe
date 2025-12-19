"use client";
import { useState } from "react";

// --- Icons ---
const SunIcon = () => (
  <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
  </svg>
);

const MoonIcon = () => (
  <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
  </svg>
);

export default function Home() {
  const [file, setFile] = useState(null);
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [theme, setTheme] = useState("light");
  const [showError, setShowError] = useState(false);

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  const handleFileChange = (e) => {
    if (e.target.files) {
      setFile(e.target.files[0]);
      setDescription("");
      setShowError(false);
    }
  };

  const handleGenerateClick = () => {
    if (!file) {
      setShowError(true);
      return;
    }
    handleUpload();
  };

  const handleUpload = async () => {
    setLoading(true);
    setDescription("");
    setShowError(false);

    const formData = new FormData();
    formData.append("image", file);

    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();
      if (data.description) {
        setDescription(data.description);
      } else {
        alert("Failed to get description");
      }
    } catch (error) {
      console.error(error);
      alert("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  // --- Styles ---
  const styles = `
    /* GLOBAL TRANSITIONS */
    body, .container, .card, .desc-container, h1, h3, p, div, button, input {
      transition: background-color 0.5s cubic-bezier(0.4, 0, 0.2, 1), 
                  color 0.5s cubic-bezier(0.4, 0, 0.2, 1), 
                  border-color 0.5s ease,
                  transform 0.3s ease,
                  box-shadow 0.3s ease;
    }

    .container {
      min-height: 100vh;
      display: flex;
      flex-direction: column;
      align-items: center;
      padding: 50px 20px;
      font-family: 'Segoe UI', sans-serif;
      position: relative;
      overflow-x: hidden;
    }

    /* THEMES */
    .light { background-color: #f0f2f5; color: #1a1a1a; }
    .light .card { background-color: #ffffff; border: 1px solid #ffffff; box-shadow: 0 10px 40px rgba(0,0,0,0.08); }
    .light .desc-container { background-color: #ffffff; border: 1px solid #e0e0e0; box-shadow: 0 4px 20px rgba(0,0,0,0.05); }
    .light .theme-toggle { background-color: #e4e6eb; color: #333; }

    .dark { background-color: #121212; color: #e0e0e0; }
    .dark .card { background-color: #1e1e1e; border: 1px solid #333; box-shadow: 0 10px 40px rgba(0,0,0,0.5); }
    .dark .desc-container { background-color: #1e1e1e; border: 1px solid #333; }
    .dark .theme-toggle { background-color: #333; color: #fff; }

    /* RAINBOW LINE */
    .rainbow-line {
      height: 8px;
      width: 100%;
      max-width: 600px;
      margin-bottom: 40px;
      border-radius: 4px;
      background: linear-gradient(270deg, #ff0000, #ff7300, #fffb00, #48ff00, #00ffd5, #002bff, #7a00ff, #ff00c8, #ff0000);
      background-size: 200% 100%;
      animation: moveRainbow 3s linear infinite;
    }
    @keyframes moveRainbow { 0% { background-position: 100% 0%; } 100% { background-position: 0% 0%; } }

    /* UI ELEMENTS */
    .theme-toggle {
      position: absolute;
      top: 20px;
      right: 20px;
      border: none;
      cursor: pointer;
      padding: 12px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 50;
    }
    .theme-toggle:hover { transform: scale(1.1) rotate(15deg); }

    .input-field {
      width: 100%;
      padding: 15px;
      margin-bottom: 20px;
      border-radius: 12px;
      border: 2px dashed #ccc;
      cursor: pointer;
    }
    
    .generate-btn {
      width: 100%;
      padding: 16px;
      border: none;
      border-radius: 12px;
      font-size: 1.1rem;
      font-weight: 700;
      cursor: pointer;
      color: white;
      background-color: #0070f3;
      position: relative;
      overflow: hidden;
      transform: scale(1);
    }
    
    /* HOVER EFFECT: Scale & Color Change */
    .generate-btn:hover:not(:disabled) {
      transform: scale(1.05); /* Grow size */
      background-color: #0056b3; /* Darker blue */
      box-shadow: 0 0 20px rgba(0, 112, 243, 0.4);
    }

    .generate-btn.glowing {
      animation: rainbowGlow 1.5s linear infinite;
      background: linear-gradient(90deg, #ff0000, #ffff00, #00ff00, #00ffff, #0000ff, #ff00ff, #ff0000);
      background-size: 300%;
      color: black;
    }
    @keyframes rainbowGlow {
      0% { background-position: 0% 50%; box-shadow: 0 0 20px #ff0000; }
      50% { background-position: 100% 50%; box-shadow: 0 0 40px #00ffff; }
      100% { background-position: 0% 50%; box-shadow: 0 0 20px #ff0000; }
    }

    /* --- ERROR POPUP OVERLAY --- */
    .error-overlay {
      position: fixed;
      top: 0; left: 0; right: 0; bottom: 0;
      background: rgba(0, 0, 0, 0.2);
      backdrop-filter: blur(8px); /* The Blur Effect */
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 1000;
      animation: fadeIn 0.3s ease-out;
    }

    .error-box {
      background: #ff3333;
      color: white;
      padding: 30px 50px;
      border-radius: 20px;
      font-size: 1.5rem;
      font-weight: bold;
      text-align: center;
      box-shadow: 0 20px 60px rgba(255, 0, 0, 0.4);
      cursor: pointer;
      
      /* Animation: Grow from center */
      transform: scale(0.5); 
      animation: popZoom 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
    }

    @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
    @keyframes popZoom { 
      0% { transform: scale(0); opacity: 0; }
      80% { transform: scale(1.1); opacity: 1; }
      100% { transform: scale(1); opacity: 1; }
    }

    /* RESULT STYLING */
    .desc-container {
      margin-top: 40px;
      padding: 30px;
      border-radius: 16px;
      width: 100%;
      max-width: 700px;
      line-height: 1.8;
      font-size: 1.1rem;
      white-space: pre-wrap;
    }
  `;

  return (
    <div className={`container ${theme}`}>
      <style>{styles}</style>

      {/* ERROR POPUP (Shows only when error is true) */}
      {showError && (
        <div className="error-overlay" onClick={() => setShowError(false)}>
          <div className="error-box">
            ⚠️ Please upload an image!
            <div style={{ fontSize: "0.9rem", marginTop: "10px", fontWeight: "normal", opacity: 0.9 }}>
              (Click anywhere to dismiss)
            </div>
          </div>
        </div>
      )}

      {/* Theme Toggle */}
      <button onClick={toggleTheme} className="theme-toggle">
        {theme === "light" ? <MoonIcon /> : <SunIcon />}
      </button>

      {/* Header */}
      <h1 style={{ fontWeight: "800", letterSpacing: "-1px", fontSize: "2.5rem" }}>AI Image Describer</h1>
      <div className="rainbow-line"></div>

      {/* Main Card */}
      <div className="card" style={{ padding: "40px", borderRadius: "20px", width: "100%", maxWidth: "550px" }}>
        
        <input 
          type="file" 
          accept="image/*" 
          onChange={handleFileChange}
          className="input-field"
          style={{ 
             background: theme === 'light' ? "#f9fafb" : "#2a2a2a",
             color: theme === 'light' ? "#333" : "#fff",
             borderColor: theme === 'light' ? "#e5e7eb" : "#444"
          }}
        />

        {/* Generate Button with Hover Animation */}
        <button 
          className={`generate-btn ${loading ? "glowing" : ""}`} 
          onClick={handleGenerateClick} 
          disabled={loading}
        >
          {loading ? "Creating Magic..." : "Generate Description ✨"}
        </button>
      </div>

      {/* Preview */}
      {file && (
        <div style={{ marginTop: "40px", width: "100%", maxWidth: "600px" }}>
          <img 
            src={URL.createObjectURL(file)} 
            alt="Preview" 
            style={{ 
              width: "100%", 
              borderRadius: "16px", 
              boxShadow: "0 10px 40px rgba(0,0,0,0.2)",
              border: theme === 'light' ? "4px solid white" : "4px solid #333"
            }} 
          />
        </div>
      )}

      {/* Description Result */}
      {description && (
        <div className="desc-container">
          <div style={{ fontSize: "1.3rem", fontWeight: "700", color: "#0070f3", marginBottom: "20px", borderBottom: "2px solid rgba(0,112,243,0.1)", paddingBottom: "10px" }}>
            AI Analysis
          </div>
          <div>{description}</div>
        </div>
      )}
    </div>
  );
}
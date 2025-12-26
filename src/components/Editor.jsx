import React, { useState, createContext, useContext, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import './editor.css';

// Theme Context
const ThemeContext = createContext();

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
};

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem('theme');
    return savedTheme || 'light';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prevTheme => prevTheme === 'light' ? 'dark' : 'light');
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

// Button Component
const Button = ({
  children,
  text = "Next",
  variant = 'primary',
  size = 'medium',
  disabled = false,
  onClick,
  className = '',
  ...props
}) => {
  const handleClick = (event) => {
    if (disabled) return;
    if (typeof onClick === 'function') {
      onClick(event);
    }
  };

  const btnClass = `btn ${variant === 'primary' ? 'btn-primary' : ''} ${
    variant === 'outline' ? 'btn-outline' : ''
  } ${size === 'small' ? 'btn-small' : ''} ${
    size === 'large' ? 'btn-large' : ''
  } ${className}`;

  return (
    <button
      type="button"
      disabled={disabled}
      onClick={handleClick}
      className={btnClass}
      aria-disabled={disabled}
      {...props}
    >
      {children || text}
    </button>
  );
};

// IconButton Component
const IconButton = ({
  src = "/images/default-icon.svg",
  disabled = false,
  onClick,
  className = '',
  alt = "icon",
  ...props
}) => {
  const handleClick = (event) => {
    if (disabled) return;
    if (typeof onClick === 'function') {
      onClick(event);
    }
  };

  return (
    <button
      type="button"
      disabled={disabled}
      onClick={handleClick}
      className={`icon-btn ${className}`}
      aria-disabled={disabled}
      {...props}
    >
      <img 
        src={src} 
        alt={alt}
        className="icon-btn-image"
      />
    </button>
  );
};

// Header Component
const Header = () => {
  const { toggleTheme } = useTheme();

  return (
    <header className="header">
      <div className="header-container">
        <div className="header-content">
          <div className="logo-section">
            <div className="logo" >
              <img 
                src="/images/text-box.svg" 
                alt="logo"
              />
            </div>

            <span className="brand-name">Typen</span>
          </div>

          <div className="header-title-section">
            <span className="header-title">Next-word prediction studio</span>
            
            <button
              className="theme-toggle-btn"
              onClick={toggleTheme}
              aria-label="Toggle theme"
            >
              <img 
                src="/images/img_group_42.svg" 
                alt="Theme toggle"
              />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

// WordPredictionPanel Component
const WordPredictionPanel = () => {
  const [activeTab, setActiveTab] = useState('Next');
  
  const predictions = [
    { id: 5, word: 'the', rank: '5' },
    { id: 4, word: 'and', rank: '4' },
    { id: 3, word: 'to', rank: '3' },
    { id: 2, word: 'of', rank: '2' },
    { id: 1, word: 'in', rank: '1' }
  ];

  const handleWordClick = (word) => {
    console.log('Inserting word:', word);
    // Add word insertion logic here
  };

  return (
    <div className="prediction-panel">
      <div className="panel-container">
        <div className="panel-content">
          <div className="panel-header">
            <div className="panel-title">
              <h2>Predicted next words</h2>
              <p>Click to insert at cursor</p>
            </div>
            
            <div className="panel-tabs">
              {/* <Button
                variant={activeTab === 'Next' ? 'outline' : 'primary'}
                size="small"
                onClick={() => setActiveTab('Next')}
                className={activeTab === 'Next' ? 'btn-active' : ''}
              >
                Next
              </Button> */}
              {/* <Button
                variant={activeTab === 'Synonyms' ? 'outline' : 'primary'}
                size="small"
                onClick={() => setActiveTab('Synonyms')}
                className={activeTab === 'Synonyms' ? 'btn-active' : ''}
              >
                Synonyms
              </Button> */}
            </div>
          </div>

          <div className="words-grid">
            {predictions.map((prediction) => (
              <button
                key={prediction.id}
                onClick={() => handleWordClick(prediction.word)}
                className="word-card"
              >
                <div className="word-card-inner">
                  <div className="word-card-content">
                    <span className="word-rank">{prediction.rank}</span>
                    <span className="word-text">{prediction.word}</span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// TextEditorPanel Component
const TextEditorPanel = () => {
  const [text, setText] = useState();
  const [fontSize, setFontSize] = useState('12px');
  const [fontFamily, setFont] = useState('Inter');

  const handleTextChange = (e) => {
    setText(e.target.value);
  };

  return (
    <div className="editor-panel">
      <div className="editor-container">
        <div className="editor-content">
          
          {/* Formatting Toolbar */}
          <div className="toolbar-section">
            
            {/* First Row - Main Formatting */}
            <div className="toolbar-row">
              <div className="formatting-tools">
                <IconButton
                  src="/images/img_frame.svg"
                  className="format-btn"
                />
                <IconButton
                  src="/images/img_frame.svg"
                  className="format-btn"
                />
                <div className="divider" />
                <IconButton
                  src="/images/img_frame_gray_50.svg"
                  className="format-btn"
                />
                <IconButton
                  src="/images/img_frame_gray_50_32x32.svg"
                  className="format-btn"
                />
                <IconButton
                  src="/images/img_frame_32x32.svg"
                  className="format-btn"
                />
                <IconButton
                  src="/images/img_frame_1.svg"
                  className="format-btn"
                />
              </div>

              {/* Font Controls */}
              <div className="font-controls">
                <img 
                  src="/images/img_frame_blue_gray_300.svg" 
                  alt="font icon" 
                  className="font-icon"
                />
                <span className="font-label">Font</span>
                <div className="font-selector">
                  <span className="font-name">{fontFamily}</span>
                  <img 
                    src="/images/img_arrow_down.svg" 
                    alt="dropdown" 
                    className="dropdown-arrow"
                  />
                </div>
                <Button
                  text={fontSize}
                  size="small"
                  className="font-size-btn"
                />
              </div>
            </div>

            {/* Second Row - Color and Text Tools */}
            <div className="toolbar-row-second">
              <div className="color-tools">
                <img 
                  src="/images/img_frame_blue_gray_300_14x14.svg" 
                  alt="color" 
                  className="color-icon"
                />
                <span className="color-label">Color</span>
                <div className="color-preview" />
                <div className="highlight-tools">
                  <img 
                    src="/images/img_frame_14x14.svg" 
                    alt="highlight" 
                    className="highlight-icon"
                  />
                  <span className="highlight-label">Highlight</span>
                </div>
                <div className="highlight-preview" />
              </div>

              <div className="toolbar-group">
                <IconButton
                  src="/images/img_frame_2.svg"
                  className="tool-btn"
                />
                <IconButton
                  src="/images/img_frame_3.svg"
                  className="tool-btn"
                />
              </div>

              <div className="toolbar-group">
                <IconButton
                  src="/images/img_frame_gray_50_32x32.svg"
                  className="tool-btn"
                />
                <IconButton
                  src="/images/img_frame_gray_50_32x32.svg"
                  className="tool-btn"
                />
                <IconButton
                  src="/images/img_frame_gray_50_32x32.svg"
                  className="tool-btn"
                />
                <IconButton
                  src="/images/img_frame_gray_50_32x32.svg"
                  className="tool-btn"
                />
              </div>

              <div className="toolbar-group">
                <IconButton
                  src="/images/img_frame_4.svg"
                  className="tool-btn"
                />
                <IconButton
                  src="/images/img_group_3.svg"
                  className="tool-btn"
                />
              </div>
            </div>

            {/* Bottom Row - Status and Stats */}
            <div className="toolbar-row-bottom">
              <IconButton
                src="/images/img_frame_5.svg"
                className="stats-btn"
              />
              
              <div className="stats-display">
                <span>0</span>
                <span>words •</span>
                <span>0</span>
                <span>chars</span>
              </div>
              
              <span className="save-time">
                Saved 9:33:10 PM
              </span>
              
              <div className="accent-display">
                <span className="accent-label">Accent</span>
                <div className="accent-color" />
              </div>
            </div>
          </div>

          {/* Text Editor Area */}
          <textarea
            value={text}
            onChange={handleTextChange}
            className="text-editor"
            placeholder="Start typing..."
          />
        </div>
      </div>
    </div>
  );
};

// Main WritingStudio Component
const Editor = () => {
  return (
    <>
      <Helmet>
        <title>Typen - Next-Word Prediction Studio</title>
        <meta name="description" content="Distraction-free editor with intelligent next-word prediction. Click suggestions to insert. Use toolbar for rich formatting, export, and more." />
        <meta property="og:title" content="Typen - Next-Word Prediction Studio | AI-Powered Writing Assistant" />
        <meta property="og:description" content="Distraction-free editor with intelligent next-word prediction. Click suggestions to insert. Use toolbar for rich formatting, export, and more." />
      </Helmet>

      <main className="main-container">
        <div className="content-wrapper">
          <div className="content-inner">
            <Header />
            
            <div className="main-content">
              <p className="description">
                Distraction-free editor with intelligent next-word prediction. Click suggestions to insert. Use toolbar for rich formatting, export, and more.
              </p>
              
              {/* Mode Selector */}
              {/* <div className="mode-selector">
                <div className="mode-left">
                  <span className="mode-label">Accent color</span>
                  <div className="accent-preview" />
                </div>
                <span className="mode-right">Mode</span>
              </div> */}
              
              <div className="panels-container">
                <WordPredictionPanel />
                <TextEditorPanel />
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
};

export default Editor;
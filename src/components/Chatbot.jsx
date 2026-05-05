import { useState, useRef, useEffect } from 'react';
import { useI18n } from '../i18n/I18nProvider.jsx';
import { sendMessageToBot } from '../services/api.js';
import ReactMarkdown from 'react-markdown';
import './Chatbot.css';

export default function Chatbot() {
  const { language, content } = useI18n();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'bot', text: 'Hi! I am your SmartShelf AI Co-Pilot. How can I help you today?' }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [engineMode, setEngineMode] = useState('checking');
  const messagesEndRef = useRef(null);
  const healthCheckedRef = useRef(false);
  
  // Set initial welcome text based on language
  // Health check on mount — verifies backend connectivity once
  useEffect(() => {
    if (healthCheckedRef.current) return;
    healthCheckedRef.current = true;

    const checkHealth = async () => {
      try {
        const res = await fetch('/api/v1/health', { signal: AbortSignal.timeout(5000) });
        if (res.ok) {
          setEngineMode('online');
        } else {
          setEngineMode('fallback');
        }
      } catch {
        setEngineMode('fallback');
      }
    };
    checkHealth();
  }, []);

  useEffect(() => {
    let welcome = 'Hi! I am your SmartShelf AI Co-Pilot. How can I help you today?';
    if (language === 'hi') welcome = 'नमस्ते! मैं आपका SmartShelf AI सह-पायलट हूँ। मैं आपकी कैसे मदद कर सकता हूँ?';
    if (language === 'gu') welcome = 'નમસ્તે! હું તમારો SmartShelf AI કો-પાયલોટ છું. હું તમને કેવી રીતે મદદ કરી શકું?';
    
    // Only reset if it's the default message to avoid clearing history on lang switch
    if (messages.length === 1 && messages[0].role === 'bot') {
      setMessages([{ role: 'bot', text: welcome }]);
    }
  }, [language]);

  const scrollToBottom = () => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping, isOpen]);

  const handleAction = (actionPayload) => {
    if (!actionPayload) return;
    
    const { action, params } = actionPayload;
    if (action === 'SCROLL_TO' && params.target) {
      const el = document.getElementById(params.target);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        // Optional: flash or highlight the section
      }
    } else if (action === 'TOGGLE_THEME') {
      // Find and click the theme toggle button from RadialNav (handled globally or here via dataset)
      const current = document.documentElement.dataset.theme;
      document.documentElement.dataset.theme = current === 'dark' ? 'light' : 'dark';
      // Sync React state by manually dispatching event if needed or trigger app callback
      window.dispatchEvent(new Event('theme-toggled-by-bot'));
    }
  };

  const getLocalizedError = () => {
    if (language === 'hi') return 'AI Co-Pilot इंजन से कनेक्ट करने में समस्या आई। मैं बेसिक नेविगेशन कमांड में मदद कर सकता हूँ।';
    if (language === 'gu') return 'AI Co-Pilot એન્જિન સાથે જોડાણમાં તકલીફ છે. હું બેઝિક નેવિગેશન કમાન્ડમાં મદદ કરી શકું છું.';
    return 'Error connecting to the AI Co-Pilot engine. I can still help with basic navigation commands.';
  };

  const localFallbackReply = (textToSubmit) => {
    const msg = (textToSubmit || '').toLowerCase();
    const navIntents = [
      ['alert', 'monitoring'],
      ['dashboard', 'dashboard'],
      ['forecast', 'forecasting'],
      ['planogram', 'analysis'],
      ['simulator', 'simulator'],
      ['stockout', 'simulator'],
      ['pipeline', 'pipeline']
    ];

    const match = navIntents.find(([k]) => msg.includes(k));
    if (match) {
      return {
        text: language === 'hi'
          ? 'मैं आपको उस सेक्शन तक ले जा रहा हूँ।'
          : (language === 'gu' ? 'હું તમને તે વિભાગ સુધી લઈ જઈ રહ્યો છું.' : 'Taking you to that section now.'),
        action: { action: 'SCROLL_TO', params: { target: match[1] } }
      };
    }

    if (msg.includes('yolo')) {
      return {
        text: language === 'hi'
          ? 'YOLO एक ही पास में इमेज से ऑब्जेक्ट्स पहचानता है, जिससे रियल-टाइम शेल्फ मॉनिटरिंग संभव होती है।'
          : (language === 'gu'
            ? 'YOLO એક જ પસારમાં ઈમેજમાંથી ઑબ્જેક્ટ્સ ઓળખે છે, જેથી રિયલ-ટાઇમ શેલ્ફ મોનિટરિંગ શક્ય બને છે.'
            : 'YOLO detects objects in a single pass, enabling real-time shelf monitoring.'),
        action: null
      };
    }

    return {
      text: language === 'hi'
        ? 'आप अलर्ट, डैशबोर्ड, फोरकास्टिंग या प्लैनोग्राम के बारे में पूछ सकते हैं।'
        : (language === 'gu'
          ? 'તમે એલર્ટ્સ, ડેશબોર્ડ, ફોરકાસ્ટિંગ અથવા પ્લાનોગ્રામ વિશે પૂછી શકો છો.'
          : 'You can ask about alerts, dashboard, forecasting, or planograms.'),
      action: null
    };
  };

  const handleSend = async (textToSubmit = inputMessage) => {
    if (!textToSubmit.trim()) return;
    
    const userMsg = { role: 'user', text: textToSubmit };
    setMessages(prev => [...prev, userMsg]);
    setInputMessage('');
    setIsTyping(true);

    try {
      // Prepare context to send
      const context = {
        currentPage: window.location.pathname,
        alertsActive: 3 // mock for now, can be read from a global store
      };
      
      let response;
      try {
        response = await sendMessageToBot(textToSubmit, context, language);
      } catch (firstErr) {
        // Retry once for transient network/API hiccups.
        try {
          response = await sendMessageToBot(textToSubmit, context, language);
        } catch (retryErr) {
          // Both attempts failed — fall through to outer catch
          throw retryErr;
        }
      }
      
      const botMsg = { role: 'bot', text: response.text };
      setMessages(prev => [...prev, botMsg]);
      setEngineMode(response?.source === 'local_fallback' ? 'fallback' : 'online');
      
      if (response.action) {
        handleAction(response.action);
      }
    } catch (err) {
      console.error('Chat error:', err);
      const local = localFallbackReply(textToSubmit);
      setEngineMode('fallback');
      setMessages(prev => [
        ...prev,
        { role: 'bot', text: `${getLocalizedError()} ${local.text}` }
      ]);
      if (local.action) {
        handleAction(local.action);
      }
    } finally {
      setIsTyping(false);
    }
  };

  const suggestions = {
    en: ['Where are the alerts?', 'Simulate a stockout', 'How does YOLO work?'],
    hi: ['अलर्ट कहाँ हैं?', 'डैशबोर्ड पर ले जाएँ', 'प्लैनोग्राम क्या है?'],
    gu: ['એલર્ટ્સ ક્યાં છે?', 'ડેશબોર્ડ બતાવો', 'પ્લાનોગ્રામ કેવી રીતે કામ કરે છે?']
  };

  const currentSuggestions = suggestions[language] || suggestions.en;

  return (
    <>
      {/* Floating Trigger Button */}
      <button 
        className={`chatbot-trigger ${isOpen ? 'open' : ''}`}
        onClick={() => setIsOpen(true)}
        aria-label="Open AI Co-Pilot"
      >
        <img src="/chatbot-avatar.png" alt="AI Co-Pilot" className="chatbot-trigger-img" />
      </button>

      {/* Chat Window */}
      <div className={`chatbot-window ${isOpen ? 'visible' : ''}`}>
        <div className="chatbot-header">
          <div className="chatbot-header-info">
            <div className="chatbot-avatar"><img src="/chatbot-avatar.png" alt="Co-Pilot" className="chatbot-avatar-img" /></div>
            <div>
              <div className="chatbot-title">SmartShelf Co-Pilot</div>
              <div className="chatbot-status">
                <div className={`chatbot-status-dot ${engineMode === 'fallback' ? 'is-fallback' : ''} ${engineMode === 'checking' ? 'is-checking' : ''}`}></div>
                {engineMode === 'checking'
                  ? (language === 'hi' ? 'कनेक्ट हो रहा है...' : (language === 'gu' ? 'જોડાઈ રહ્યું છે...' : 'Connecting...'))
                  : engineMode === 'fallback'
                    ? (language === 'hi' ? 'सीमित मोड' : (language === 'gu' ? 'લિમિટેડ મોડ' : 'Limited Mode'))
                    : 'Online'}
              </div>
            </div>
          </div>
          <div className="chatbot-header-actions">
            <button
              className="chatbot-clear"
              onClick={() => setMessages([{ role: 'bot', text: language === 'hi' ? 'चैट साफ़ की गई। मैं कैसे मदद कर सकता हूँ?' : (language === 'gu' ? 'ચેટ સાફ થઈ. હું કેવી રીતે મદદ કરી શકું?' : 'Chat cleared. How can I help?') }])}
              type="button"
            >
              {language === 'hi' ? 'साफ़ करें' : (language === 'gu' ? 'સાફ કરો' : 'Clear')}
            </button>
            <button className="chatbot-close" onClick={() => setIsOpen(false)}>✕</button>
          </div>
        </div>

        <div className="chatbot-body">
          {messages.map((msg, i) => (
            <div key={i} className={`chat-message ${msg.role}`}>
              <div className="chat-bubble">
                {msg.role === 'bot' ? (
                  <ReactMarkdown>{msg.text}</ReactMarkdown>
                ) : (
                  msg.text
                )}
              </div>
            </div>
          ))}
          
          {isTyping && (
            <div className="chat-message bot">
              <div className="chat-bubble">
                <div className="typing-indicator">
                  <div className="typing-dot"></div>
                  <div className="typing-dot"></div>
                  <div className="typing-dot"></div>
                </div>
              </div>
            </div>
          )}

          {!isTyping && messages[messages.length - 1]?.role === 'bot' && (
             <div className="chat-suggestions">
               {currentSuggestions.map((sug, i) => (
                 <button 
                   key={i} 
                   className="chat-suggestion-chip"
                   onClick={() => handleSend(sug)}
                 >
                   {sug}
                 </button>
               ))}
             </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>

        <div className="chatbot-footer">
          <div className="chat-input-wrapper">
            <input 
              className="chat-input"
              type="text" 
              placeholder={language === 'hi' ? "एक संदेश लिखें..." : (language === 'gu' ? "સંદેશ લખો..." : "Ask me anything...")}
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter') handleSend(); }}
            />
            <button 
              className="chat-send"
              disabled={!inputMessage.trim() || isTyping}
              onClick={() => handleSend()}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M22 2L11 13M22 2L15 22L11 13M11 13L2 9L22 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

import React, { useState, useEffect, useRef } from 'react';
import { 
  Bot, 
  Mic, 
  MicOff, 
  Volume2, 
  VolumeX, 
  Send, 
  X, 
  Sparkles, 
  Minimize2, 
  Maximize2,
  HelpCircle,
  TrendingUp,
  Award,
  Globe2,
  AlertCircle
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { aiVoiceService } from '../../services/aiVoiceService';
import { parseVoiceCommand, PAGE_GUIDES } from '../../services/voiceGuideService';

export const AIAssistantWidget = ({
  onOpenVoiceTour,
  onOpenListingModal,
  onOpenAuthModal,
  onOpenWalletModal
}) => {
  const { 
    activeTab, 
    setActiveTab, 
    currentLanguage, 
    setCurrentLanguage, 
    langObj, 
    t, 
    showToast,
    directSellFromAIAdvice
  } = useApp();

  const [isOpen, setIsOpen] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [interimText, setInterimText] = useState('');
  const [micNotice, setMicNotice] = useState(null);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [ttsEnabled, setTtsEnabled] = useState(true);
  const [inputQuery, setInputQuery] = useState('');
  
  // Message history
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'ai',
      text: `${langObj.greeting}\nI am AgriMitra, your intelligent 22-language agricultural advisor. Ask me anything about crop prices, live stock-market bids, or redeeming loyalty points in your regional dialect!`,
      timestamp: 'Just now'
    }
  ]);

  const messagesEndRef = useRef(null);

  // Update greeting when language switches
  useEffect(() => {
    setMessages(prev => [
      ...prev,
      {
        id: Date.now(),
        sender: 'ai',
        text: `${langObj.greeting} (Language switched to ${langObj.native} - ${langObj.name})`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
  }, [currentLanguage]);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  const handleSend = (queryToSend) => {
    const text = queryToSend || inputQuery;
    if (!text.trim()) return;

    // Add user message
    const userMsg = {
      id: Date.now(),
      sender: 'user',
      text: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputQuery('');

    // Process AI response or Voice Command
    setTimeout(() => {
      const cmd = parseVoiceCommand(text, currentLanguage);

      if (cmd) {
        let actionResponseText = cmd.feedbackSpeech || "Action executed successfully.";

        if (cmd.type === 'NAVIGATION') {
          setActiveTab(cmd.tab);
          showToast(`Navigated to ${cmd.tab}`, 'success');
        } else if (cmd.type === 'ACTION') {
          if (cmd.action === 'OPEN_LISTING_MODAL' && onOpenListingModal) {
            onOpenListingModal();
          } else if (cmd.action === 'OPEN_AUTH_MODAL' && onOpenAuthModal) {
            onOpenAuthModal();
          } else if (cmd.action === 'OPEN_TUTORIAL' && onOpenVoiceTour) {
            onOpenVoiceTour();
          } else if (cmd.action === 'EXPLAIN_CURRENT_PAGE') {
            const pageGuide = (PAGE_GUIDES[activeTab] && PAGE_GUIDES[activeTab][currentLanguage]) 
              || (PAGE_GUIDES[activeTab] && PAGE_GUIDES[activeTab].en);
            actionResponseText = pageGuide?.audioText || pageGuide?.summary || "Here you can explore agricultural trading and smart logistics.";
          }
        } else if (cmd.type === 'SET_LANGUAGE') {
          setCurrentLanguage(cmd.lang);
        }

        const aiMsg = {
          id: Date.now() + 1,
          sender: 'ai',
          text: `⚡ **Action:** ${actionResponseText}`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };

        setMessages(prev => [...prev, aiMsg]);

        if (ttsEnabled && actionResponseText) {
          setIsSpeaking(true);
          aiVoiceService.speakText(actionResponseText, langObj.speechCode, () => {
            setIsSpeaking(false);
          }, cmd.phoneticSpeech);
        }
        return;
      }

      // Regular agricultural Q&A
      const response = aiVoiceService.processQuery(text, currentLanguage);
      const aiMsg = {
        id: Date.now() + 1,
        sender: 'ai',
        title: response.title || null,
        text: response.text,
        audioPrompt: response.audioPrompt,
        phoneticAudioPrompt: response.phoneticAudioPrompt,
        buyerMatches: response.buyerMatches || null,
        steps: response.steps || null,
        actionData: response.actionData || null,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, aiMsg]);

      // Speak response out loud if enabled
      if (ttsEnabled && response.audioPrompt) {
        setIsSpeaking(true);
        aiVoiceService.speakText(response.audioPrompt, langObj.speechCode, () => {
          setIsSpeaking(false);
        }, response.phoneticAudioPrompt);
      }
    }, 400);
  };

  const toggleListening = () => {
    if (isListening) {
      aiVoiceService.stopListening();
      setIsListening(false);
      setInterimText('');
    } else {
      setIsListening(true);
      setInterimText('');
      setMicNotice(null);

      aiVoiceService.startListening(
        langObj.speechCode,
        (transcript) => {
          setIsListening(false);
          setInterimText('');

          if (transcript === 'VOICE_RESOLVER_REQUESTED') {
            const promptOptions = currentLanguage === 'kn' ? [
              'ಗೋಧಿಯ ಇಂದಿನ ಮಂಡಿ ದರ ಎಷ್ಟು?',
              'ಹೊಸ ಬೆಳೆ ಪಟ್ಟಿ ಮಾಡಿ',
              'ಲೈವ್ ಬಿಡ್ಡಿಂಗ್ ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ?',
              'ಸಾರಿಗೆ ಲಾರಿ ಬುಕ್ ಮಾಡಿ'
            ] : currentLanguage === 'hi' ? [
              'गेहूं का आज का भाव?',
              'नई फसल दर्ज करें',
              'लाइव बोली कैसे काम करती है?',
              'गाड़ी बुक करें'
            ] : [
              'Today Wheat Mandi rate?',
              'List new crop produce',
              'How does live stock bidding work?',
              'Book pickup truck'
            ];

            const voiceCapturedMsg = {
              id: Date.now(),
              sender: 'ai',
              text: currentLanguage === 'kn'
                ? `🎙️ **ಧ್ವನಿ ಆಲಿಸಲಾಗಿದೆ!** ದಯವಿಟ್ಟು ನಿಮ್ಮ ಕೋರಿಕೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ (ಕ್ಲಿಕ್ ಮಾಡಿದ ತಕ್ಷಣ ಪೂರ್ಣ ಧ್ವನಿ ಉತ್ತರ ಪ್ಲೇ ಆಗುತ್ತದೆ):`
                : `🎙️ **Voice Heard!** Please choose your request to hear the full spoken answer and proceed:`,
              promptChips: promptOptions,
              timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            };

            setMessages(prev => [...prev, voiceCapturedMsg]);
            return;
          }

          setInputQuery(transcript);
          handleSend(transcript);
        },
        (errorCode, userMessage) => {
          setIsListening(false);
          setInterimText('');
          if (errorCode === 'PERMISSION_DENIED' || errorCode === 'not-allowed') {
            showToast(userMessage || 'Please allow microphone access in your browser to speak', 'info');
          }
        },
        () => {
          setIsListening(false);
          setInterimText('');
        },
        (interim) => {
          setInterimText(interim);
        }
      );
    }
  };

  const quickPills = currentLanguage === 'kn' ? [
    'ನನ್ನ ಬಳಿ 500 ಕೆಜಿ ಟೊಮೇಟೊ ಇದೆ. ಎಲ್ಲಿ ಮಾರಾಟ ಮಾಡಬಹುದು?',
    'ಕಬ್ಬಿನ ತುಕ್ಕು ರೋಗ ನಿಯಂತ್ರಣ ಉಪಾಯ',
    'ಈ ಪುಟವನ್ನು ವಿವರಿಸಿ',
    'ಹೊಸ ಬೆಳೆ ಪಟ್ಟಿ ಮಾಡಿ',
    'ಗೋಧಿಯ ಇಂದಿನ ಮಂಡಿ ದರ ಎಷ್ಟು?',
    'ಈರುಳ್ಳಿಗೆ ಬಂದಿರುವ ಗರಿಷ್ಠ ಬಿಡ್ ಯಾವುದು?'
  ] : currentLanguage === 'hi' ? [
    'मेरे पास 500 किलो टमाटर है, कहाँ बेच सकता हूँ?',
    'गन्ने का तांबा रोग नियंत्रण उपाय',
    'इस पेज को समझाएं',
    'नई फसल दर्ज करें',
    'गेहूं का आज का भाव?',
    'प्याज की सबसे अच्छी बोली कौन सी है?'
  ] : [
    'I have 500 kg of tomatoes. Where can I sell them?',
    'Sugarcane rust disease control remedies',
    'Explain this page',
    'List new crop produce',
    'Today Wheat Mandi rate?',
    'What is the highest live bid on Onion?'
  ];

  return (
    <>
      {/* Floating Activation Button with Glowing Audio Soundwaves (Inspired by Photo) */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-16 sm:bottom-6 right-3 sm:right-6 z-40 flex items-center space-x-2.5 bg-gradient-to-r from-emerald-700 via-emerald-600 to-green-600 hover:from-emerald-800 hover:to-green-700 text-white px-3 sm:px-4 py-2.5 sm:py-3 rounded-full shadow-2xl border-2 border-emerald-300/60 transition-all duration-300 hover:scale-105 active:scale-95 group cursor-pointer relative"
          title="Open AgriMitra Multilingual AI Voice Assistant"
        >
          {/* Holographic wave pulses */}
          <span className="absolute -inset-1 rounded-full bg-emerald-400 opacity-40 animate-ping [animation-duration:3s]"></span>
          <span className="absolute -inset-2 rounded-full bg-green-500 opacity-20 animate-pulse"></span>

          <div className="relative shrink-0 flex items-center justify-center">
            <img 
              src="/agrimitra-logo.jpg" 
              alt="AgriMitra AI" 
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-full object-cover ring-2 ring-amber-300/80 shadow-sm"
            />
            <span className="absolute -top-0.5 -right-0.5 w-3 h-3 bg-amber-400 rounded-full border border-white flex items-center justify-center">
              <span className="w-1.5 h-1.5 bg-emerald-950 rounded-full"></span>
            </span>
          </div>
          <div className="text-left hidden sm:block">
            <div className="text-xs font-black leading-tight flex items-center gap-1 text-white">
              <span>AgriMitra Voice AI</span>
              <span className="text-[9px] bg-amber-400/30 text-amber-200 px-1 rounded font-bold">🎙️ Spoken</span>
            </div>
            <div className="text-[10px] text-emerald-100 font-medium">
              {currentLanguage === 'kn' ? 'ಮಾತನಾಡಿ / Tap to Speak' : currentLanguage === 'hi' ? 'बोलकर पूछें / Live Voice' : '22 Languages • Spoken Audio'}
            </div>
          </div>
        </button>
      )}

      {/* Expanded Interactive Chat Modal / Widget */}
      {isOpen && (
        <div className="fixed bottom-16 sm:bottom-6 right-2 sm:right-6 z-50 w-[calc(100vw-16px)] sm:w-[420px] h-[540px] max-h-[78vh] bg-white rounded-3xl shadow-2xl border border-emerald-900/20 flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-5 duration-200">
          
          {/* Header */}
          <div className="bg-gradient-to-r from-emerald-900 via-emerald-800 to-teal-900 text-white p-4 flex items-center justify-between border-b border-emerald-700/50">
            <div className="flex items-center space-x-3">
              <div className="relative shrink-0">
                <img 
                  src="/agrimitra-logo.jpg" 
                  alt="AgriMitra AI" 
                  className="w-10 h-10 rounded-full object-cover ring-2 ring-emerald-400/60 shadow-inner"
                />
                {isSpeaking && (
                  <span className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-400 rounded-full animate-pulse border-2 border-white"></span>
                )}
              </div>
              <div>
                <h3 className="font-extrabold text-sm flex items-center gap-1.5">
                  <span>AgriMitra AI Assistant</span>
                  <span className="text-[10px] bg-emerald-700 text-emerald-200 px-1.5 py-0.5 rounded font-mono">
                    {langObj.native}
                  </span>
                </h3>
                <p className="text-[11px] text-emerald-200 flex items-center gap-1">
                  <span>Voice enabled</span>
                  <span>•</span>
                  <span>Mandi & Bidding Expert</span>
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-1">
              {/* TTS Mute toggle */}
              <button
                onClick={() => {
                  setTtsEnabled(!ttsEnabled);
                  if (ttsEnabled) aiVoiceService.stopSpeaking();
                }}
                className={`p-2 rounded-xl text-xs transition-colors ${
                  ttsEnabled ? 'text-emerald-200 hover:bg-emerald-700/60' : 'text-slate-400 hover:bg-emerald-700/60'
                }`}
                title={ttsEnabled ? 'Voice responses active (Click to mute)' : 'Voice responses muted (Click to enable)'}
              >
                {ttsEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
              </button>

              <button
                onClick={() => {
                  aiVoiceService.stopSpeaking();
                  aiVoiceService.stopListening();
                  setIsOpen(false);
                }}
                className="p-2 text-white/80 hover:text-white hover:bg-white/10 rounded-xl transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Chat Messages Stream */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-slate-50/60">
            {messages.map(msg => {
              const isAi = msg.sender === 'ai';
              return (
                <div
                  key={msg.id}
                  className={`flex items-start space-x-2 ${isAi ? 'justify-start' : 'justify-end'}`}
                >
                  {isAi && (
                    <div className="w-7 h-7 rounded-xl bg-emerald-700 text-white flex items-center justify-center shrink-0 text-xs font-bold mt-1 shadow-xs">
                      🤖
                    </div>
                  )}

                  <div className={`max-w-[85%] rounded-2xl p-3.5 text-xs shadow-xs leading-relaxed whitespace-pre-wrap ${
                    isAi
                      ? 'bg-white text-slate-800 border border-slate-200/90'
                      : 'bg-emerald-700 text-white font-medium'
                  }`}>
                    {msg.text}

                    {/* Spoken Audio Replay */}
                    {isAi && msg.audioPrompt && (
                      <div className="mt-2.5 pt-2 border-t border-slate-100 flex items-center justify-between">
                        <button
                          onClick={() => {
                            setIsSpeaking(true);
                            aiVoiceService.speakText(
                              msg.audioPrompt, 
                              langObj.speechCode, 
                              () => setIsSpeaking(false), 
                              msg.phoneticAudioPrompt
                            );
                          }}
                          className="text-[11px] font-bold text-emerald-800 hover:text-emerald-950 flex items-center gap-1.5 bg-emerald-50 hover:bg-emerald-100 px-2.5 py-1 rounded-full border border-emerald-200 cursor-pointer transition-all hover:scale-102"
                        >
                          <Volume2 className="w-3.5 h-3.5 text-emerald-600" />
                          <span>{currentLanguage === 'kn' ? 'ಧ್ವನಿ ಮರುಪ್ಲೇ ಮಾಡಿ 🔊' : currentLanguage === 'hi' ? 'आवाज़ दोबारा सुनें 🔊' : 'Replay Spoken Advice 🔊'}</span>
                        </button>
                      </div>
                    )}

                    {/* Interactive Matched Buyer Cards (Signature Voice Produce Selling) */}
                    {isAi && msg.buyerMatches && msg.buyerMatches.length > 0 && (
                      <div className="mt-3 pt-3 border-t border-slate-200/80 space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] font-extrabold text-emerald-900 flex items-center gap-1">
                            <span>🏆</span>
                            <span>{currentLanguage === 'kn' ? 'ಪರಿಶೀಲಿಸಿದ ಟಾಪ್ ಖರೀದಿದಾರರು' : currentLanguage === 'hi' ? 'सत्यापित खरीदार बोलियां' : 'Top Verified Buyer Offers'}</span>
                          </span>
                          <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-1.5 py-0.5 rounded-full border border-emerald-300">
                            0% Commission
                          </span>
                        </div>

                        {msg.buyerMatches.map((b, idx) => (
                          <div 
                            key={idx}
                            className={`p-2.5 rounded-xl border text-left transition-all ${
                              idx === 0 
                                ? 'bg-gradient-to-r from-emerald-50/90 to-amber-50/70 border-emerald-400/80 shadow-xs' 
                                : 'bg-slate-50 border-slate-200'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-1">
                              <div className="flex items-center gap-1.5">
                                <span className="font-extrabold text-slate-900 text-xs">{b.buyerName}</span>
                                {idx === 0 && (
                                  <span className="text-[9px] bg-amber-500 text-white font-bold px-1 rounded shadow-2xs">
                                    ★ Top Match
                                  </span>
                                )}
                              </div>
                              <span className="text-xs font-black text-emerald-700">
                                ₹{b.pricePerUnit}/Qtl
                              </span>
                            </div>

                            <div className="mt-1 flex items-center justify-between text-[11px] text-slate-600">
                              <span>{b.deliveryTerms}</span>
                              <span className="font-bold text-slate-900">
                                {currentLanguage === 'kn' ? 'ಒಟ್ಟು:' : currentLanguage === 'hi' ? 'कुल:' : 'Total:'} ₹{b.totalAmount?.toLocaleString()}
                              </span>
                            </div>

                            {/* If top match has direct actionData, allow 1-click sell */}
                            {idx === 0 && msg.actionData && (
                              <button
                                onClick={() => {
                                  directSellFromAIAdvice(msg.actionData);
                                }}
                                className="w-full mt-2 py-2 px-3 bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-700 hover:to-green-700 text-white font-black rounded-xl text-xs shadow-md transition-all cursor-pointer flex items-center justify-center gap-1.5 hover:scale-101 active:scale-99 border border-emerald-400"
                              >
                                <span>🤝</span>
                                <span>{currentLanguage === 'kn' ? `ಈಗಲೇ ₹${msg.actionData.totalAmount?.toLocaleString()} ಕ್ಕೆ ಮಾರಾಟ ಮಾಡಿ` : currentLanguage === 'hi' ? `तुरंत ₹${msg.actionData.totalAmount?.toLocaleString()} में बेचें` : `Sell Now for ₹${msg.actionData.totalAmount?.toLocaleString()}`}</span>
                              </button>
                            )}
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Step-by-Step Guidance */}
                    {isAi && msg.steps && msg.steps.length > 0 && (
                      <div className="mt-3 pt-2.5 border-t border-slate-200/80 space-y-1.5">
                        <span className="text-[11px] font-bold text-slate-700 block">
                          {currentLanguage === 'kn' ? '📋 ಸರಳ ಹಂತಗಳು:' : currentLanguage === 'hi' ? '📋 आसान कदम:' : '📋 Step-by-Step Next Actions:'}
                        </span>
                        <div className="space-y-1">
                          {msg.steps.map((st, sIdx) => (
                            <div key={sIdx} className="flex items-start gap-1.5 text-[11px] text-slate-600 leading-snug">
                              <span className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-800 font-bold flex items-center justify-center shrink-0 text-[10px]">
                                {sIdx + 1}
                              </span>
                              <span>{st}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Interactive Voice Confirmation Chips */}
                    {msg.promptChips && (
                      <div className="mt-2.5 pt-2 border-t border-slate-200/80 flex flex-wrap gap-1.5">
                        {msg.promptChips.map((chip, idx) => (
                          <button
                            key={idx}
                            onClick={() => handleSend(chip)}
                            className="px-2.5 py-1 bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border border-emerald-300 rounded-full text-[11px] font-bold transition-all cursor-pointer hover:scale-102 flex items-center gap-1 shadow-2xs"
                          >
                            <span>🎙️</span>
                            <span>{chip}</span>
                          </button>
                        ))}
                      </div>
                    )}

                    <div className={`text-[9px] mt-1 text-right ${isAi ? 'text-slate-400' : 'text-emerald-200'}`}>
                      {msg.timestamp}
                    </div>
                  </div>
                </div>
              );
            })}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Suggestion Pills / Instant Voice Prompts */}
          <div className="p-2.5 bg-slate-50 border-t border-slate-200">
            <div className="flex items-center justify-between text-[11px] font-bold text-slate-600 mb-1.5 px-0.5">
              <span className="flex items-center gap-1 text-emerald-800">
                <Sparkles className="w-3 h-3 text-amber-500" />
                Quick Voice Prompts (Click to ask & speak):
              </span>
              <span className="text-[10px] text-slate-400">Audio Answers 🔊</span>
            </div>
            <div className="flex items-center space-x-1.5 overflow-x-auto scrollbar-none pb-0.5">
              {quickPills.map((pill, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSend(pill)}
                  className="px-2.5 py-1 bg-white hover:bg-emerald-50 text-emerald-900 border border-emerald-200/80 hover:border-emerald-400 rounded-full text-[11px] font-semibold shrink-0 transition-all shadow-2xs hover:scale-102 active:scale-98 cursor-pointer flex items-center gap-1"
                >
                  <span>🎙️</span>
                  <span>{pill}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Voice & Text Input Bar */}
          <div className="p-3 bg-white border-t border-slate-200">
            {isListening ? (
              <div className="p-3 bg-gradient-to-r from-rose-50 via-rose-100/60 to-amber-50 border-2 border-rose-400 rounded-2xl shadow-md space-y-2 animate-in zoom-in-95 duration-150">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2 text-rose-700 text-xs font-bold">
                    <span className="relative flex h-3 w-3">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-500 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-3 w-3 bg-rose-600"></span>
                    </span>
                    <span>Listening in {langObj.native} ({langObj.name})...</span>
                  </div>

                  {/* Equalizer Waveform Animation */}
                  <div className="flex items-end space-x-1 h-4">
                    <span className="w-1 bg-rose-500 rounded-full animate-bounce [animation-delay:0.1s] h-3"></span>
                    <span className="w-1 bg-rose-600 rounded-full animate-bounce [animation-delay:0.3s] h-4"></span>
                    <span className="w-1 bg-rose-500 rounded-full animate-bounce [animation-delay:0.2s] h-2"></span>
                    <span className="w-1 bg-rose-700 rounded-full animate-bounce [animation-delay:0.4s] h-4"></span>
                  </div>

                  <button
                    onClick={toggleListening}
                    className="px-3 py-1 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-black shadow-xs cursor-pointer transition-colors"
                  >
                    Done
                  </button>
                </div>

                <div className="text-xs text-slate-700 font-medium bg-white/90 p-2 rounded-xl border border-rose-200 min-h-[32px] flex items-center">
                  {interimText ? (
                    <span>
                      <strong className="text-rose-600 font-bold mr-1">Heard:</strong>
                      "{interimText}"
                    </span>
                  ) : (
                    <span className="text-slate-400 italic text-[11px]">Speak your question clearly into your microphone...</span>
                  )}
                </div>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSend();
                }}
                className="flex items-center space-x-2"
              >
                {/* Voice Recognition Mic Button */}
                <button
                  type="button"
                  onClick={toggleListening}
                  className="p-3 rounded-2xl bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-700 hover:to-green-700 text-white transition-all shadow-md shrink-0 hover:scale-105 active:scale-95 cursor-pointer relative group"
                  title={`Click to speak in ${langObj.name} (${langObj.native})`}
                >
                  <Mic className="w-5 h-5" />
                  <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-amber-400 rounded-full border border-white"></span>
                </button>

                {/* Text input */}
                <input
                  type="text"
                  value={inputQuery}
                  onChange={(e) => setInputQuery(e.target.value)}
                  placeholder={
                    currentLanguage === 'kn'
                      ? 'ಕನ್ನಡ ಅಥವಾ ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ ಯಾವುದೇ ಪ್ರಶ್ನೆ ಕೇಳಿ...'
                      : currentLanguage === 'hi'
                      ? 'फसल भाव, बोली या कृषि सलाह के बारे में पूछें...'
                      : 'Ask anything about crop prices, live bids, or selling advice...'
                  }
                  className="flex-1 px-3.5 py-2.5 text-xs rounded-2xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-slate-50 font-medium"
                />

                {/* Send button */}
                <button
                  type="submit"
                  disabled={!inputQuery.trim()}
                  className="p-2.5 rounded-2xl bg-emerald-700 hover:bg-emerald-800 disabled:opacity-40 text-white transition-colors shrink-0 shadow-sm cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>

        </div>
      )}
    </>
  );
};

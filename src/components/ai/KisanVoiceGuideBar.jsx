import React, { useState, useEffect } from 'react';
import { 
  Mic, 
  MicOff, 
  Volume2, 
  VolumeX, 
  HelpCircle, 
  Play, 
  Sparkles, 
  Navigation, 
  CheckCircle2, 
  AlertCircle,
  Headphones,
  Compass,
  ArrowUpRight
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { PAGE_GUIDES, parseVoiceCommand } from '../../services/voiceGuideService';
import { aiVoiceService } from '../../services/aiVoiceService';

export const KisanVoiceGuideBar = ({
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
    showToast 
  } = useApp();

  const [isListening, setIsListening] = useState(false);
  const [interimText, setInterimText] = useState('');
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [spokenFeedback, setSpokenFeedback] = useState(null);
  const [isMinimized, setIsMinimized] = useState(false);

  // Get current page guide
  const pageGuide = (PAGE_GUIDES[activeTab] && PAGE_GUIDES[activeTab][currentLanguage]) 
    || (PAGE_GUIDES[activeTab] && PAGE_GUIDES[activeTab].en) 
    || {
      title: activeTab,
      summary: "Explore agricultural trading and smart services.",
      audioText: "Welcome to AgriMitra. Tap any section to trade or book transport."
    };

  // Explain current page using SpeechSynthesis
  const handleExplainCurrentPage = () => {
    if (isSpeaking) {
      aiVoiceService.stopSpeaking();
      setIsSpeaking(false);
      return;
    }

    setIsSpeaking(true);
    const audioText = pageGuide.audioText || pageGuide.summary;
    setSpokenFeedback({
      type: 'info',
      text: audioText
    });

    aiVoiceService.speakText(audioText, langObj.speechCode, () => {
      setIsSpeaking(false);
    });
  };

  // Execute recognized voice command
  const executeCommand = (cmd, originalTranscript) => {
    if (!cmd) {
      // Not a navigation/platform action, treat as agricultural Q&A
      const response = aiVoiceService.processQuery(originalTranscript, currentLanguage);
      setSpokenFeedback({
        type: 'query',
        query: originalTranscript,
        text: response.text
      });

      if (response.audioPrompt) {
        setIsSpeaking(true);
        aiVoiceService.speakText(response.audioPrompt, langObj.speechCode, () => {
          setIsSpeaking(false);
        });
      }
      return;
    }

    // 1. Navigation
    if (cmd.type === 'NAVIGATION') {
      setActiveTab(cmd.tab);
      showToast(`Navigated to ${cmd.tab}`, 'success');
      if (cmd.feedbackSpeech) {
        setIsSpeaking(true);
        aiVoiceService.speakText(cmd.feedbackSpeech, langObj.speechCode, () => {
          setIsSpeaking(false);
        });
      }
      setSpokenFeedback({
        type: 'action',
        text: cmd.feedbackSpeech || `Navigated to ${cmd.tab}`
      });
      return;
    }

    // 2. Action
    if (cmd.type === 'ACTION') {
      if (cmd.action === 'OPEN_LISTING_MODAL') {
        if (onOpenListingModal) onOpenListingModal();
      } else if (cmd.action === 'OPEN_AUTH_MODAL') {
        if (onOpenAuthModal) onOpenAuthModal();
      } else if (cmd.action === 'OPEN_TUTORIAL') {
        if (onOpenVoiceTour) onOpenVoiceTour();
      } else if (cmd.action === 'EXPLAIN_CURRENT_PAGE') {
        handleExplainCurrentPage();
        return;
      }

      if (cmd.feedbackSpeech) {
        setIsSpeaking(true);
        aiVoiceService.speakText(cmd.feedbackSpeech, langObj.speechCode, () => {
          setIsSpeaking(false);
        });
      }
      setSpokenFeedback({
        type: 'action',
        text: cmd.feedbackSpeech || `Action executed: ${cmd.action}`
      });
      return;
    }

    // 3. Language switch
    if (cmd.type === 'SET_LANGUAGE') {
      setCurrentLanguage(cmd.lang);
      showToast(`Language switched to ${cmd.lang.toUpperCase()}`, 'info');
      if (cmd.feedbackSpeech) {
        setIsSpeaking(true);
        aiVoiceService.speakText(cmd.feedbackSpeech, langObj.speechCode, () => {
          setIsSpeaking(false);
        });
      }
      setSpokenFeedback({
        type: 'language',
        text: cmd.feedbackSpeech
      });
      return;
    }
  };

  // Toggle Microphone
  const toggleListening = () => {
    if (isListening) {
      aiVoiceService.stopListening();
      setIsListening(false);
      setInterimText('');
    } else {
      if (isSpeaking) {
        aiVoiceService.stopSpeaking();
        setIsSpeaking(false);
      }

      setIsListening(true);
      setInterimText('');
      setSpokenFeedback(null);

      aiVoiceService.startListening(
        langObj.speechCode,
        (transcript) => {
          setIsListening(false);
          setInterimText('');
          const cmd = parseVoiceCommand(transcript, currentLanguage);
          executeCommand(cmd, transcript);
        },
        (errorCode, userMessage) => {
          setIsListening(false);
          setInterimText('');
          // Friendly Error Guidance
          const friendlyGuidance = currentLanguage === 'kn'
            ? "ಕ್ಷಮಿಸಿ, ಧ್ವನಿ ಸ್ಪಷ್ಟವಾಗಿ ಕೇಳಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಮೈಕ್ರೋಫೋನ್ ಅನುಮತಿಸಿ ಮತ್ತು ಹತ್ತಿರದಿಂದ ಮಾತನಾಡಿ."
            : currentLanguage === 'hi'
            ? "माफ़ कीजिए, आवाज साफ़ नहीं सुनाई दी। कृपया माइक बटन दबाकर दोबारा बोलें।"
            : "Could not hear clearly. Please tap the mic again and speak near your device.";

          setSpokenFeedback({
            type: 'error',
            text: friendlyGuidance
          });

          aiVoiceService.speakText(friendlyGuidance, langObj.speechCode);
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

  // Spoken prompt chips
  const promptChips = currentLanguage === 'kn' ? [
    { label: "🔊 ಈ ಪುಟದ ಬಗ್ಗೆ ವಿವರಿಸಿ", action: () => handleExplainCurrentPage() },
    { label: "🌾 ಹೊಸ ಬೆಳೆ ಪಟ್ಟಿ ಮಾಡಿ", action: () => onOpenListingModal && onOpenListingModal() },
    { label: "📈 ಲೈವ್ ಬಿಡ್ಡಿಂಗ್ ಕೋಣೆ", action: () => setActiveTab('BIDDING') },
    { label: "🚚 ಪಿಕಪ್ ಲಾರಿ ಬುಕ್ ಮಾಡಿ", action: () => setActiveTab('LOGISTICS') },
    { label: "🎧 ೫ ಹಂತದ ಧ್ವನಿ ಗೈಡ್", action: () => onOpenVoiceTour && onOpenVoiceTour() }
  ] : currentLanguage === 'hi' ? [
    { label: "🔊 इस पेज को समझाएं", action: () => handleExplainCurrentPage() },
    { label: "🌾 नई फसल दर्ज करें", action: () => onOpenListingModal && onOpenListingModal() },
    { label: "📈 लाइव बोली कक्ष", action: () => setActiveTab('BIDDING') },
    { label: "🚚 गाड़ी बुक करें", action: () => setActiveTab('LOGISTICS') },
    { label: "🎧 5 चरण गाइड", action: () => onOpenVoiceTour && onOpenVoiceTour() }
  ] : [
    { label: "🔊 Explain this page", action: () => handleExplainCurrentPage() },
    { label: "🌾 List new crop produce", action: () => onOpenListingModal && onOpenListingModal() },
    { label: "📈 Go to Live Bidding", action: () => setActiveTab('BIDDING') },
    { label: "🚚 Book pickup truck", action: () => setActiveTab('LOGISTICS') },
    { label: "🎧 5-Step Voice Tour", action: () => onOpenVoiceTour && onOpenVoiceTour() }
  ];

  return (
    <div className="w-full bg-gradient-to-r from-emerald-950 via-emerald-900 to-teal-950 text-white shadow-xl border-y border-emerald-700/60 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-3">
        
        {/* Main Bar Top Row */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          
          {/* Left: Guide Avatar & Title */}
          <div className="flex items-center space-x-3">
            <div className="relative shrink-0">
              <img 
                src="/agrimitra-logo.jpg" 
                alt="AgriMitra AI" 
                className="w-11 h-11 rounded-2xl object-cover ring-2 ring-emerald-400 shadow-md"
              />
              <span className={`absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full border-2 border-emerald-950 ${
                isSpeaking ? 'bg-amber-400 animate-ping' : isListening ? 'bg-rose-500 animate-pulse' : 'bg-green-400'
              }`} />
            </div>

            <div>
              <div className="flex items-center gap-2">
                <span className="font-black text-sm tracking-wide text-white flex items-center gap-1.5">
                  <span>AgriMitra Voice Assistant</span>
                  <span className="bg-emerald-800 text-emerald-200 text-[10px] px-2 py-0.5 rounded-full font-mono font-bold">
                    {langObj.native}
                  </span>
                </span>
                <span className="text-[10px] bg-amber-400/20 text-amber-300 px-2 py-0.5 rounded-full border border-amber-400/30 font-semibold hidden sm:inline-block">
                  🎙️ Voice First
                </span>
              </div>
              <p className="text-xs text-emerald-200 font-medium line-clamp-1">
                {currentLanguage === 'kn'
                  ? 'ರೈತರಿಗಾಗಿ ಧ್ವನಿ ಮಾರ್ಗದರ್ಶಿ • ಎಲ್ಲಿ ಕ್ಲಿಕ್ ಮಾಡಬೇಕೆಂದು ಕೇಳಿ ಅಥವಾ ಆಡಿಯೋ ಆಲಿಸಿ'
                  : currentLanguage === 'hi'
                  ? 'किसानों के लिए बोलकर चलने वाला साथी • क्या करना है पूछें या सुनें'
                  : 'Friendly spoken assistant for farmers • Speak commands or listen to guide'}
              </p>
            </div>
          </div>

          {/* Right: Primary Interactive Action Buttons */}
          <div className="flex items-center flex-wrap gap-2">
            
            {/* 1. Large Big Mic Button (Voice Command) */}
            <button
              onClick={toggleListening}
              className={`px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-2xl font-bold text-xs flex items-center gap-2 shadow-lg transition-all duration-200 cursor-pointer ${
                isListening
                  ? 'bg-rose-600 hover:bg-rose-700 text-white animate-pulse ring-4 ring-rose-400/40'
                  : 'bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-400 hover:to-green-400 text-slate-950 font-black hover:scale-103'
              }`}
              title="Click and speak in your language"
            >
              {isListening ? (
                <>
                  <MicOff className="w-4 h-4 text-white" />
                  <span>
                    {currentLanguage === 'kn' ? 'ಆಲಿಸುತ್ತಿದೆ... ಮಾತನಾಡಿ' : 'Listening... Speak now'}
                  </span>
                </>
              ) : (
                <>
                  <Mic className="w-4 h-4 text-slate-950" />
                  <span>
                    {currentLanguage === 'kn' ? '🎙️ ಧ್ವನಿ ಆಜ್ಞೆ (Speak Command)' : '🎙️ Tap to Speak (Voice)'}
                  </span>
                </>
              )}
            </button>

            {/* 2. Explain Current Page Audio Button */}
            <button
              onClick={handleExplainCurrentPage}
              className={`px-3 sm:px-3.5 py-2 sm:py-2.5 rounded-2xl font-bold text-xs flex items-center gap-1.5 transition-all cursor-pointer border ${
                isSpeaking
                  ? 'bg-amber-400 text-amber-950 border-amber-300 ring-2 ring-amber-300 animate-pulse'
                  : 'bg-emerald-800/80 hover:bg-emerald-700 text-white border-emerald-600/70 hover:scale-102'
              }`}
              title="Speak voice explanation of the current section"
            >
              {isSpeaking ? (
                <>
                  <Volume2 className="w-4 h-4 animate-bounce" />
                  <span>{currentLanguage === 'kn' ? 'ವಿವರಿಸುತ್ತಿದೆ... (ನಿಲ್ಲಿಸಿ)' : 'Explaining... (Stop)'}</span>
                </>
              ) : (
                <>
                  <Volume2 className="w-4 h-4 text-emerald-300" />
                  <span>{currentLanguage === 'kn' ? '🔊 ಈ ಪುಟವನ್ನು ವಿವರಿಸಿ' : '🔊 Explain This Page'}</span>
                </>
              )}
            </button>

            {/* 3. Audio Tour Modal Trigger */}
            <button
              onClick={onOpenVoiceTour}
              className="px-3 sm:px-3.5 py-2 sm:py-2.5 rounded-2xl bg-teal-900/80 hover:bg-teal-800 text-teal-100 hover:text-white border border-teal-600/60 font-bold text-xs flex items-center gap-1.5 transition-all cursor-pointer hover:scale-102"
              title="Open step-by-step beginner voice tutorial"
            >
              <Headphones className="w-4 h-4 text-teal-300" />
              <span>{currentLanguage === 'kn' ? '🎧 ೫ ಹಂತದ ಟೂರ್' : '🎧 5-Step Audio Tour'}</span>
            </button>

          </div>

        </div>

        {/* Real-time Listening Waveform Banner (When Mic is active) */}
        {isListening && (
          <div className="mt-3 p-3 bg-gradient-to-r from-rose-950 via-rose-900/90 to-amber-950 rounded-2xl border border-rose-500/60 flex items-center justify-between gap-3 animate-in zoom-in-95 duration-150">
            <div className="flex items-center space-x-3">
              <span className="relative flex h-3.5 w-3.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-rose-500"></span>
              </span>
              <div>
                <p className="text-xs font-bold text-rose-200">
                  {currentLanguage === 'kn' 
                    ? `ಕನ್ನಡದಲ್ಲಿ ಹೇಳಿ (ಉದಾ: 'ಹೊಸ ಬೆಳೆ ಸೇರಿಸಿ', 'ಲೈವ್ ಬಿಡ್ಡಿಂಗ್', 'ಗೋಧಿ ದರ')...`
                    : `Speak in ${langObj.name} (e.g., 'List crop', 'Go to bidding', 'Book transport')...`}
                </p>
                {interimText && (
                  <p className="text-xs text-white font-black mt-0.5">
                    "{interimText}"
                  </p>
                )}
              </div>
            </div>

            <div className="flex items-center space-x-1 h-5">
              <span className="w-1 bg-rose-400 rounded-full animate-bounce [animation-delay:0.1s] h-3"></span>
              <span className="w-1 bg-rose-300 rounded-full animate-bounce [animation-delay:0.3s] h-5"></span>
              <span className="w-1 bg-rose-400 rounded-full animate-bounce [animation-delay:0.2s] h-4"></span>
              <span className="w-1 bg-amber-400 rounded-full animate-bounce [animation-delay:0.4s] h-5"></span>
            </div>
          </div>
        )}

        {/* Spoken Feedback / Context Box (When active) */}
        {spokenFeedback && !isListening && (
          <div className={`mt-3 p-3 rounded-2xl border text-xs flex items-start justify-between gap-2 animate-in slide-in-from-top-2 duration-150 ${
            spokenFeedback.type === 'error'
              ? 'bg-rose-950/80 border-rose-600/70 text-rose-200'
              : 'bg-emerald-950/70 border-emerald-600/60 text-emerald-100'
          }`}>
            <div className="flex items-start space-x-2">
              <span className="text-sm mt-0.5">
                {spokenFeedback.type === 'error' ? '⚠️' : '📢'}
              </span>
              <div>
                <p className="font-medium leading-relaxed">
                  {spokenFeedback.text}
                </p>
              </div>
            </div>

            <button
              onClick={() => {
                aiVoiceService.stopSpeaking();
                setIsSpeaking(false);
                setSpokenFeedback(null);
              }}
              className="text-white/60 hover:text-white text-xs px-1 font-bold cursor-pointer"
            >
              ✕
            </button>
          </div>
        )}

        {/* Quick Voice Command Chips (Farmer friendly touch targets) */}
        <div className="mt-2.5 pt-2 border-t border-emerald-800/60 flex items-center gap-1.5 overflow-x-auto scrollbar-none pb-0.5">
          <span className="text-[11px] font-bold text-emerald-300 shrink-0 flex items-center gap-1 mr-1">
            <Sparkles className="w-3 h-3 text-amber-400" />
            {currentLanguage === 'kn' ? 'ತ್ವರಿತ ಧ್ವನಿ ಆಜ್ಞೆಗಳು:' : 'Quick Voice Prompts:'}
          </span>
          {promptChips.map((chip, idx) => (
            <button
              key={idx}
              onClick={chip.action}
              className="px-2.5 py-1 bg-emerald-900/70 hover:bg-emerald-800 text-emerald-100 hover:text-white border border-emerald-700/60 rounded-full text-[11px] font-semibold shrink-0 transition-all cursor-pointer hover:scale-102 flex items-center gap-1"
            >
              {chip.label}
            </button>
          ))}
        </div>

      </div>
    </div>
  );
};

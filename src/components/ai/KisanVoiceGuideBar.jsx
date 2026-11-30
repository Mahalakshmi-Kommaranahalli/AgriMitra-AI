import React, { useState } from 'react';
import { 
  Mic, 
  MicOff, 
  Volume2, 
  VolumeX, 
  Sparkles, 
  Headphones, 
  X, 
  CheckCircle2, 
  AlertCircle,
  ArrowRight,
  TrendingUp,
  Truck,
  PlusCircle,
  HelpCircle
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
    showToast,
    directSellFromAIAdvice
  } = useApp();

  const [isListening, setIsListening] = useState(false);
  const [interimText, setInterimText] = useState('');
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [spokenFeedback, setSpokenFeedback] = useState(null);
  const [isQuestionsModalOpen, setIsQuestionsModalOpen] = useState(false);

  // Get current page guide
  const pageGuide = (PAGE_GUIDES[activeTab] && PAGE_GUIDES[activeTab][currentLanguage]) 
    || (PAGE_GUIDES[activeTab] && PAGE_GUIDES[activeTab].en) 
    || {
      title: activeTab,
      summary: "Explore agricultural trading, live bids, and smart transport services.",
      audioText: "Welcome to AgriMitra. Tap any section to trade or book transport with zero commission."
    };

  // Explain current page using SpeechSynthesis
  const handleExplainCurrentPage = () => {
    if (isSpeaking) {
      aiVoiceService.stopSpeaking();
      setIsSpeaking(false);
      setSpokenFeedback(null);
      return;
    }

    setIsSpeaking(true);
    const audioText = pageGuide.audioText || pageGuide.summary;
    setSpokenFeedback({
      type: 'info',
      title: pageGuide.title,
      text: audioText
    });

    aiVoiceService.speakText(audioText, langObj.speechCode, () => {
      setIsSpeaking(false);
    }, pageGuide.phoneticAudio);
  };

  // Execute recognized voice command or simulated spoken question
  const executeCommand = (cmd, originalTranscript) => {
    if (!cmd) {
      // General agricultural Q&A
      const response = aiVoiceService.processQuery(originalTranscript, currentLanguage);
      setSpokenFeedback({
        type: 'query',
        query: originalTranscript,
        title: response.title || (currentLanguage === 'kn' ? 'ಸ್ಮಾರ್ಟ್ ಬೆಳೆ ಮಾರಾಟ ಸಲಹೆ' : 'Smart Produce Selling Advice'),
        text: response.text,
        buyerMatches: response.buyerMatches || null,
        steps: response.steps || null,
        actionData: response.actionData || null,
        audioPrompt: response.audioPrompt,
        phoneticAudioPrompt: response.phoneticAudioPrompt
      });

      if (response.audioPrompt) {
        setIsSpeaking(true);
        aiVoiceService.speakText(response.audioPrompt, langObj.speechCode, () => {
          setIsSpeaking(false);
        }, response.phoneticAudioPrompt);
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
        }, cmd.phoneticSpeech);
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
        }, cmd.phoneticSpeech);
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
        }, cmd.phoneticSpeech);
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
          if (transcript === 'VOICE_RESOLVER_REQUESTED') {
            setIsQuestionsModalOpen(true);
            return;
          }
          const cmd = parseVoiceCommand(transcript, currentLanguage);
          executeCommand(cmd, transcript);
        },
        (errorCode, userMessage) => {
          setIsListening(false);
          setInterimText('');
          if (errorCode === 'PERMISSION_DENIED' || errorCode === 'not-allowed') {
            showToast(currentLanguage === 'kn' ? 'ದಯವಿಟ್ಟು ಮೈಕ್ರೋಫೋನ್ ಅನುಮತಿಸಿ' : 'Please allow microphone access in your browser', 'info');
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

  // Handle clicking a spoken question card / prompt
  const handleSelectVoicePrompt = (promptText) => {
    setIsQuestionsModalOpen(false);
    setSpokenFeedback(null);
    const cmd = parseVoiceCommand(promptText, currentLanguage);
    executeCommand(cmd, promptText);
  };

  // Farmer Question Catalog (Multilingual)
  const farmerQuestions = currentLanguage === 'kn' ? [
    { icon: '🍅', title: 'ನನ್ನ ಬಳಿ 500 ಕೆಜಿ ಟೊಮೇಟೊ ಇದೆ. ಎಲ್ಲಿ ಮಾರಾಟ ಮಾಡಬಹುದು?', query: 'ನನ್ನ ಬಳಿ 500 ಕೆಜಿ ಟೊಮೇಟೊ ಇದೆ. ಎಲ್ಲಿ ಮಾರಾಟ ಮಾಡಬಹುದು?', category: 'ಸಿಗ್ನೇಚರ್ ಧ್ವನಿ ಮಾರಾಟ 🏆' },
    { icon: '🧾', title: 'ಸ್ವಯಂಚಾಲಿತ ಬಿಲ್‌ಗಳು ಮತ್ತು ವಹಿವಾಟು ವರದಿ (ಕೃಷಿ ಸಚಿವಾಲಯ)', query: 'ನನ್ನ ವಹಿವಾಟು ಬಿಲ್ ತೋರಿಸಿ', category: 'ಕೃಷಿ ಸಚಿವಾಲಯ 🏆' },
    { icon: '🛡️', title: 'ಕಬ್ಬಿನ ತುಕ್ಕು ರೋಗ ಮತ್ತು ಬೆಳೆ ರೋಗ ನಿಯಂತ್ರಣ ಉಪಾಯ?', query: 'ಕಬ್ಬಿನ ತುಕ್ಕು ರೋಗ ನಿಯಂತ್ರಣ ಉಪಾಯ', category: 'ರೋಗ ನಿಯಂತ್ರಣ (उपाय)' },
    { icon: '🌾', title: 'ಗೋಧಿಯ ಇಂದಿನ ಮಂಡಿ ದರ ಎಷ್ಟು?', query: 'ಗೋಧಿಯ ಇಂದಿನ ಮಂಡಿ ದರ ಎಷ್ಟು?', category: 'ಮಂಡಿ ಬೆಲೆ' },
    { icon: '🧅', title: 'ಈರುಳ್ಳಿಗೆ ಬಂದಿರುವ ಗರಿಷ್ಠ ಬಿಡ್ ಯಾವುದು?', query: 'ಈರುಳ್ಳಿಗೆ ಬಂದಿರುವ ಗರಿಷ್ಠ ಬಿಡ್ ಯಾವುದು?', category: 'ಲೈವ್ ಬಿಡ್' },
    { icon: '➕', title: 'ಹೊಸ ಬೆಳೆ ಪಟ್ಟಿ ಮಾಡಿ (ಶೂನ್ಯ ಕಮಿಷನ್)', query: 'ಹೊಸ ಬೆಳೆ ಪಟ್ಟಿ ಮಾಡಿ', category: 'ಬೆಳೆ ಮಾರಾಟ' },
    { icon: '📈', title: 'ಲೈವ್ ಬಿಡ್ಡಿಂಗ್ ಕೋಣೆಗೆ ಕರೆದೊಯ್ಯಿರಿ', query: 'ಲೈವ್ ಬಿಡ್ಡಿಂಗ್', category: 'ನೇರ ಮಾರುಕಟ್ಟೆ' },
    { icon: '🚚', title: 'ಹೊಲದಿಂದ ಮಂಡಿಗೆ ಪಿಕಪ್ ವಾಹನ ಬುಕ್ ಮಾಡಿ', query: 'ಸಾರಿಗೆ ಲಾರಿ ಬುಕ್ ಮಾಡಿ', category: 'ಸ್ಮಾರ್ಟ್ ಸಾರಿಗೆ' },
    { icon: '🎧', title: 'ಅಗ್ರಿಮಿತ್ರ ಹೇಗೆ ಬಳಸುವುದು? (೫ ಹಂತದ ಟೂರ್)', query: 'ಕಲಿಸು', category: 'ಆಡಿಯೋ ಗೈಡ್' }
  ] : currentLanguage === 'hi' ? [
    { icon: '🍅', title: 'मेरे पास 500 किलो टमाटर है, कहाँ बेच सकता हूँ?', query: 'मेरे पास 500 किलो टमाटर है, कहाँ बेच सकता हूँ?', category: 'हस्ताक्षर फसल बिक्री 🏆' },
    { icon: '🧾', title: 'स्वचालित डिजिटल बिल एवं लेन-देन रिपोर्ट (कृषि मंत्रालय)', query: 'मेरे लेनदेन और बिल दिखाएं', category: 'कृषि मंत्रालय 🏆' },
    { icon: '🛡️', title: 'गन्ने का तांबा रोग एवं फसल रोग नियंत्रण के उपाय?', query: 'गन्ने का तांबा रोग नियंत्रण उपाय', category: 'रोग नियंत्रण (उपाय)' },
    { icon: '🌾', title: 'गेहूं का आज का मंडी भाव क्या है?', query: 'गेहूं का आज का मंडी भाव क्या है?', category: 'मंडी भाव' },
    { icon: '🧅', title: 'प्याज की सबसे ऊंची लाइव बोली कौन सी है?', query: 'प्याज की सबसे अच्छी बोली कौन सी है?', category: 'लाइव बोली' },
    { icon: '➕', title: 'नई फसल दर्ज करें (0% दलाली)', query: 'नई फसल दर्ज करें', category: 'फसल बिक्री' },
    { icon: '📈', title: 'लाइव बोली कक्ष खोलें', query: 'लाइव बोली', category: 'ट्रेडिंग' },
    { icon: '🚚', title: 'खेत से मंडी तक गाड़ी बुक करें', query: 'गाड़ी बुक करें', category: 'ट्रांसपोर्ट' },
    { icon: '🎧', title: 'एग्रीमित्र कैसे चलाएं? (5 चरण गाइड)', query: 'सीखना है', category: 'ऑडियो गाइड' }
  ] : [
    { icon: '🍅', title: 'I have 500 kg of tomatoes. Where can I sell them?', query: 'I have 500 kg of tomatoes. Where can I sell them?', category: 'Signature Voice Selling 🏆' },
    { icon: '🧾', title: 'Automated Invoice & Transaction Reports (Ministry Challenge)', query: 'Show my transaction bills and invoices', category: 'Ministry Challenge 🏆' },
    { icon: '🛡️', title: 'Sugarcane rust & crop disease control remedies?', query: 'Sugarcane rust disease control remedies', category: 'Crop Doctor (Remedy)' },
    { icon: '🌾', title: 'What is today wheat Mandi rate?', query: 'Today Wheat Mandi rate?', category: 'Mandi Price' },
    { icon: '🧅', title: 'What is highest live bid on Onion?', query: 'What is the highest live bid on Onion?', category: 'Live Bids' },
    { icon: '➕', title: 'List New Crop Produce (0% Commission)', query: 'List new crop produce', category: 'Crop Selling' },
    { icon: '📈', title: 'Go to Live Stock Bidding Floor', query: 'Go to Live Bidding', category: 'Bidding' },
    { icon: '🚚', title: 'Book Farm-Gate Pickup Truck', query: 'Book pickup truck', category: 'Logistics' },
    { icon: '🎧', title: 'How to use AgriMitra? (5-Step Tour)', query: 'Tutorial', category: 'Audio Tour' }
  ];
    { icon: '📈', title: 'Go to Live Stock Bidding Floor', query: 'Go to Live Bidding', category: 'Bidding' },
    { icon: '🚚', title: 'Book Farm-Gate Pickup Truck', query: 'Book pickup truck', category: 'Logistics' },
    { icon: '🎧', title: 'How to use AgriMitra? (5-Step Tour)', query: 'Tutorial', category: 'Audio Tour' }
  ];

  // Quick Chips in Bar
  const promptChips = currentLanguage === 'kn' ? [
    { label: '🍅 500 ಕೆಜಿ ಟೊಮೇಟೊ ಮಾರಾಟ', action: () => handleSelectVoicePrompt('ನನ್ನ ಬಳಿ 500 ಕೆಜಿ ಟೊಮೇಟೊ ಇದೆ. ಎಲ್ಲಿ ಮಾರಾಟ ಮಾಡಬಹುದು?') },
    { label: '🧾 ಡಿಜಿಟಲ್ ಬಿಲ್‌ಗಳು & ವಹಿವಾಟು', action: () => handleSelectVoicePrompt('ನನ್ನ ವಹಿವಾಟು ಬಿಲ್ ತೋರಿಸಿ') },
    { label: '🛡️ ರೋಗ ನಿಯಂತ್ರಣ (ಉಪಾಯ)', action: () => handleSelectVoicePrompt('ಕಬ್ಬಿನ ತುಕ್ಕು ರೋಗ ನಿಯಂತ್ರಣ ಉಪಾಯ') },
    { label: 'ಈ ಪುಟವನ್ನು ವಿವರಿಸಿ', action: handleExplainCurrentPage },
    { label: 'ಹೊಸ ಬೆಳೆ ಪಟ್ಟಿ ಮಾಡಿ', action: () => handleSelectVoicePrompt('ಹೊಸ ಬೆಳೆ ಪಟ್ಟಿ ಮಾಡಿ') },
    { label: 'ಲೈವ್ ಬಿಡ್ಡಿಂಗ್', action: () => handleSelectVoicePrompt('ಲೈವ್ ಬಿಡ್ಡಿಂಗ್') },
    { label: 'ಪಿಕಪ್ ಲಾರಿ ಬುಕ್ ಮಾಡಿ', action: () => handleSelectVoicePrompt('ಸಾರಿಗೆ ಲಾರಿ ಬುಕ್ ಮಾಡಿ') },
    { label: '೫ ಹಂತದ ಧ್ವನಿ ಟೂರ್', action: onOpenVoiceTour }
  ] : currentLanguage === 'hi' ? [
    { label: '🍅 500 किलो टमाटर कहाँ बेचें?', action: () => handleSelectVoicePrompt('मेरे पास 500 किलो टमाटर है, कहाँ बेच सकता हूँ?') },
    { label: '🧾 डिजिटल बिल व लेनदेन', action: () => handleSelectVoicePrompt('मेरे लेनदेन और बिल दिखाएं') },
    { label: '🛡️ रोग नियंत्रण (उपाय)', action: () => handleSelectVoicePrompt('गन्ने का तांबा रोग नियंत्रण उपाय') },
    { label: 'इस पेज को समझाएं', action: handleExplainCurrentPage },
    { label: 'नई फसल दर्ज करें', action: () => handleSelectVoicePrompt('नई फसल दर्ज करें') },
    { label: 'लाइव बोली कक्ष', action: () => handleSelectVoicePrompt('लाइव बोली') },
    { label: 'गाड़ी बुक करें', action: () => handleSelectVoicePrompt('गाड़ी बुक करें') },
    { label: '5-चरण गाइड', action: onOpenVoiceTour }
  ] : [
    { label: '🍅 Sell 500 kg Tomatoes', action: () => handleSelectVoicePrompt('I have 500 kg of tomatoes. Where can I sell them?') },
    { label: '🧾 Digital Bills & Invoices', action: () => handleSelectVoicePrompt('Show my transaction bills and invoices') },
    { label: '🛡️ Disease Control (Remedy)', action: () => handleSelectVoicePrompt('Sugarcane rust disease control remedies') },
    { label: 'Explain this page', action: handleExplainCurrentPage },
    { label: 'List new crop produce', action: () => handleSelectVoicePrompt('List new crop produce') },
    { label: 'Go to Live Bidding', action: () => handleSelectVoicePrompt('Go to Live Bidding') },
    { label: 'Book pickup truck', action: () => handleSelectVoicePrompt('Book pickup truck') },
    { label: '5-Step Voice Tour', action: onOpenVoiceTour }
  ];

  return (
    <>
      <div className="w-full bg-gradient-to-r from-emerald-950 via-emerald-900 to-teal-950 text-white shadow-xl border-y border-emerald-700/60 transition-all duration-300">
        <div className="w-full px-2 sm:px-4 lg:px-6 py-2.5">
          
          {/* Main Bar Top Row */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-2.5 sm:gap-3">
            
            {/* Left: Guide Avatar & Title */}
            <div className="flex items-center space-x-2.5 sm:space-x-3">
              <div className="relative shrink-0">
                <img 
                  src="/agrimitra-logo.jpg" 
                  alt="AgriMitra AI" 
                  className="w-9 h-9 sm:w-11 sm:h-11 rounded-2xl object-cover ring-2 ring-emerald-400 shadow-md"
                />
                <span className={`absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full border-2 border-emerald-950 ${
                  isSpeaking ? 'bg-amber-400 animate-ping' : isListening ? 'bg-rose-500 animate-pulse' : 'bg-green-400'
                }`} />
              </div>

              <div>
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <span className="font-black text-xs sm:text-sm tracking-wide text-white flex items-center gap-1.5">
                    <span>AgriMitra Voice Assistant</span>
                    <span className="bg-emerald-800 text-emerald-200 text-[9px] sm:text-[10px] px-2 py-0.5 rounded-full font-mono font-bold">
                      {langObj.native}
                    </span>
                  </span>
                  <span className="text-[9px] sm:text-[10px] bg-amber-400/20 text-amber-300 px-2 py-0.5 rounded-full border border-amber-400/30 font-semibold hidden sm:inline-block">
                    Voice First
                  </span>
                </div>
                <p className="text-[11px] sm:text-xs text-emerald-200 font-medium line-clamp-1">
                  {currentLanguage === 'kn'
                    ? 'ರೈತರಿಗಾಗಿ ಧ್ವನಿ ಮಾರ್ಗದರ್ಶಿ • ಎಲ್ಲಿ ಕ್ಲಿಕ್ ಮಾಡಬೇಕೆಂದು ಕೇಳಿ ಅಥವಾ ಆಡಿಯೋ ಆಲಿಸಿ'
                    : currentLanguage === 'hi'
                    ? 'किसानों के लिए बोलकर चलने वाला साथी • क्या करना है पूछें या सुनें'
                    : 'Friendly spoken assistant for farmers • Speak commands or listen to guide'}
                </p>
              </div>
            </div>

            {/* Right: Primary Interactive Action Buttons (Compact, never cut off on any desktop or phone) */}
            <div className="flex items-center flex-wrap gap-1.5 sm:gap-2">
              
              {/* 1. Large Big Mic Button (Voice Command) */}
              <button
                onClick={toggleListening}
                className={`px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-xl font-bold text-xs flex items-center gap-1.5 shadow-md transition-all duration-200 cursor-pointer ${
                  isListening
                    ? 'bg-rose-600 hover:bg-rose-700 text-white animate-pulse ring-4 ring-rose-400/40'
                    : 'bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-400 hover:to-green-400 text-slate-950 font-black hover:scale-103'
                }`}
                title="Click and speak in your language"
              >
                {isListening ? (
                  <>
                    <MicOff className="w-3.5 h-3.5 text-white" />
                    <span>
                      {currentLanguage === 'kn' ? 'ಆಲಿಸುತ್ತಿದೆ...' : 'Listening...'}
                    </span>
                  </>
                ) : (
                  <>
                    <Mic className="w-3.5 h-3.5 text-slate-950" />
                    <span>
                      {currentLanguage === 'kn' ? 'ಮಾತನಾಡಿ' : 'Tap to Speak'}
                    </span>
                  </>
                )}
              </button>

              {/* 2. Explain Current Page Audio Button */}
              <button
                onClick={handleExplainCurrentPage}
                className={`px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all cursor-pointer border ${
                  isSpeaking
                    ? 'bg-amber-400 text-amber-950 border-amber-300 ring-2 ring-amber-300 animate-pulse'
                    : 'bg-emerald-800/80 hover:bg-emerald-700 text-white border-emerald-600/70 hover:scale-102'
                }`}
                title="Speak voice explanation of the current section"
              >
                {isSpeaking ? (
                  <>
                    <VolumeX className="w-3.5 h-3.5 text-amber-950" />
                    <span>{currentLanguage === 'kn' ? 'ನಿಲ್ಲಿಸಿ' : 'Stop'}</span>
                  </>
                ) : (
                  <>
                    <Volume2 className="w-3.5 h-3.5 text-emerald-300" />
                    <span>{currentLanguage === 'kn' ? 'ಪುಟ ವಿವರಿಸಿ' : 'Explain Page'}</span>
                  </>
                )}
              </button>

              {/* 3. Audio Tour Modal Trigger */}
              <button
                onClick={onOpenVoiceTour}
                className="px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-xl bg-teal-900/80 hover:bg-teal-800 text-teal-100 hover:text-white border border-teal-600/60 font-bold text-xs flex items-center gap-1.5 transition-all cursor-pointer hover:scale-102"
                title="Open step-by-step beginner voice tutorial"
              >
                <Headphones className="w-3.5 h-3.5 text-teal-300" />
                <span>{currentLanguage === 'kn' ? '೫ ಹಂತದ ಗೈಡ್' : 'Audio Tour'}</span>
              </button>

              {/* 4. Quick Spoken Voice Questions Modal Button */}
              <button
                onClick={() => setIsQuestionsModalOpen(true)}
                className="px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 hover:text-white border border-amber-400/50 font-bold text-xs flex items-center gap-1.5 transition-all cursor-pointer hover:scale-102"
                title="Browse and listen to popular spoken farmer queries"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>{currentLanguage === 'kn' ? 'ಧ್ವನಿ ಪ್ರಶ್ನೆಗಳು' : 'Questions'}</span>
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

          {/* Spoken Feedback / Context Box (When active or error occurred) */}
          {spokenFeedback && !isListening && (
            <div className={`mt-3 p-3.5 rounded-2xl border text-xs animate-in slide-in-from-top-2 duration-150 ${
              spokenFeedback.type === 'error'
                ? 'bg-gradient-to-r from-rose-950/90 via-slate-900 to-amber-950/80 border-rose-500/60 text-rose-100 shadow-lg'
                : 'bg-emerald-950/80 border-emerald-600/70 text-emerald-100 shadow-md'
            }`}>
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start space-x-2.5">
                  <span className="text-base mt-0.5 shrink-0">
                    {spokenFeedback.type === 'error' ? '⚠️' : '📢'}
                  </span>
                  <div>
                    {spokenFeedback.title && (
                      <h5 className="font-bold text-white text-xs mb-1">
                        {spokenFeedback.title}
                      </h5>
                    )}
                    <p className="font-medium leading-relaxed whitespace-pre-wrap">
                      {spokenFeedback.text}
                    </p>

                    {/* Matched Buyer Action Card for Direct Produce Selling */}
                    {spokenFeedback.buyerMatches && spokenFeedback.buyerMatches.length > 0 && (
                      <div className="mt-3 pt-3 border-t border-emerald-500/40 space-y-2">
                        <div className="flex items-center justify-between text-xs font-bold text-amber-300">
                          <span>{currentLanguage === 'kn' ? '🏆 ಗರಿಷ್ಠ ದರದ ಪರಿಶೀಲಿತ ಖರೀದಿದಾರರ ಆಫರ್:' : currentLanguage === 'hi' ? '🏆 सर्वोत्तम सत्यापित खरीदार बोली:' : '🏆 Top Matched Verified Buyer:'}</span>
                          <span className="text-[10px] bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded-full border border-emerald-400/30 font-bold">
                            0% Commission
                          </span>
                        </div>

                        {spokenFeedback.buyerMatches.slice(0, 1).map((b, idx) => (
                          <div key={idx} className="p-3 rounded-xl bg-white/10 border border-emerald-400/40 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="font-extrabold text-white text-xs sm:text-sm">{b.buyerName}</span>
                                <span className="text-[10px] bg-amber-400/20 text-amber-300 px-1.5 py-0.5 rounded font-bold border border-amber-400/30">
                                  ★ {b.rating}
                                </span>
                              </div>
                              <p className="text-[11px] text-emerald-200 mt-0.5">
                                {b.deliveryTerms} • <strong className="text-white">₹{b.pricePerUnit}/Qtl</strong> (ಒಟ್ಟು: <strong className="text-amber-300">₹{b.totalAmount?.toLocaleString()}</strong>)
                              </p>
                            </div>

                            {spokenFeedback.actionData && (
                              <button
                                onClick={() => {
                                  directSellFromAIAdvice(spokenFeedback.actionData);
                                  setSpokenFeedback(null);
                                }}
                                className="px-4 py-2 bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-600 hover:to-green-600 text-white font-extrabold rounded-xl text-xs shadow-lg hover:scale-102 active:scale-98 transition-all cursor-pointer shrink-0 flex items-center justify-center gap-1.5 border border-emerald-300/40"
                              >
                                <span>🤝</span>
                                <span>{currentLanguage === 'kn' ? 'ಈಗಲೇ ₹10,250 ಕ್ಕೆ ಮಾರಾಟ ಮಾಡಿ' : currentLanguage === 'hi' ? 'तुरंत ₹10,250 में बेचें' : 'Sell Now for ₹10,250'}</span>
                              </button>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                <button
                  onClick={() => {
                    aiVoiceService.stopSpeaking();
                    setIsSpeaking(false);
                    setSpokenFeedback(null);
                  }}
                  className="text-white/60 hover:text-white text-xs px-1.5 py-0.5 rounded-lg hover:bg-white/10 font-bold cursor-pointer shrink-0"
                >
                  ✕
                </button>
              </div>

              {/* In case of error/restriction, offer instant clickable spoken buttons right inside the banner */}
              {spokenFeedback.type === 'error' && (
                <div className="mt-3 pt-2.5 border-t border-rose-500/40 flex items-center gap-1.5 overflow-x-auto scrollbar-none pb-0.5">
                  <span className="text-[11px] font-bold text-amber-300 shrink-0">
                    {currentLanguage === 'kn' ? 'ತ್ವರಿತ ಧ್ವನಿ ಆಜ್ಞೆಗಳು:' : 'Try instant voice prompts:'}
                  </span>
                  {farmerQuestions.slice(0, 4).map((q, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSelectVoicePrompt(q.query)}
                      className="px-2.5 py-1 bg-white/10 hover:bg-white/20 text-white rounded-full text-[11px] font-semibold shrink-0 transition-all cursor-pointer hover:scale-102 flex items-center gap-1 border border-white/20"
                    >
                      <span>{q.icon}</span>
                      <span>{q.title}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Quick Voice Command Chips (Always accessible below the bar) */}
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

      {/* Voice Questions Interactive Dialog (100% accessible for all farmers & browsers) */}
      {isQuestionsModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/80 backdrop-blur-sm animate-in fade-in duration-150">
          <div className="bg-white rounded-3xl shadow-2xl max-w-lg w-full overflow-hidden border border-emerald-900/20 animate-in zoom-in-95 duration-150 flex flex-col max-h-[90vh]">
            
            {/* Header */}
            <div className="bg-gradient-to-r from-emerald-800 via-emerald-700 to-green-700 text-white p-4 sm:p-5 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-2xl bg-white/10 flex items-center justify-center text-2xl border border-white/20">
                  🎙️
                </div>
                <div>
                  <h3 className="font-black text-base">
                    {currentLanguage === 'kn' ? 'ರೈತರ ಧ್ವನಿ ಪ್ರಶ್ನೆಗಳು' : 'Farmer Voice Questions'}
                  </h3>
                  <p className="text-xs text-emerald-100 font-medium">
                    {currentLanguage === 'kn'
                      ? 'ಯಾವುದೇ ಪ್ರಶ್ನೆಯನ್ನು ಒತ್ತಿರಿ, ಅಗ್ರಿಮಿತ್ರ ತಕ್ಷಣ ಆಡಿಯೋ ಮೂಲಕ ಉತ್ತರಿಸುತ್ತದೆ'
                      : 'Tap any question to hear spoken audio and auto-navigate'}
                  </p>
                </div>
              </div>

              <button
                onClick={() => setIsQuestionsModalOpen(false)}
                className="p-2 text-white/80 hover:text-white hover:bg-white/10 rounded-2xl transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Questions Grid */}
            <div className="p-4 sm:p-5 overflow-y-auto space-y-2.5">
              <div className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-1">
                {currentLanguage === 'kn' ? 'ಜನಪ್ರಿಯ ಪ್ರಶ್ನೆಗಳು & ಆಜ್ಞೆಗಳು:' : 'Popular Spoken Inquiries & Commands:'}
              </div>

              {farmerQuestions.map((q, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSelectVoicePrompt(q.query)}
                  className="w-full text-left p-3.5 rounded-2xl border border-slate-200 hover:border-emerald-500 bg-slate-50 hover:bg-emerald-50/70 transition-all duration-200 flex items-center justify-between group cursor-pointer hover:shadow-md"
                >
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl p-2 rounded-xl bg-white shadow-xs border border-slate-100 group-hover:scale-110 transition-transform">
                      {q.icon}
                    </span>
                    <div>
                      <span className="text-[10px] uppercase font-bold text-emerald-700 bg-emerald-100/80 px-1.5 py-0.5 rounded">
                        {q.category}
                      </span>
                      <h4 className="text-xs sm:text-sm font-bold text-slate-900 mt-1">
                        {q.title}
                      </h4>
                    </div>
                  </div>

                  <div className="w-8 h-8 rounded-full bg-emerald-700 text-white flex items-center justify-center opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all shrink-0">
                    <Volume2 className="w-4 h-4" />
                  </div>
                </button>
              ))}
            </div>

            {/* Footer */}
            <div className="bg-slate-50 border-t border-slate-200 p-3.5 text-center text-xs text-slate-500">
              💡 {currentLanguage === 'kn' 
                ? 'ಧ್ವನಿ ಇಲ್ಲದಿದ್ದರೂ ಈ ಬಟನ್‌ಗಳು ಎಲ್ಲಾ ಕಂಪ್ಯೂಟರ್ ಹಾಗೂ ಮೊಬೈಲ್‌ಗಳಲ್ಲಿ ೧೦೦% ಕೆಲಸ ಮಾಡುತ್ತವೆ' 
                : '100% works across all browsers and devices with crystal-clear audio responses'}
            </div>

          </div>
        </div>
      )}
    </>
  );
};

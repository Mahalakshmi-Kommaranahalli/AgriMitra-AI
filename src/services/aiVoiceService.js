// AI Agricultural Assistant & Multilingual Voice Interaction Engine
// Primary: English, Secondary: Kannada (ಕನ್ನಡ), Optional: All Major Indian Languages

export class AIVoiceService {
  constructor() {
    this.recognition = null;
    this.synth = typeof window !== 'undefined' ? window.speechSynthesis : null;
    this.isListening = false;
  }

  isSpeechRecognitionSupported() {
    if (typeof window === 'undefined') return false;
    return !!(window.SpeechRecognition || window.webkitSpeechRecognition);
  }

  async requestMicrophonePermission() {
    if (typeof navigator !== 'undefined' && navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        // Immediately release tracks so mic is freed for recognition
        stream.getTracks().forEach(track => track.stop());
        return { success: true };
      } catch (err) {
        return { 
          success: false, 
          errorType: err.name || 'PermissionDenied',
          message: err.message 
        };
      }
    }
    return { success: true }; // Fallback if mediaDevices not available
  }

  async startListening(speechCode = 'en-IN', onResult, onError, onEnd, onInterim) {
    if (typeof window === 'undefined') return;

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      if (onError) {
        onError('NOT_SUPPORTED', 'Speech recognition is not supported in this browser. Please use Chrome, Edge, or text input.');
      }
      return;
    }

    // Stop any existing session
    this.stopListening();

    // 1. Explicitly request microphone access to trigger browser permission dialog
    const permResult = await this.requestMicrophonePermission();
    if (!permResult.success) {
      if (onError) {
        if (permResult.errorType === 'NotAllowedError' || permResult.errorType === 'PermissionDeniedError') {
          onError('NOT_ALLOWED', 'Microphone permission was blocked. Please click the microphone icon in your browser address bar and choose "Allow".');
        } else {
          onError('HARDWARE_ERROR', 'No working microphone found. Please connect or unmute your microphone.');
        }
      }
      return;
    }

    // 2. Freshly instantiate SpeechRecognition for each session
    try {
      this.recognition = new SpeechRecognition();
      this.recognition.lang = speechCode;
      this.recognition.continuous = false;
      this.recognition.interimResults = true;
      this.recognition.maxAlternatives = 1;

      let finalResultCaptured = false;

      this.recognition.onstart = () => {
        this.isListening = true;
      };

      this.recognition.onresult = (event) => {
        let interimText = '';
        let finalText = '';

        for (let i = event.resultIndex; i < event.results.length; ++i) {
          const transcript = event.results[i][0].transcript;
          if (event.results[i].isFinal) {
            finalText += transcript;
          } else {
            interimText += transcript;
          }
        }

        if (interimText && onInterim) {
          onInterim(interimText);
        }

        if (finalText && !finalResultCaptured) {
          finalResultCaptured = true;
          this.isListening = false;
          if (onResult) onResult(finalText.trim());
        }
      };

      this.recognition.onerror = (event) => {
        this.isListening = false;
        let userMessage = 'Voice recognition error';
        
        switch (event.error) {
          case 'not-allowed':
          case 'service-not-allowed':
            userMessage = 'Microphone permission blocked. Please allow microphone access in your browser settings (or lock icon in address bar).';
            break;
          case 'network':
            userMessage = 'Speech recognition network service unavailable (Brave Shields or offline). You can use the quick voice prompt buttons below!';
            break;
          case 'no-speech':
            userMessage = 'No speech detected. Please speak closer to your microphone or click again to retry.';
            break;
          case 'audio-capture':
            userMessage = 'No microphone device detected. Please verify your microphone is plugged in and enabled.';
            break;
          default:
            userMessage = `Voice recognition error: ${event.error}`;
        }

        if (onError) onError(event.error, userMessage);
      };

      this.recognition.onend = () => {
        this.isListening = false;
        if (onEnd) onEnd();
      };

      this.recognition.start();
    } catch (err) {
      this.isListening = false;
      if (onError) onError('EXCEPTION', err.message || 'Failed to start voice recognition');
    }
  }

  stopListening() {
    if (this.recognition) {
      try {
        this.recognition.abort();
      } catch (e) {}
      this.recognition = null;
    }
    this.isListening = false;
  }

  speakText(text, speechCode = 'en-IN', onEnd) {
    if (!this.synth) return;

    this.synth.cancel(); // Stop any ongoing speech

    // Remove markdown symbols for clean speech
    const cleanText = text.replace(/[*_#`~[\]]/g, '').replace(/₹/g, 'Rupees ');

    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.rate = 0.95; // comfortable cadence
    utterance.pitch = 1.0;

    // Try finding a matching language voice
    const voices = this.synth.getVoices();
    const langPrefix = speechCode.split('-')[0].toLowerCase();
    const matchedVoice = voices.find(v => v.lang.toLowerCase().startsWith(langPrefix)) ||
                         voices.find(v => v.lang.toLowerCase().includes('in'));

    if (matchedVoice) {
      utterance.voice = matchedVoice;
    }
    utterance.lang = speechCode;

    if (onEnd) {
      utterance.onend = onEnd;
    }

    this.synth.speak(utterance);
  }

  stopSpeaking() {
    if (this.synth) {
      this.synth.cancel();
    }
  }

  // Multilingual Intent Resolution & Contextual AI Advice
  processQuery(query, language = 'en', context = {}) {
    const q = query.toLowerCase().trim();

    // Check for wheat / गेहूं / ಗೋಧಿ
    if (q.includes('wheat') || q.includes('ಗೋಧಿ') || q.includes('गेहूं') || q.includes('गहू') || q.includes('గోధుಮ') || q.includes('கோதுமை')) {
      if (language === 'kn') {
        return {
          text: "🌾 **ಗೋಧಿ ಮಾರುಕಟ್ಟೆ ವಿಶ್ಲೇಷಣೆ (Wheat Market Intelligence):**\nಪ್ರಸ್ತುತ ಮಂಡಿಗಳಲ್ಲಿ ಶರಬತಿ ಗೋಧಿಯ ಸರಾಸರಿ ಬೆಲೆ ₹2,450 ಪ್ರತಿ ಕ್ವಿಂಟಾಲ್ ಆಗಿದೆ.\n- **ಲೈವ್ ಬಿಡ್ಡಿಂಗ್ ಅಪ್‌ಡೇಟ್:** ITC e-Choupal ಪ್ರಸ್ತುತ ₹2,620 ರ ಗರಿಷ್ಠ ಬಿಡ್ ನೀಡುತ್ತಿದೆ (+₹170 ಹೆಚ್ಚು)!\n- **AI ಸಲಹೆ:** ಮದುವೆ ಸೀಸನ್ ಕಾರಣ ಬೇಡಿಕೆ ಹೆಚ್ಚಾಗಿದೆ. ₹2,600 ಕ್ಕಿಂತ ಹೆಚ್ಚಿನ ಲೈವ್ ಬಿಡ್ ಸ್ವೀಕರಿಸುವುದು ನೇರ ಲಾಭದಾಯಕವಾಗಿದೆ.",
          audioPrompt: "ಪ್ರಸ್ತುತ ಗೋಧಿಯ ಸರಾಸರಿ ದರ 2450 ರೂಪಾಯಿ. ಲೈವ್ ಬಿಡ್ಡಿಂಗ್‌ನಲ್ಲಿ ಗರಿಷ್ಠ ದರ 2620 ರೂಪಾಯಿ ಸಿಗುತ್ತಿದೆ."
        };
      }
      if (language === 'hi') {
        return {
          text: "🌾 **गेहूं बाजार विश्लेषण (Wheat Intelligence):**\nवर्तमान में एमपी और पंजाब मंडियों में शरबती गेहूं का औसत भाव ₹2,450 प्रति क्विंटल है।\n- **लाइव बिडिंग अपडेट:** आईटीसी (ITC e-Choupal) वर्तमान में ₹2,620 की उच्चतम बोली दे रहा है, जो मंडी से ₹170 अधिक है!\n- **एआई सलाह:** वर्तमान ₹2,620 की बोली स्वीकार करना अत्यधिक लाभदायक है।",
          audioPrompt: "वर्तमान में गेहूं का औसत भाव ₹2,450 है। उच्चतम बोली ₹2,620 मिल रही है।"
        };
      }
      return {
        text: "🌾 **Wheat Market Intelligence:**\nCurrently Sharbati Wheat average mandi rate is ₹2,450/Qtl.\n- **Live Bidding Update:** ITC e-Choupal has placed the top competitive bid at ₹2,620/Qtl (+₹170 above standard APMC mandi)!\n- **AI Recommendation:** High procurement demand detected. Accepting bids above ₹2,600 saves intermediary commission and nets an additional ₹25,500 on a 150 Qtl lot.",
        audioPrompt: "Currently Wheat mandi average is 2450 Rupees. Highest live bid on AgriMitra AI is 2620 Rupees per quintal."
      };
    }

    // Check for onion / ಈರುಳ್ಳಿ / प्याज
    if (q.includes('onion') || q.includes('ಈರುಳ್ಳಿ') || q.includes('ಉಳ್ಳಾಗಡ್ಡಿ') || q.includes('प्याज') || q.includes('कांदा') || q.includes('ఉల్లి') || q.includes('வெங்காயம்')) {
      if (language === 'kn') {
        return {
          text: "🧅 **ಈರುಳ್ಳಿ ಮಾರುಕಟ್ಟೆ ವಿಶ್ಲೇಷಣೆ (Nashik Red Onion):**\nಲಾಸಲ್‌ಗಾಂವ್ ಹಾಗೂ ಬೆಳಗಾವಿ/ಬೆಂಗಳೂರು ಮಂಡಿಯಲ್ಲಿ ಸರಾಸರಿ ದರ ₹2,650/ಕ್ವಿಂಟಾಲ್ ಆಗಿದೆ.\n- **ಲೈವ್ ಬಿಡ್ಡಿಂಗ್:** ರಿಲಯನ್ಸ್ ಫ್ರೆಶ್ ಕಂಪನಿ ₹2,710/ಕ್ವಿಂಟಾಲ್ ಲೈವ್ ಬಿಡ್ ನೀಡಿದೆ.\n- **AI ಸಲಹೆ:** ಶೀತಲೀಕರಣ ಕೊರತೆ ತಪ್ಪಿಸಲು ₹2,700 ಮೇಲಿನ ಬಿಡ್ ತಕ್ಷಣ ಅಂತಿಮಗೊಳಿಸುವುದು ಸೂಕ್ತ.",
          audioPrompt: "ಈರುಳ್ಳಿಯ ಸರಾಸರಿ ಮಾರುಕಟ್ಟೆ ದರ 2650 ರೂಪಾಯಿ. ರಿಲಯನ್ಸ್ ಫ್ರೆಶ್ 2710 ರೂಪಾಯಿ ಬಿಡ್ ನೀಡಿದೆ."
        };
      }
      if (language === 'hi') {
        return {
          text: "🧅 **प्याज बाजार विश्लेषण (Nashik Onion):**\nलासलगांव मंडी में लाल प्याज का औसत भाव ₹2,650/क्विंटल चल रहा है।\n- **लाइव बोली:** रिलायंस फ्रेश ने ₹2,710/क्विंटल की लाइव बोली लगाई है।",
          audioPrompt: "नासिक प्याज का भाव ₹2,650 चल रहा है। रिलायंस फ्रेश की ₹2,710 की बोली सबसे अच्छी है।"
        };
      }
      return {
        text: "🧅 **Onion Market Intelligence (Nashik Red):**\nAverage APMC Lasalgaon price is ₹2,650/Qtl.\n- **Live Bidding:** Reliance Fresh has placed a leading bid of ₹2,710/Qtl with farm-gate pickup.\n- **AI Recommendation:** Lock in bids above ₹2,700 now to avoid storage perishability risk.",
        audioPrompt: "Nashik onion average price is 2650 Rupees. Top bid is 2710 Rupees per quintal."
      };
    }

    // Check for paddy / rice / ಭತ್ತ / ಅಕ್ಕಿ / धान
    if (q.includes('paddy') || q.includes('rice') || q.includes('ಭತ್ತ') || q.includes('ಅಕ್ಕಿ') || q.includes('धान') || q.includes('వరి') || q.includes('அரிசி')) {
      if (language === 'kn') {
        return {
          text: "🌾 **ಬಾಸುಮತಿ ಭತ್ತ 1121 ವಿಶ್ಲೇಷಣೆ:**\nಪ್ರಸ್ತುತ ಮಂಡಿ ಬೆಲೆ ₹4,150 ಪ್ರತಿ ಕ್ವಿಂಟಾಲ್.\n- **ಲೈವ್ ಬಿಡ್:** KRBL ಲಿಮಿಟೆಡ್ (ಇಂಡಿಯಾ ಗೇಟ್ ರೈಸ್) ₹4,280/ಕ್ವಿಂಟಾಲ್ ಬಿಡ್ ನೀಡಿದೆ.\n- **AI ಮುನ್ಸೂಚನೆ:** ರಫ್ತು ಬೇಡಿಕೆ ಹೆಚ್ಚಾಗಿರುವುದರಿಂದ ಬೆಲೆಗಳು ಸ್ಥಿರವಾಗಿರುತ್ತವೆ.",
          audioPrompt: "ಬಾಸುಮತಿ ಭತ್ತದ ಮಂಡಿ ದರ 4150 ರೂಪಾಯಿ. ಕೆಆರ್‌ಬಿಎಲ್ ಕಂಪನಿ 4280 ರೂಪಾಯಿ ಬಿಡ್ ನೀಡಿದೆ."
        };
      }
      return {
        text: "🌾 **Basmati Paddy 1121 Intelligence:**\nStandard APMC rate is ₹4,150/Qtl.\n- **Live Bidding:** KRBL Ltd (India Gate Rice) is currently leading with ₹4,280/Qtl.\n- **AI Forecast:** Gulf export demand is strong. This bid provides a 3.1% premium with zero intermediary cuts.",
        audioPrompt: "Basmati Paddy mandi benchmark is 4150 Rupees. KRBL leads with 4280 Rupees."
      };
    }

    // Check for bidding / ಬಿಡ್ಡಿಂಗ್ / ಲೈವ್ ಬಿಡ್ / how to bid
    if (q.includes('bid') || q.includes('ಬಿಡ್ಡಿಂಗ್') || q.includes('ಹರಾಜು') || q.includes('बोली') || q.includes('लिलाव') || q.includes('how to')) {
      if (language === 'kn') {
        return {
          text: "📈 **ಲೈವ್ ಬಿಡ್ಡಿಂಗ್ ಪ್ರಕ್ರಿಯೆ (Stock-Market Live Bidding):**\n1. **ಬೆಳೆ ನೋಂದಣಿ:** ರೈತರು ತಮ್ಮ ಬೆಳೆ, ಪ್ರಮಾಣ (ಕ್ವಿಂಟಾಲ್) ಮತ್ತು ಕನಿಷ್ಠ ದರವನ್ನು ನಮೂದಿಸುತ್ತಾರೆ.\n2. **ಖರೀದಿದಾರರ ಪೈಪೋಟಿ:** ಸಂಸ್ಥೆಗಳು ಷೇರು ಮಾರುಕಟ್ಟೆಯಂತೆ ಸ್ಪರ್ಧಿಸಿ ಹೆಚ್ಚಿನ ಬೆಲೆ ಬಿಡ್ ಮಾಡುತ್ತವೆ.\n3. **ಒಪ್ಪಿಗೆ:** ರೈತರು ಉತ್ತಮ ಬಿಡ್ ಅನ್ನು 'Accept Bid' ಕ್ಲಿಕ್ ಮಾಡಿ ತಕ್ಷಣ ಖಚಿತಪಡಿಸಬಹುದು.\n4. **ಪಾರದರ್ಶಕ ಪಾವತಿ:** ಖರೀದಿದಾರರ ಪ್ರಿಪೇಯ್ಡ್ ವಾಲೆಟ್‌ನಿಂದ ನೇರ ಪಾವತಿ ಬಿಡುಗಡೆಯಾಗುತ್ತದೆ ಮತ್ತು ರೈತರಿಗೆ ಲಾಯಲ್ಟಿ ಪಾಯಿಂಟ್ಸ್ ಸಿಗುತ್ತವೆ!",
          audioPrompt: "ಬೆಳೆಯನ್ನು ಲಿಸ್ಟ್ ಮಾಡಿ, ಖರೀದಿದಾರರು ಷೇರು ಮಾರುಕಟ್ಟೆಯಂತೆ ಸ್ಪರ್ಧಿಸುತ್ತಾರೆ, ನೀವು ಇಷ್ಟವಾದ ಬಿಡ್ ಸ್ವೀಕರಿಸಬಹುದು."
        };
      }
      return {
        text: "📈 **Stock Market Bidding Walkthrough:**\n1. Farmers list produce with reserve price.\n2. Verified institutional buyers compete on the live order book by placing incrementing bids.\n3. The farmer reviews offers and clicks 'Accept & Finalize Deal' with 0% intermediary fee.\n4. Payment is released from the buyer's prepaid wallet, generating an instant digital tax invoice.",
        audioPrompt: "List your crop with a reserve price, watch buyers compete with higher bids, and accept the top offer."
      };
    }

    // Check for wallet / ವಾಲೆಟ್ / prepaid
    if (q.includes('wallet') || q.includes('ವಾಲೆಟ್') || q.includes('ಹಣ') || q.includes('payment') || q.includes('वॉलेट')) {
      if (language === 'kn') {
        return {
          text: "💳 **ಖರೀದಿದಾರರ ಪ್ರಿಪೇಯ್ಡ್ ವಾಲೆಟ್:**\n- ಖರೀದಿದಾರರು UPI ಅಥವಾ ನೆಟ್‌ಬ್ಯಾಂಕಿಂಗ್ ಮೂಲಕ ತಮ್ಮ ವಾಲೆಟ್‌ಗೆ ಮುಂಗಡ ಹಣ ಜಮೆ ಮಾಡುತ್ತಾರೆ.\n- ರೈತರಿಗೆ ಈ ಪ್ಲಾಟ್‌ಫಾರ್ಮ್ 100% ಉಚಿತವಾಗಿದೆ (ಶೂನ್ಯ ನೋಂದಣಿ ಶುಲ್ಕ).\n- ರೈತರು ಬಿಡ್ ಸ್ವೀಕರಿಸಿದಾಗ ಮಾತ್ರ ವಾಲೆಟ್‌ನಿಂದ ಹಣ ಬಿಡುಗಡೆಯಾಗುತ್ತದೆ, ಆದ್ದರಿಂದ ರೈತರಿಗೆ ಯಾವುದೇ ಆರ್ಥಿಕ ಅಪಾಯವಿಲ್ಲ.",
          audioPrompt: "ಖರೀದಿದಾರರು ಪ್ರಿಪೇಯ್ಡ್ ವಾಲೆಟ್‌ನಲ್ಲಿ ಹಣ ಇಡುತ್ತಾರೆ. ರೈತರಿಗೆ ಇದು ಸಂಪೂರ್ಣ ಉಚಿತವಾಗಿದೆ."
        };
      }
      return {
        text: "💳 **Prepaid Buyer Wallet:**\n- Buyers load funds securely into their digital prepaid wallet via UPI, NetBanking, or Cards.\n- Farmers register and use the platform 100% free with no hidden charges.\n- Funds are held in escrow and settled immediately upon bid acceptance.",
        audioPrompt: "Buyers maintain a prepaid balance for instant verified transactions with zero risk for farmers."
      };
    }

    // Check for rewards / points / ರಿವಾರ್ಡ್ / ಪಾಯಿಂಟ್ಸ್
    if (q.includes('reward') || q.includes('point') || q.includes('ರಿವಾರ್ಡ್') || q.includes('ಪಾಯಿಂಟ್') || q.includes('ರಾಯಿತಿ') || q.includes('points')) {
      if (language === 'kn') {
        return {
          text: "🎁 **ರೈತ ಲಾಯಲ್ಟಿ ರಿವಾರ್ಡ್ ಪಾಯಿಂಟ್‌ಗಳು:**\n- ಪ್ರೊಫೈಲ್ ಪೂರ್ಣಗೊಳಿಸಿದರೆ: 100 ಪಾಯಿಂಟ್ಸ್\n- ಹೊಸ ಬೆಳೆ ನಮೂದಿಸಿದರೆ: 50 ಪಾಯಿಂಟ್ಸ್\n- ವ್ಯಾಪಾರ ಯಶಸ್ವಿಯಾದರೆ: 200+ ಪಾಯಿಂಟ್ಸ್\n- **ಬಳಕೆ:** 'ಕೃಷಿ ಉಪಕರಣ ಅಂಗಡಿ'ಯಲ್ಲಿ ಮಹೀಂದ್ರಾ ಟ್ರ್ಯಾಕ್ಟರ್, ಇಫ್ಕೋ ನ್ಯಾನೋ ಯೂರಿಯಾ, ಹನಿ ನೀರಾವರಿ ಹಾಗೂ ಸೌರ ಪಂಪ್‌ಗಳ ಮೇಲೆ ₹1,000 ದಿಂದ ₹30,000 ವರೆಗೆ ರಿಯಾಯಿತಿ ಪಡೆಯಿರಿ!",
          audioPrompt: "ಪ್ರತಿ ವ್ಯವಹಾರಕ್ಕೂ ನಿಮಗೆ ಲಾಯಲ್ಟಿ ಪಾಯಿಂಟ್‌ಗಳು ಸಿಗುತ್ತವೆ. ಇವುಗಳನ್ನು ಕೃಷಿ ಯಂತ್ರೋಪಕರಣಗಳ ರಿಯಾಯಿತಿಗೆ ಬಳಸಬಹುದು."
        };
      }
      return {
        text: "🎁 **Farmer Rewards & Loyalty Credits:**\n- Earn 100 pts on profile completion, 50 pts on listing, and 200+ pts on every finalized trade.\n- **Redeem in Agri Store:** Apply points for discounts on Mahindra Tractors, Jain Drip Irrigation, IFFCO Nano Urea, and AgriBot Spraying Drones!",
        audioPrompt: "Earn points for transactions and redeem them for major discounts on farm equipment and seeds."
      };
    }

    // Default conversational responses
    if (language === 'kn') {
      return {
        text: `🤖 **ಅಗ್ರಿಮಿತ್ರ AI ಸಹಾಯಕ:**\nನಿಮ್ಮ ಪ್ರಶ್ನೆ: *"${query}"*.\n\n- ನೀವು ಯಾವುದೇ ಬೆಳೆಯ (ಗೋಧಿ, ಭತ್ತ, ಈರುಳ್ಳಿ, ಟೊಮೆಟೊ, ಹತ್ತಿ) ಇಂದಿನ ಮಂಡಿ ದರ ಕೇಳಬಹುದು.\n- ಲೈವ್ ಹರಾಜು ಪ್ರಕ್ರಿಯೆ ಮತ್ತು ಉತ್ತಮ ಬಿಡ್ ಬಗ್ಗೆ ತಿಳಿಯಬಹುದು.\n- ಕೃಷಿ ಉಪಕರಣಗಳ ಮೇಲೆ ರಿವಾರ್ಡ್ ಪಾಯಿಂಟ್ ರಿಯಾಯಿತಿ ಪಡೆಯುವ ವಿಧಾನ ಕೇಳಬಹುದು.\n\n*ಮೈಕ್ ಒತ್ತಿ ಕನ್ನಡದಲ್ಲಿ ನೇರವಾಗಿ ಮಾತನಾಡಿ!*`,
        audioPrompt: "ನಮಸ್ಕಾರ ರೈತ ಮಿತ್ರರೇ! ನೀವು ಯಾವುದೇ ಬೆಳೆಯ ತಾಜಾ ಮಾರುಕಟ್ಟೆ ದರ ಅಥವಾ ಬಿಡ್ಡಿಂಗ್ ವಿವರಗಳನ್ನು ನನ್ನನ್ನು ಕೇಳಬಹುದು."
      };
    }

    if (language === 'hi') {
      return {
        text: `🤖 **एग्रीमित्र एआई सहायक:**\nमैंने आपका प्रश्न समझा: *"${query}"*.\n\n- आप मुझसे किसी भी फसल (गेहूं, बासमती धान, टमाटर, प्याज, कपास) के आज के मंडी भाव पूछ सकते हैं।\n- अपनी फसल पर आई सर्वश्रेष्ठ लाइव बोली के बारे में जान सकते हैं।\n- कृषि स्टोर में रिवॉर्ड अंक रिडीम करने का तरीका पूछ सकते हैं!`,
        audioPrompt: "नमस्ते किसान भाई! आप मुझसे किसी भी फसल का ताजा मंडी भाव या लाइव बोली की जानकारी पूछ सकते हैं।"
      };
    }

    return {
      text: `🤖 **AgriMitra AI Assistant:**\nI analyzed your query: *"${query}"*.\n\n- You can ask for real-time Mandi benchmark prices for any crop (Wheat, Paddy, Tomato, Onion, Cotton, Sugarcane).\n- Inquire about live stock-market bidding strategies and best active offers.\n- Learn how to redeem your loyalty reward points for farm machinery discounts.\n\n*Press the microphone icon or type anytime!*`,
      audioPrompt: "Hello! You can ask me about live crop prices, bidding status, or redeeming reward points."
    };
  }
}

export const aiVoiceService = new AIVoiceService();

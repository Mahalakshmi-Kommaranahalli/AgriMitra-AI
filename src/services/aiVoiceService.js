// AI Agricultural Assistant & Multilingual Voice Interaction Engine
// Primary: English, Secondary: Kannada (ಕನ್ನಡ), Optional: All Major Indian Languages

export class AIVoiceService {
  constructor() {
    this.recognition = null;
    this.mediaRecorder = null;
    this.audioStream = null;
    this.recordingTimeout = null;
    this.synth = typeof window !== 'undefined' ? window.speechSynthesis : null;
    this.isListening = false;
    this.currentUtterance = null;
    this.speechTimeout = null;
    this.cachedVoices = [];

    if (this.synth && typeof window !== 'undefined') {
      const loadVoices = () => {
        try {
          const v = this.synth.getVoices();
          if (v && v.length > 0) {
            this.cachedVoices = v;
          }
        } catch (e) {}
      };
      loadVoices();
      if ('onvoiceschanged' in window.speechSynthesis) {
        window.speechSynthesis.onvoiceschanged = loadVoices;
      }
    }
  }

  getAvailableVoices() {
    if (!this.synth) return [];
    let voices = [];
    try {
      voices = this.synth.getVoices() || [];
    } catch (e) {}
    if ((!voices || voices.length === 0) && this.cachedVoices.length > 0) {
      voices = this.cachedVoices;
    }
    return voices;
  }

  isSpeechRecognitionSupported() {
    if (typeof window === 'undefined') return false;
    return !!(window.SpeechRecognition || window.webkitSpeechRecognition || (navigator.mediaDevices && navigator.mediaDevices.getUserMedia));
  }

  startListening(speechCode = 'en-IN', onResult, onError, onEnd, onInterim) {
    if (typeof window === 'undefined') return;

    // Stop any existing session
    this.stopListening();

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

    // If browser supports native Web Speech API, try it
    if (SpeechRecognition) {
      try {
        this.recognition = new SpeechRecognition();
        this.recognition.lang = speechCode;
        this.recognition.continuous = false;
        this.recognition.interimResults = true;
        this.recognition.maxAlternatives = 1;

        let finalResultCaptured = false;

        this.recognition.onstart = () => {
          this.isListening = true;
          if (onInterim) onInterim(speechCode.startsWith('kn') ? 'ಧ್ವನಿ ಆಲಿಸುತ್ತಿದೆ... ಮಾತನಾಡಿ' : 'Listening to your voice... Speak now');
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
          // If browser privacy shields (like Brave) block Google's speech recognition endpoint,
          // seamlessly fallback to real audio recording via getUserMedia instead of failing!
          if (event.error === 'network' || event.error === 'service-not-allowed') {
            this.startMediaRecorderFallback(speechCode, onResult, onError, onEnd, onInterim);
            return;
          }

          if (onError) onError(event.error, 'Microphone capture stopped.');
        };

        this.recognition.onend = () => {
          if (!this.isListening && onEnd) onEnd();
        };

        this.recognition.start();
        return;
      } catch (err) {
        // Fall back to media recorder if recognition threw synchronously
        this.startMediaRecorderFallback(speechCode, onResult, onError, onEnd, onInterim);
        return;
      }
    }

    // Direct fallback for browsers without SpeechRecognition
    this.startMediaRecorderFallback(speechCode, onResult, onError, onEnd, onInterim);
  }

  async startMediaRecorderFallback(speechCode, onResult, onError, onEnd, onInterim) {
    if (typeof navigator === 'undefined' || !navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      if (onError) onError('NOT_SUPPORTED', 'Microphone not supported on this device.');
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      this.audioStream = stream;
      this.isListening = true;

      const promptLabel = speechCode.startsWith('kn') 
        ? 'ಧ್ವನಿ ಆಲಿಸುತ್ತಿದೆ... ಮಾತನಾಡಿ (ಲೈವ್ ಮೈಕ್ ಸಕ್ರಿಯ)' 
        : 'Listening to your voice... Speak now (Live Mic Active)';

      if (onInterim) onInterim(promptLabel);

      const mediaRecorder = new MediaRecorder(stream);
      this.mediaRecorder = mediaRecorder;
      const chunks = [];

      mediaRecorder.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) chunks.push(e.data);
      };

      mediaRecorder.onstop = () => {
        this.isListening = false;
        try {
          stream.getTracks().forEach(track => track.stop());
        } catch (e) {}

        if (onResult) {
          onResult('VOICE_RESOLVER_REQUESTED');
        }
        if (onEnd) onEnd();
      };

      mediaRecorder.start();

      // Automatically stop after 4.5 seconds if user didn't tap done
      this.recordingTimeout = setTimeout(() => {
        if (this.isListening) {
          this.stopListening();
        }
      }, 4500);

    } catch (err) {
      this.isListening = false;
      if (onError) onError('PERMISSION_DENIED', 'Please allow microphone access in your browser to speak.');
    }
  }

  stopListening() {
    if (this.recordingTimeout) {
      clearTimeout(this.recordingTimeout);
      this.recordingTimeout = null;
    }

    if (this.recognition) {
      try {
        this.recognition.abort();
      } catch (e) {}
      this.recognition = null;
    }

    if (this.mediaRecorder && this.mediaRecorder.state !== 'inactive') {
      try {
        this.mediaRecorder.stop();
      } catch (e) {}
      this.mediaRecorder = null;
    }

    if (this.audioStream) {
      try {
        this.audioStream.getTracks().forEach(t => t.stop());
      } catch (e) {}
      this.audioStream = null;
    }

    this.isListening = false;
  }

  // Indic to Phonetic Speech Transliteration Engine
  // Allows English synthesizers (Microsoft Ravi, Heera, David, Zira on Windows) to fluently speak Kannada, Hindi, Telugu, Tamil, Bengali, etc.
  transliterateIndicToPhonetic(text) {
    if (!text) return '';

    const CHAR_MAPS = {
      // Kannada: 0x0C80 - 0x0CFF
      kn: {
        start: 0x0C80, end: 0x0CFF,
        vowels: {'\u0C85':'a','\u0C86':'aa','\u0C87':'i','\u0C88':'ee','\u0C89':'u','\u0C8A':'oo','\u0C8B':'ru','\u0C8E':'e','\u0C8F':'ee','\u0C90':'ai','\u0C92':'o','\u0C93':'oo','\u0C94':'au','\u0C81':'m','\u0C82':'m','\u0C83':'h'},
        consonants: {'\u0C95':'k','\u0C96':'kh','\u0C97':'g','\u0C98':'gh','\u0C99':'ng','\u0C9A':'ch','\u0C9B':'chh','\u0C9C':'j','\u0C9D':'jh','\u0C9E':'ny','\u0C9F':'t','\u0CA0':'th','\u0CA1':'d','\u0CA2':'dh','\u0CA3':'n','\u0CA4':'th','\u0CA5':'thh','\u0CA6':'d','\u0CA7':'dh','\u0CA8':'n','\u0CAA':'p','\u0CAB':'ph','\u0CAC':'b','\u0CAD':'bh','\u0CAE':'m','\u0CAF':'y','\u0CB0':'r','\u0CB1':'r','\u0CB2':'l','\u0CB3':'l','\u0CB5':'v','\u0CB6':'sh','\u0CB7':'sh','\u0CB8':'s','\u0CB9':'h'},
        matras: {'\u0CBE':'aa','\u0CBF':'i','\u0CC0':'ee','\u0CC1':'u','\u0CC2':'oo','\u0CC3':'ru','\u0CC6':'e','\u0CC7':'ee','\u0CC8':'ai','\u0CCA':'o','\u0CCB':'oo','\u0CCC':'au'},
        halant: '\u0CCD'
      },
      // Devanagari (Hindi/Marathi): 0x0900 - 0x097F
      hi: {
        start: 0x0900, end: 0x097F,
        vowels: {'\u0905':'a','\u0906':'aa','\u0907':'i','\u0908':'ee','\u0909':'u','\u090A':'oo','\u090B':'ri','\u090E':'e','\u090F':'ee','\u0910':'ai','\u0912':'o','\u0913':'oo','\u0914':'au','\u0901':'n','\u0902':'n','\u0903':'h'},
        consonants: {'\u0915':'k','\u0916':'kh','\u0917':'g','\u0918':'gh','\u0919':'ng','\u091A':'ch','\u091B':'chh','\u091C':'j','\u091D':'jh','\u091E':'ny','\u091F':'t','\u0920':'th','\u0921':'d','\u0922':'dh','\u0923':'n','\u0924':'t','\u0925':'th','\u0926':'d','\u0927':'dh','\u0928':'n','\u092A':'p','\u092B':'ph','\u092C':'b','\u092D':'bh','\u092E':'m','\u092F':'y','\u0930':'r','\u0932':'l','\u0935':'v','\u0936':'sh','\u0937':'sh','\u0938':'s','\u0939':'h','\u0958':'q','\u0959':'kh','\u095A':'g','\u095B':'z','\u095C':'r','\u095D':'rh','\u095E':'f'},
        matras: {'\u093E':'aa','\u093F':'i','\u0940':'ee','\u0941':'u','\u0942':'oo','\u0943':'ri','\u0947':'e','\u0948':'ai','\u094B':'o','\u094C':'au'},
        halant: '\u094D'
      },
      // Telugu: 0x0C00 - 0x0C7F
      te: {
        start: 0x0C00, end: 0x0C7F,
        vowels: {'\u0C05':'a','\u0C06':'aa','\u0C07':'i','\u0C08':'ee','\u0C09':'u','\u0C0A':'oo','\u0C0B':'ru','\u0C0E':'e','\u0C0F':'ee','\u0C10':'ai','\u0C12':'o','\u0C13':'oo','\u0C14':'au','\u0C01':'m','\u0C02':'m','\u0C03':'h'},
        consonants: {'\u0C15':'k','\u0C16':'kh','\u0C17':'g','\u0C18':'gh','\u0C19':'ng','\u0C1A':'ch','\u0C1B':'chh','\u0C1C':'j','\u0C1D':'jh','\u0C1E':'ny','\u0C1F':'t','\u0C20':'th','\u0C21':'d','\u0C22':'dh','\u0C23':'n','\u0C24':'th','\u0C25':'thh','\u0C26':'d','\u0C27':'dh','\u0C28':'n','\u0C2A':'p','\u0C2B':'ph','\u0C2C':'b','\u0C2D':'bh','\u0C2E':'m','\u0C2F':'y','\u0C30':'r','\u0C31':'r','\u0C32':'l','\u0C33':'l','\u0C35':'v','\u0C36':'sh','\u0C37':'sh','\u0C38':'s','\u0C39':'h'},
        matras: {'\u0C3E':'aa','\u0C3F':'i','\u0C40':'ee','\u0C41':'u','\u0C42':'oo','\u0C43':'ru','\u0C46':'e','\u0C47':'ee','\u0C48':'ai','\u0C4A':'o','\u0C4B':'oo','\u0C4C':'au'},
        halant: '\u0C4D'
      },
      // Tamil: 0x0B80 - 0x0BFF
      ta: {
        start: 0x0B80, end: 0x0BFF,
        vowels: {'\u0B85':'a','\u0B86':'aa','\u0B87':'i','\u0B88':'ee','\u0B89':'u','\u0B8A':'oo','\u0B8E':'e','\u0B8F':'ee','\u0B90':'ai','\u0B92':'o','\u0B93':'oo','\u0B94':'au','\u0B82':'m','\u0B83':'h'},
        consonants: {'\u0B95':'k','\u0B99':'ng','\u0B9A':'ch','\u0B9C':'j','\u0B9E':'ny','\u0B9F':'t','\u0BA3':'n','\u0BA4':'th','\u0BA8':'n','\u0BA9':'n','\u0BAA':'p','\u0BAE':'m','\u0BAF':'y','\u0BB0':'r','\u0BB1':'r','\u0BB2':'l','\u0BB3':'l','\u0BB4':'zh','\u0BB5':'v','\u0BB7':'sh','\u0BB8':'s','\u0BB9':'h'},
        matras: {'\u0BBE':'aa','\u0BBF':'i','\u0BC0':'ee','\u0BC1':'u','\u0BC2':'oo','\u0BC6':'e','\u0BC7':'ee','\u0BC8':'ai','\u0BCA':'o','\u0BCB':'oo','\u0BCC':'au'},
        halant: '\u0BCD'
      }
    };

    let res = '';
    for (let i = 0; i < text.length; i++) {
      const c = text[i];
      const code = c.charCodeAt(0);
      let matched = false;

      // Handle common Indic punctuation
      if (c === '\u0964' || c === '\u0965') {
        res += '. ';
        continue;
      }
      if (c === '\u200C' || c === '\u200D' || c === '\uFEFF' || c === '\u200B') {
        continue;
      }

      for (const k in CHAR_MAPS) {
        const map = CHAR_MAPS[k];
        if (code >= map.start && code <= map.end) {
          if (map.consonants && map.consonants[c]) {
            const base = map.consonants[c];
            const next = text[i+1];
            if (next && map.matras && map.matras[next]) {
              res += base + map.matras[next];
              i++;
            } else if (next === map.halant) {
              res += base;
              i++;
            } else {
              res += base + 'a';
            }
            matched = true;
            break;
          } else if (map.vowels && map.vowels[c]) {
            res += map.vowels[c];
            matched = true;
            break;
          } else if (map.matras && map.matras[c]) {
            res += map.matras[c];
            matched = true;
            break;
          }
        }
      }
      if (!matched) res += c;
    }
    return res;
  }

  speakText(text, speechCode = 'en-IN', onEnd, phoneticFallbackText = null) {
    if (!this.synth) {
      if (onEnd) onEnd();
      return;
    }

    if (this.speechTimeout) {
      clearTimeout(this.speechTimeout);
      this.speechTimeout = null;
    }

    try {
      this.synth.cancel();
      if (this.synth.paused) {
        this.synth.resume();
      }
    } catch (e) {}

    // 120ms delay is essential in Chromium/Brave to reset the internal audio queue after cancel()
    this.speechTimeout = setTimeout(() => {
      this.doSpeak(text, speechCode, onEnd, phoneticFallbackText, false);
    }, 120);
  }

  doSpeak(text, speechCode = 'en-IN', onEnd, phoneticFallbackText = null, isFallbackRetry = false) {
    if (!this.synth) {
      if (onEnd) onEnd();
      return;
    }

    try {
      const langPrefix = (speechCode || 'en-IN').split('-')[0].toLowerCase();
      const voices = this.getAvailableVoices();

      // Preferred English Voice (prefer local SAPI voices like Microsoft David/Zira, or Ravi/Heera on Windows)
      const englishVoice = 
        voices.find(v => (v.lang.toLowerCase() === 'en-in' || v.name.toLowerCase().includes('ravi') || v.name.toLowerCase().includes('heera'))) ||
        voices.find(v => v.lang.toLowerCase().startsWith('en') && (v.name.toLowerCase().includes('david') || v.name.toLowerCase().includes('zira') || v.localService)) ||
        voices.find(v => v.lang.toLowerCase().startsWith('en')) ||
        voices[0] || null;

      // Check if system has a dedicated native voice for this regional language
      let nativeVoice = null;
      if (!isFallbackRetry && langPrefix !== 'en') {
        nativeVoice = voices.find(v => 
          v.lang.toLowerCase().startsWith(langPrefix) && 
          !v.lang.toLowerCase().startsWith('en')
        );
      }

      let textToSpeak = '';
      let targetLang = 'en-US';
      let selectedVoice = null;

      if (nativeVoice) {
        // Native regional voice is installed (e.g. Android Chrome or Windows with native regional pack)
        selectedVoice = nativeVoice;
        targetLang = nativeVoice.lang;
        textToSpeak = text || '';
      } else {
        // Speak using natural phonetic syllables so English synthesizers speak it clearly and audibly!
        let rawPhonetic = phoneticFallbackText;
        if (!rawPhonetic || rawPhonetic === text) {
          rawPhonetic = this.transliterateIndicToPhonetic(text);
        }

        let cleaned = (rawPhonetic || '')
          .replace(/[\u0964\u0965]/g, '.')
          .replace(/[\u200B-\u200D\uFEFF]/g, '')
          .replace(/[*_#`~[\]]/g, '')
          .replace(/₹/g, 'Rupees ')
          .replace(/APMC/g, 'A P M C')
          .replace(/ITC/g, 'I T C');

        // Ensure any remaining Indic glyphs are transliterated
        cleaned = this.transliterateIndicToPhonetic(cleaned);
        // Strip any residual non-ASCII characters so Windows SAPI never fails
        textToSpeak = cleaned.replace(/[^\x00-\x7F\s.,!?'"0-9-]/g, ' ').replace(/\s+/g, ' ').trim();

        selectedVoice = englishVoice;
        targetLang = englishVoice ? englishVoice.lang : 'en-US';
      }

      if (!textToSpeak.trim()) {
        if (onEnd) onEnd();
        return;
      }

      const utterance = new SpeechSynthesisUtterance(textToSpeak);
      utterance.rate = 0.90; // Natural pace for regional pronunciation
      utterance.pitch = 1.0;
      utterance.lang = targetLang;

      if (selectedVoice) {
        utterance.voice = selectedVoice;
      }

      // Retain utterance reference in instance to prevent Chrome V8 garbage collection bug
      this.currentUtterance = utterance;

      utterance.onend = () => {
        this.currentUtterance = null;
        if (onEnd) onEnd();
      };

      utterance.onerror = (e) => {
        console.warn('SpeechSynthesis error:', e);
        this.currentUtterance = null;
        // Automatic fallback: if native voice failed (e.g. Google network voice blocked by shields), retry with local voice!
        if (!isFallbackRetry && nativeVoice && langPrefix !== 'en') {
          console.log('Falling back to local phonetic speech engine');
          this.doSpeak(phoneticFallbackText || text, 'en-US', onEnd, phoneticFallbackText, true);
          return;
        }
        if (onEnd) onEnd();
      };

      this.synth.speak(utterance);
    } catch (err) {
      console.warn('doSpeak error:', err);
      this.currentUtterance = null;
      if (onEnd) onEnd();
    }
  }

  stopSpeaking() {
    if (this.speechTimeout) {
      clearTimeout(this.speechTimeout);
      this.speechTimeout = null;
    }
    this.currentUtterance = null;
    if (this.synth) {
      try {
        this.synth.cancel();
      } catch (e) {}
    }
  }

  // Normalize and clean speech-to-text transcriptions for common Indian phonetics & accents
  normalizeQuery(query) {
    let q = (query || '').toLowerCase().trim();

    // Common Speech-to-Text errors in Indian English & regional transliteration:
    // e.g. "meet monday" -> "wheat mandi", "weet" -> "wheat", "monday rate" -> "mandi rate"
    q = q.replace(/\bmeet\b/g, 'wheat')
         .replace(/\bweet\b/g, 'wheat')
         .replace(/\bwait\b/g, 'wheat')
         .replace(/\bmonday\b/g, 'mandi')
         .replace(/\bmunde\b/g, 'mandi')
         .replace(/\bmande\b/g, 'mandi')
         .replace(/\bunion\b/g, 'onion')
         .replace(/\bonion\b/g, 'onion')
         .replace(/\bchawal\b/g, 'paddy')
         .replace(/\brise\b/g, 'rice')
         .replace(/\btometo\b/g, 'tomato')
         .replace(/\btamato\b/g, 'tomato');

    return q;
  }

  wrapQueryResult(result, language) {
    if (!result) return result;
    if (result.audioPrompt && !result.phoneticAudioPrompt) {
      if (language === 'en') {
        result.phoneticAudioPrompt = result.audioPrompt;
      } else {
        result.phoneticAudioPrompt = this.transliterateIndicToPhonetic(result.audioPrompt);
      }
    }
    return result;
  }

  // Multilingual Intent Resolution & Contextual AI Advice
  processQuery(rawQuery, language = 'en', context = {}) {
    const res = this.resolveQuery(rawQuery, language, context);
    return this.wrapQueryResult(res, language);
  }

  resolveQuery(rawQuery, language = 'en', context = {}) {
    const q = this.normalizeQuery(rawQuery);

    // 1. WHEAT / ಗೋಧಿ / गेहूं (including phonetic "meet monday", "wheat rate", etc.)
    if (
      q.includes('wheat') || 
      q.includes('ಗೋಧಿ') || 
      q.includes('ಗೆಹೂಂ') || 
      q.includes('गेहूं') || 
      q.includes('गहू') || 
      q.includes('sharbati') || 
      q.includes('lokwan') || 
      q.includes('kanak') ||
      (q.includes('meet') && q.includes('rate'))
    ) {
      if (language === 'kn') {
        return {
          text: `🌾 **ಗೋಧಿ ಮಾರುಕಟ್ಟೆ ತಾಜಾ ದರ & ಲೈವ್ ಬಿಡ್ಡಿಂಗ್ (Wheat Mandi Rates):**\n\n• **ಪ್ರಸ್ತುತ APMC ಸರಾಸರಿ ಮಂಡಿ ದರ:** ₹2,450 / ಕ್ವಿಂಟಾಲ್\n• **ಕನಿಷ್ಠ - ಗರಿಷ್ಠ ದರ ಶ್ರೇಣಿ:** ₹2,320 – ₹2,580 / ಕ್ವಿಂಟಾಲ್\n• **ಅಗ್ರಿಮಿತ್ರ ಲೈವ್ ಬಿಡ್ಡಿಂಗ್ (ITC e-Choupal):** **₹2,620** / ಕ್ವಿಂಟಾಲ್ (+₹170 ಹೆಚ್ಚುವರಿ ಲಾಭ!)\n• **Adani Agri Logistics ಬಿಡ್:** ₹2,590 / ಕ್ವಿಂಟಾಲ್\n\n💡 **AI ಶಿಫಾರಸು:** ಹಬ್ಬದ ಬೇಡಿಕೆ ಇರುವುದರಿಂದ ಲೈವ್ ಬಿಡ್ಡಿಂಗ್‌ನಲ್ಲಿ ₹2,600 ಕ್ಕಿಂತ ಹೆಚ್ಚಿನ ಬೆಲೆಗೆ ನೇರವಾಗಿ ಮಾರಾಟ ಮಾಡುವುದು ಅತ್ಯಂತ ಲಾಭದಾಯಕವಾಗಿದೆ. ಶೂನ್ಯ ಮಧ್ಯವರ್ತಿ ಕಮಿಷನ್!`,
          audioPrompt: "ಗೋಧಿಯ ಪ್ರಸ್ತುತ ಸರಾಸರಿ ಮಂಡಿ ದರ 2450 ರೂಪಾಯಿ. ಲೈವ್ ಬಿಡ್ಡಿಂಗ್‌ನಲ್ಲಿ ಐಟಿಸಿ ಕಂಪನಿ 2620 ರೂಪಾಯಿ ಗರಿಷ್ಠ ದರ ನೀಡುತ್ತಿದೆ."
        };
      }
      if (language === 'hi') {
        return {
          text: `🌾 **गेहूं का आज का मंडी भाव एवं लाइव बोली (Wheat Today Rate):**\n\n• **आज का औसत मंडी भाव:** ₹2,450 / क्विंटल\n• **न्यूनतम - अधिकतम भाव:** ₹2,320 – ₹2,580 / क्विंटल\n• **एग्रीमित्र लाइव बोली (ITC Choupal):** **₹2,620** / क्विंटल (मंडी से ₹170 अधिक!)\n• **अडानी एग्री लॉजिस्टिक्स बोली:** ₹2,590 / क्विंटल\n\n💡 **एआई सलाह:** आगामी त्योहारों के कारण मांग तेज है। ₹2,600 से ऊपर की लाइव बोली तुरंत स्वीकार करें। 0% दलाली कमीशन!`,
          audioPrompt: "गेहूं का आज का औसत मंडी भाव 2450 रुपये प्रति क्विंटल है। लाइव बोली में आईटीसी द्वारा 2620 रुपये की उच्चतम बोली मिल रही है।"
        };
      }
      return {
        text: `🌾 **Wheat (Sharbati / Lokwan) Today's Mandi & Live Bidding Rates:**\n\n• **Standard APMC Mandi Modal Rate:** ₹2,450 / Quintal\n• **Min - Max Mandi Range:** ₹2,320 – ₹2,580 / Quintal\n• **AgriMitra Live Top Bid (ITC Choupal):** **₹2,620** / Quintal (+₹170 premium above mandi!)\n• **Adani Agri Logistics Bid:** ₹2,590 / Quintal\n\n💡 **AI Recommendation:** Strong corporate export demand detected. Finalizing live bids above ₹2,600 yields an extra ₹25,500 on a 150 Qtl lot with **0% middleman commission**!`,
        audioPrompt: "Today's Wheat mandi rate is 2,450 Rupees per quintal. ITC Choupal is offering the top live bid of 2,620 Rupees on AgriMitra."
      };
    }

    // 2. ONION / ಈರುಳ್ಳಿ / प्याज
    if (
      q.includes('onion') || 
      q.includes('ಈರುಳ್ಳಿ') || 
      q.includes('ಉಳ್ಳಾಗಡ್ಡಿ') || 
      q.includes('प्याज') || 
      q.includes('कांदा') || 
      q.includes('lasalgaon') || 
      q.includes('nashik')
    ) {
      if (language === 'kn') {
        return {
          text: `🧅 **ನಾಸಿಕ್ ಕೆಂಪು ಈರುಳ್ಳಿ ಮಾರುಕಟ್ಟೆ ದರ (Onion Mandi Rates):**\n\n• **ಲಾಸಲ್‌ಗಾಂವ್ & ಬೆಂಗಳೂರು ಮಂಡಿ ದರ:** ₹2,650 / ಕ್ವಿಂಟಾಲ್\n• **ದರ ಶ್ರೇಣಿ:** ₹2,350 – ₹2,880 / ಕ್ವಿಂಟಾಲ್\n• **ಅಗ್ರಿಮಿತ್ರ ಲೈವ್ ಬಿಡ್ (ರಿಲಯನ್ಸ್ ಫ್ರೆಶ್):** **₹2,710** / ಕ್ವಿಂಟಾಲ್ (ಫಾರ್ಮ್-ಗೇಟ್ ಪಿಕಪ್)\n\n💡 **AI ಶಿಫಾರಸು:** ಶೇಖರಣಾ ತೂಕ ನಷ್ಟ ತಪ್ಪಿಸಲು ₹2,700 ಕ್ಕಿಂತ ಹೆಚ್ಚಿನ ಬಿಡ್ ಸ್ವೀಕರಿಸುವುದು ಸೂಕ್ತವಾಗಿದೆ.`,
          audioPrompt: "ಈರುಳ್ಳಿಯ ಸರಾಸರಿ ಮಾರುಕಟ್ಟೆ ದರ 2650 ರೂಪಾಯಿ. ರಿಲಯನ್ಸ್ ಫ್ರೆಶ್ ಕಂಪನಿ 2710 ರೂಪಾಯಿ ಗರಿಷ್ಠ ಲೈವ್ ಬಿಡ್ ನೀಡಿದೆ."
        };
      }
      if (language === 'hi') {
        return {
          text: `🧅 **नासिक लाल प्याज आज का मंडी भाव (Onion Rate):**\n\n• **लासलगांव औसत मंडी भाव:** ₹2,650 / क्विंटल\n• **न्यूनतम - अधिकतम:** ₹2,350 – ₹2,880 / क्विंटल\n• **लाइव बोली (रिलायंस फ्रेश):** **₹2,710** / क्विंटल\n\n💡 **एआई सलाह:** स्टॉक खराब होने से पहले ₹2,700 की बोली स्वीकार करें।`,
          audioPrompt: "प्याज का आज का औसत भाव 2650 रुपये प्रति क्विंटल है। रिलायंस फ्रेश ने 2710 रुपये की सबसे ऊंची बोली लगाई है।"
        };
      }
      return {
        text: `🧅 **Nashik Red Onion Today's Mandi & Live Bidding Rates:**\n\n• **APMC Lasalgaon Modal Rate:** ₹2,650 / Quintal\n• **Min - Max Range:** ₹2,350 – ₹2,880 / Quintal\n• **Top Live Bidding (Reliance Retail Fresh):** **₹2,710** / Quintal (includes direct farm gate collection)\n\n💡 **AI Recommendation:** Perishability index is rising. Locking in corporate bids above ₹2,700 guarantees instant payment with zero deduction.`,
        audioPrompt: "Today's Onion average price is 2,650 Rupees per quintal. Reliance Fresh leads with a bid of 2,710 Rupees."
      };
    }

    // 3. PADDY / RICE / ಭತ್ತ / धान
    if (
      q.includes('paddy') || 
      q.includes('rice') || 
      q.includes('ಭತ್ತ') || 
      q.includes('ಅಕ್ಕಿ') || 
      q.includes('धान') || 
      q.includes('चावल') || 
      q.includes('basmati') || 
      q.includes('sona masoori')
    ) {
      if (language === 'kn') {
        return {
          text: `🌾 **ಸೋನಾ ಮಸೂರಿ & ಬಾಸುಮತಿ ಭತ್ತದ ದರ (Paddy Rates):**\n\n• **ಸೋನಾ ಮಸೂರಿ (ಧಾರವಾಡ/ರಾಯಚೂರು):** ₹2,400 – ₹2,680 / ಕ್ವಿಂಟಾಲ್\n• **ಬಾಸುಮತಿ 1121 (ಕರ್ನಾಲ್ ಮಂಡಿ):** ₹4,150 – ₹4,280 / ಕ್ವಿಂಟಾಲ್\n• **ಕಾರ್ಗಿಲ್ ಇಂಡಿಯಾ ಲೈವ್ ಬಿಡ್:** **₹2,680** / ಕ್ವಿಂಟಾಲ್ (ಸೋನಾ ಮಸೂರಿ)\n• **KRBL (ಇಂಡಿಯಾ ಗೇಟ್) ಲೈವ್ ಬಿಡ್:** **₹4,280** / ಕ್ವಿಂಟಾಲ್ (ಬಾಸುಮತಿ)\n\n💡 **AI ಶಿಫಾರಸು:** ಅಕ್ಕಿ ಗಿರಣಿಗಳಿಂದ ಉತ್ತಮ ಬೇಡಿಕೆ ಇದೆ. ಲೈವ್ ಆರ್ಡರ್ ಬುಕ್‌ನಲ್ಲಿ ತಕ್ಷಣ ಮಾರಾಟ ಮಾಡಬಹುದು.`,
          audioPrompt: "ಸೋನಾ ಮಸೂರಿ ಭತ್ತಕ್ಕೆ 2680 ರೂಪಾಯಿ ಮತ್ತು ಬಾಸುಮತಿ ಭತ್ತಕ್ಕೆ 4280 ರೂಪಾಯಿ ಗರಿಷ್ಠ ಬಿಡ್ ದರ ಸಿಗುತ್ತಿದೆ."
        };
      }
      return {
        text: `🌾 **Paddy (Sona Masoori & Basmati 1121) Today's Rates:**\n\n• **Sona Masoori (Karnataka Mandis):** ₹2,400 – ₹2,650 / Quintal\n• **Basmati 1121 (Karnal / Punjab):** ₹4,150 – ₹4,450 / Quintal\n• **Top Live Bid (Cargill India):** **₹2,680** / Quintal (Sona Masoori Grade-A)\n• **Top Live Bid (KRBL India Gate):** **₹4,280** / Quintal (Basmati 1121)\n\n💡 **AI Recommendation:** Millers are actively sourcing Grade-A lots. Direct trade bypasses mandi agent cess of 2.5%.`,
        audioPrompt: "Today's Paddy rate is 2,680 Rupees for Sona Masoori and 4,280 Rupees for Basmati 1121."
      };
    }

    // 4. TOMATO / ಟೊಮೆಟೊ / टमाटर
    if (q.includes('tomato') || q.includes('ಟೊಮೆಟೊ') || q.includes('टमाटर') || q.includes('tamatar')) {
      return {
        text: `🍅 **Table Hybrid Tomato Today's Rates:**\n\n• **Kolar & Nashik APMC Modal Rate:** ₹1,820 / Quintal (₹18.20/kg)\n• **Min - Max Range:** ₹1,400 – ₹2,100 / Quintal\n• **BigBasket Institutional Live Bid:** **₹1,950** / Quintal\n\n💡 **AI Recommendation:** Fresh arrivals from southern belts are steady. Sell Grade-A lots within 48 hours for top realization.`,
        audioPrompt: "Tomato average mandi price is 1,820 Rupees per quintal. BigBasket is bidding 1,950 Rupees."
      };
    }

    // 5. COTTON / ಹತ್ತಿ / कपास
    if (q.includes('cotton') || q.includes('ಹತ್ತಿ') || q.includes('कपास') || q.includes('kapas')) {
      return {
        text: `☁️ **Raw Cotton (Shankar-6) Today's Mandi & Bidding:**\n\n• **Rajkot & Warangal APMC Rate:** ₹7,250 / Quintal\n• **Min - Max Range:** ₹6,950 – ₹7,550 / Quintal\n• **Vardhman Textiles Live Bid:** **₹7,380** / Quintal (+3.1% gain)\n\n💡 **AI Recommendation:** Export ginning demand is robust. Accept bids above ₹7,350 for maximum profitability.`,
        audioPrompt: "Cotton Shankar-6 modal price is 7,250 Rupees per quintal. Top live bid is 7,380 Rupees."
      };
    }

    // 6. GENERAL MANDI / RATE / TODAY / PRICE QUERY (e.g. "today mandi rate", "mandi rate", "today price", "rate today")
    if (
      q.includes('mandi') || 
      q.includes('rate') || 
      q.includes('price') || 
      q.includes('bhav') || 
      q.includes('ದರ') || 
      q.includes('ಬೆಲೆ') || 
      q.includes('भाव') || 
      q.includes('today') ||
      q.includes('market')
    ) {
      if (language === 'kn') {
        return {
          text: `📊 **ಇಂದಿನ ಎಲ್ಲಾ ಪ್ರಮುಖ ಬೆಳೆಗಳ ಮಂಡಿ ದರ & ಲೈವ್ ಬಿಡ್ಡಿಂಗ್ (Today's Live Mandi Board):**\n\n| ಬೆಳೆ (Crop) | APMC ಮಂಡಿ ದರ | ಲೈವ್ ಬಿಡ್ (AgriMitra) | ಗರಿಷ್ಠ ಖರೀದಿದಾರ |\n| :--- | :--- | :--- | :--- |\n| 🌾 **ಶರಬತಿ ಗೋಧಿ (Wheat)** | ₹2,450 / Qtl | **₹2,620** / Qtl | ITC e-Choupal |\n| 🌾 **ಬಾಸುಮತಿ ಭತ್ತ (Paddy)** | ₹4,150 / Qtl | **₹4,280** / Qtl | KRBL India Gate |\n| 🧅 **ನಾಸಿಕ್ ಈರುಳ್ಳಿ (Onion)** | ₹2,650 / Qtl | **₹2,710** / Qtl | Reliance Fresh |\n| 🍅 **ಟೊಮೆಟೊ (Tomato)** | ₹1,820 / Qtl | **₹1,950** / Qtl | BigBasket |\n| ☁️ **ಹತ್ತಿ (Cotton)** | ₹7,250 / Qtl | **₹7,380** / Qtl | Vardhman Mills |\n| 🫘 **ಸೋಯಾಬೀನ್ (Soybean)** | ₹4,620 / Qtl | **₹4,740** / Qtl | Adani Wilmar |\n\n💡 **AI ಸಲಹೆ:** ಯಾವುದೇ ಮಧ್ಯವರ್ತಿ ಶುಲ್ಕವಿಲ್ಲದೆ (0% Commission) ಕಂಪನಿಗಳಿಗೆ ನೇರವಾಗಿ ಮಾರಾಟ ಮಾಡಲು ಈಗಲೇ ಹೊಸ ಬೆಳೆ ನಮೂದಿಸಿ!`,
          audioPrompt: "ಇಂದಿನ ಪ್ರಮುಖ ಮಂಡಿ ದರಗಳು: ಗೋಧಿ 2450 ರೂಪಾಯಿ, ಭತ್ತ 4150 ರೂಪಾಯಿ, ಈರುಳ್ಳಿ 2650 ರೂಪಾಯಿ, ಹತ್ತಿ 7250 ರೂಪಾಯಿ."
        };
      }
      if (language === 'hi') {
        return {
          text: `📊 **आज के सभी प्रमुख फसलों के मंडी भाव एवं लाइव बोली (Today's Mandi Board):**\n\n| फसल (Crop) | औसत मंडी भाव | लाइव बोली (AgriMitra) | प्रमुख खरीदार |\n| :--- | :--- | :--- | :--- |\n| 🌾 **शरबती गेहूं (Wheat)** | ₹2,450 / Qtl | **₹2,620** / Qtl | ITC Choupal |\n| 🌾 **बासमती धान (Paddy)** | ₹4,150 / Qtl | **₹4,280** / Qtl | KRBL Rice |\n| 🧅 **नासिक प्याज (Onion)** | ₹2,650 / Qtl | **₹2,710** / Qtl | Reliance Fresh |\n| 🍅 **टमाटर (Tomato)** | ₹1,820 / Qtl | **₹1,950** / Qtl | BigBasket |\n| ☁️ **कपास (Cotton)** | ₹7,250 / Qtl | **₹7,380** / Qtl | Vardhman |\n| 🫘 **सोयाबीन (Soybean)** | ₹4,620 / Qtl | **₹4,740** / Qtl | Adani Wilmar |\n\n💡 **एआई सलाह:** मंडी से 5% से 10% अधिक मूल्य पाने के लिए आज ही अपनी फसल लिस्ट करें!`,
          audioPrompt: "आज के प्रमुख मंडी भाव: गेहूं 2450 रुपये, धान 4150 रुपये, प्याज 2650 रुपये, कपास 7250 रुपये प्रति क्विंटल हैं।"
        };
      }
      return {
        text: `📊 **Today's Live APMC Mandi Benchmark Prices Across India:**\n\n| Agricultural Commodity | Standard APMC Mandi | AgriMitra Live Bid | Top Corporate Buyer |\n| :--- | :--- | :--- | :--- |\n| 🌾 **Sharbati Wheat** | ₹2,450 / Qtl | **₹2,620** / Qtl | ITC Choupal Sagar |\n| 🌾 **Basmati Paddy 1121** | ₹4,150 / Qtl | **₹4,280** / Qtl | KRBL Ltd (India Gate) |\n| 🧅 **Nashik Red Onion** | ₹2,650 / Qtl | **₹2,710** / Qtl | Reliance Retail Fresh |\n| 🍅 **Table Tomato** | ₹1,820 / Qtl | **₹1,950** / Qtl | BigBasket Procurements |\n| ☁️ **Raw Cotton Shankar-6** | ₹7,250 / Qtl | **₹7,380** / Qtl | Vardhman Textiles |\n| 🫘 **Yellow Soybean** | ₹4,620 / Qtl | **₹4,740** / Qtl | Adani Wilmar Foods |\n\n💡 **AI Market Insight:** Every live corporate bid on AgriMitra AI is running **+4.8% to +8.5% above local APMC mandis** with **0% middleman commission** and guaranteed prepaid wallet settlement.`,
        audioPrompt: "Today's live mandi benchmarks: Wheat is 2,450 Rupees, Basmati Paddy is 4,150 Rupees, Onion is 2,650 Rupees, and Cotton is 7,250 Rupees."
      };
    }

    // 7. HOW BIDDING WORKS / HOW TO SELL / COMMISSION
    if (
      q.includes('bid') || 
      q.includes('auction') || 
      q.includes('sell') || 
      q.includes('list') || 
      q.includes('ಹರಾಜು') || 
      q.includes('ಮಾರಾಟ') || 
      q.includes('बोली') || 
      q.includes('बेचना')
    ) {
      if (language === 'kn') {
        return {
          text: `📈 **ಅಗ್ರಿಮಿತ್ರ ಲೈವ್ ಬಿಡ್ಡಿಂಗ್‌ನಲ್ಲಿ ಬೆಳೆ ಮಾರಾಟ ಮಾಡುವುದು ಹೇಗೆ?**\n\n1. **ಬೆಳೆ ವಿವರ ನಮೂದಿಸಿ (List Produce):** 'ಹೊಸ ಬೆಳೆ ನೋಂದಣಿ' ಕ್ಲಿಕ್ ಮಾಡಿ, ನಿಮ್ಮ ಬೆಳೆ, ತಳಿ, ಪ್ರಮಾಣ (ಕ್ವಿಂಟಾಲ್) ಮತ್ತು ಕನಿಷ್ಠ ನಿರೀಕ್ಷಿತ ದರವನ್ನು ಹಾಕಿ.\n2. **ಕಾರ್ಪೊರೇಟ್ ಬಿಡ್ಡಿಂಗ್ ಸ್ಪರ್ಧೆ:** ITC, ಅದಾನಿ, ರಿಲಯನ್ಸ್ ಮತ್ತು ಕಾರ್ಗಿಲ್ ಕಂಪನಿಗಳು ಷೇರು ಮಾರುಕಟ್ಟೆಯಂತೆ ಒಬ್ಬರಿಗಿಂತ ಒಬ್ಬರು ಹೆಚ್ಚಿನ ದರವನ್ನು ಬಿಡ್ ಮಾಡುತ್ತಾರೆ.\n3. **ಹೋಲಿಕೆ & ಒಪ್ಪಿಗೆ (Accept Bid):** ರೈತರು ತಮ್ಮ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ನಲ್ಲಿ ನೇರ ಬಿಡ್‌ಗಳನ್ನು ನೋಡಿ ಉತ್ತಮ ಬಿಡ್ ಅನ್ನು ಒಂದೇ ಕ್ಲಿಕ್‌ನಲ್ಲಿ ಸ್ವೀಕರಿಸಬಹುದು.\n4. **ಶೂನ್ಯ ಕಮಿಷನ್ & ಗ್ಯಾರಂಟಿ ಪಾವತಿ:** ಯಾವುದೇ ದಲಾಲಿ ಶುಲ್ಕವಿಲ್ಲ. ಖರೀದಿದಾರರ ಪ್ರಿಪೇಯ್ಡ್ ಖಾತೆಯಿಂದ ಪೂರ್ಣ ಹಣ ಜಮೆಯಾಗುತ್ತದೆ + ನಿಮಗೆ ಲಾಯಲ್ಟಿ ರಿವಾರ್ಡ್ ಪಾಯಿಂಟ್ಸ್ ಸಿಗುತ್ತವೆ!`,
          audioPrompt: "ಬೆಳೆಯನ್ನು ಲಿಸ್ಟ್ ಮಾಡಿ, ಕಂಪನಿಗಳು ಷೇರು ಮಾರುಕಟ್ಟೆಯಂತೆ ಹೆಚ್ಚಿನ ದರ ಬಿಡ್ ಮಾಡುತ್ತವೆ, ನೀವು ಇಷ್ಟವಾದ ಬಿಡ್ ಸ್ವೀಕರಿಸಿ ನೇರ ಹಣ ಪಡೆಯಬಹುದು."
        };
      }
      return {
        text: `📈 **How Stock Market-Style Bidding Works on AgriMitra AI:**\n\n1. **List Your Produce:** Click **'List New Crop Produce'**, enter crop name, quantity (in Quintals), quality grade (Grade A/B), and your minimum reserve price.\n2. **Real-time Order Book Competition:** Verified institutional buyers (ITC, Cargill, Adani, Reliance) place competing bids on the order book price ladder.\n3. **Farmer Control:** You review real-time buyer names, ratings, and rates. When satisfied, click **'Accept & Finalize Deal'**.\n4. **Instant Settlement:** Deal is locked, funds are secured from buyer's prepaid wallet, and you earn reward credits redeemable for tractor and fertilizer discounts!`,
        audioPrompt: "Farmers list crops with a minimum price, institutional buyers compete with higher bids, and you accept the best offer."
      };
    }

    // 8. BUYER PREPAID WALLET & PAYMENT SECURITY
    if (
      q.includes('wallet') || 
      q.includes('pay') || 
      q.includes('money') || 
      q.includes('advance') || 
      q.includes('ವಾಲೆಟ್') || 
      q.includes('ಹಣ') || 
      q.includes('वॉलेट')
    ) {
      if (language === 'kn') {
        return {
          text: `💳 **ಖರೀದಿದಾರರ ಪ್ರಿಪೇಯ್ಡ್ ವಾಲೆಟ್ & ರೈತರ ಹಣಕಾಸು ಸುರಕ್ಷತೆ:**\n\n• **ಖರೀದಿದಾರರ ಠೇವಣಿ:** ಖರೀದಿದಾರರು ಬಿಡ್ ಸಲ್ಲಿಸುವ ಮುನ್ನವೇ UPI ಅಥವಾ ನೆಟ್‌ಬ್ಯಾಂಕಿಂಗ್ ಮೂಲಕ ತಮ್ಮ ಪ್ರಿಪೇಯ್ಡ್ ವಾಲೆಟ್‌ನಲ್ಲಿ ಮುಂಗಡ ಹಣ ಜಮೆ ಮಾಡಿರಬೇಕು.\n• **ರೈತರಿಗೆ 100% ಉಚಿತ:** ರೈತರಿಗೆ ಯಾವುದೇ ನೋಂದಣಿ ಶುಲ್ಕ ಅಥವಾ ಕಮಿಷನ್ ಇಲ್ಲ.\n• **ತ್ವರಿತ ಪಾವತಿ:** ರೈತರು ಬಿಡ್ ಒಪ್ಪಿಕೊಂಡ ಕ್ಷಣದಲ್ಲೇ ವಾಲೆಟ್‌ನಿಂದ ಹಣ ವರ್ಗಾವಣೆಯಾಗುತ್ತದೆ, ಆದ್ದರಿಂದ ಹಣ ಸಿಗದಿರುವ ಯಾವುದೇ ಅಪಾಯವಿಲ್ಲ!`,
          audioPrompt: "ಖರೀದಿದಾರರು ಪ್ರಿಪೇಯ್ಡ್ ವಾಲೆಟ್ ಮೂಲಕ ಮುಂಗಡ ಹಣ ಇಟ್ಟಿರುತ್ತಾರೆ. ರೈತರಿಗೆ ವ್ಯವಹಾರ ನೂರಕ್ಕೆ ನೂರು ಸುರಕ್ಷಿತವಾಗಿದೆ."
        };
      }
      return {
        text: `💳 **Prepaid Buyer Wallet & Escrow Payment Protection:**\n\n• **Pre-funded Liquidity:** Institutional buyers must maintain sufficient prepaid wallet balance before placing valid bids on your produce.\n• **Zero Risk for Farmers:** You are never exposed to bad debts or delayed payments. As soon as you click 'Accept Bid', the purchase amount is locked and settled.\n• **100% Free Farmer Access:** Farmers never pay any transaction or subscription fees on AgriMitra AI.`,
        audioPrompt: "Buyers maintain verified prepaid wallet funds ensuring instant, guaranteed payment upon bid acceptance."
      };
    }

    // 9. REWARD POINTS & EQUIPMENT STORE
    if (
      q.includes('reward') || 
      q.includes('point') || 
      q.includes('tractor') || 
      q.includes('discount') || 
      q.includes('fertilizer') || 
      q.includes('drip') || 
      q.includes('pump') || 
      q.includes('drone') || 
      q.includes('ರಿವಾರ್ಡ್') || 
      q.includes('ಪಾಯಿಂಟ್') || 
      q.includes('ಟ್ರ್ಯಾಕ್ಟರ್')
    ) {
      if (language === 'kn') {
        return {
          text: `🎁 **ರೈತ ಲಾಯಲ್ಟಿ ರಿವಾರ್ಡ್ ಪಾಯಿಂಟ್ಸ್ & ಕೃಷಿ ಉಪಕರಣ ರಿಯಾಯಿತಿ:**\n\n• **ಪಾಯಿಂಟ್ ಗಳಿಸುವುದು ಹೇಗೆ?**\n  - ಪ್ರೊಫೈಲ್ ಪೂರ್ಣಗೊಳಿಸಿದರೆ: **100 ಪಾಯಿಂಟ್ಸ್**\n  - ಹೊಸ ಬೆಳೆ ನಮೂದಿಸಿದರೆ: **50 ಪಾಯಿಂಟ್ಸ್**\n  - ವ್ಯಾಪಾರ ಯಶಸ್ವಿಯಾದರೆ: ಪ್ರತಿ ₹1,000 ಕ್ಕೆ **1 ಪಾಯಿಂಟ್**\n\n• **ಪಾಯಿಂಟ್ ರಿಡೀಮ್ ಮಾಡಬಹುದಾದ ಉಪಕರಣಗಳು:**\n  - 🚜 **ಮಹೀಂದ್ರಾ OJA 4WD ಸ್ಮಾರ್ಟ್ ಟ್ರ್ಯಾಕ್ಟರ್:** ₹15,000 ವರೆಗೆ ಹೆಚ್ಚುವರಿ ರಿಯಾಯಿತಿ\n  - 💧 **ಜೈನ್ ಡ್ರಿಪ್ ಇರಿಗೇಷನ್ ಕಿಟ್ (1 ಎಕರೆ):** ₹8,000 ರಿಯಾಯಿತಿ\n  - 🧪 **ಇಫ್ಕೋ ನ್ಯಾನೋ ಯೂರಿಯಾ & ಡಿಎಪಿ ಕಾಂಬೊ:** ₹3,000 ರಿಯಾಯಿತಿ\n  - ☀️ **ಕಿರ್ಲೋಸ್ಕರ್ 5HP ಸೌರ ಪಂಪ್ & ಅಗ್ರಿಬೋಟ್ ಡ್ರೋನ್:** ವಿಶೇಷ ಆಫರ್!`,
          audioPrompt: "ನೀವು ಗಳಿಸಿದ ರಿವಾರ್ಡ್ ಪಾಯಿಂಟ್‌ಗಳನ್ನು ಮಹೀಂದ್ರಾ ಟ್ರ್ಯಾಕ್ಟರ್, ಡ್ರಿಪ್ ಕಿಟ್ ಮತ್ತು ರಸಗೊಬ್ಬರಗಳ ರಿಯಾಯಿತಿಗೆ ಬಳಸಬಹುದು."
        };
      }
      return {
        text: `🎁 **Farmer Reward Credits & Equipment Store Discounts:**\n\n• **How Farmers Earn Points:**\n  - Profile Registration: **+100 Points**\n  - Listing New Crop Lots: **+50 Points**\n  - Successful Trade Completion: **+1 Point per ₹1,000 transacted**\n\n• **Redemption Opportunities in the Agri Store:**\n  - 🚜 **Mahindra OJA Smart 4WD Tractor:** Up to ₹15,000 instant point discount!\n  - 💧 **Jain Precision Drip Kit (1 Acre):** Up to ₹8,000 savings\n  - 🧪 **IFFCO Nano Urea & DAP Packs:** Up to ₹3,000 instant deduction\n  - ☀️ **Kirloskar Solar Pump & AgriBot Kisan Spray Drone:** Exclusive company subsidies!`,
        audioPrompt: "Earn loyalty points on every crop trade and redeem them for massive discounts on tractors, drip irrigation, and fertilizers."
      };
    }

    // 9.5 SMART LOGISTICS & TRANSPORT BOOKING
    if (
      q.includes('truck') || 
      q.includes('transport') || 
      q.includes('vehicle') || 
      q.includes('logistics') || 
      q.includes('freight') || 
      q.includes('lorry') || 
      q.includes('tempo') || 
      q.includes('ಸಾರಿಗೆ') || 
      q.includes('ವಾಹನ') || 
      q.includes('ಲಾರಿ') || 
      q.includes('ಟ್ರಕ್') || 
      q.includes('ट्रांसपोर्ट') || 
      q.includes('ट्रक') || 
      q.includes('गाड़ी')
    ) {
      if (language === 'kn') {
        return {
          text: `🚚 **ಸ್ಮಾರ್ಟ್ ಕೃಷಿ ಸಾರಿಗೆ & ವಾಹನ ಬುಕಿಂಗ್ (Smart Logistics):**\n\n• **ವಾಹನ ಪ್ರಕಾರಗಳು:** ಮಹೀಂದ್ರಾ ಬೊಲೆರೊ ಪಿಕಪ್ (₹18/ಕಿ.ಮೀ), ಟಾಟಾ 407 (₹28/ಕಿ.ಮೀ), ಅಶೋಕ್ ಲೇಲ್ಯಾಂಡ್ ಹೆವಿ ಟ್ರಕ್ (₹45/ಕಿ.ಮೀ), ಮತ್ತು ಶೀತಲೀಕೃತ ರೀಫರ್ ವಾಹನಗಳು.\n• **ಸೌಲಭ್ಯಗಳು:** ಫಾರ್ಮ್-ಗೇಟ್‌ನಿಂದ ನೇರ ಪಿಕಪ್, ಲೈವ್ GPS ಟ್ರ್ಯಾಕಿಂಗ್, ಮತ್ತು ₹5 ಲಕ್ಷದವರೆಗೆ ಉಚಿತ ಸರಕು ವಿಮೆ.\n• **ಬುಕಿಂಗ್ ವಿಧಾನ:** ಮೇಲಿನ 'Smart Logistics' ಮೆನುಗೆ ಹೋಗಿ, ನಿಮ್ಮ ಗ್ರಾಮ ಹಾಗೂ ಮಂಡಿ ನಮೂದಿಸಿ, ದೂರ & ದರ ಲೆಕ್ಕ ಹಾಕಿ ತಕ್ಷಣ ಬುಕ್ ಮಾಡಿ!`,
          audioPrompt: "ಅಗ್ರಿಮಿತ್ರ ಸ್ಮಾರ್ಟ್ ಸಾರಿಗೆಯಲ್ಲಿ ನೀವು ಮಹೀಂದ್ರಾ ಪಿಕಪ್ ಅಥವಾ ಟಾಟಾ 407 ಟ್ರಕ್ ಅನ್ನು ನೇರವಾಗಿ ಬುಕ್ ಮಾಡಬಹುದು ಮತ್ತು ಲೈವ್ ಜಿಪಿಎಸ್ ಟ್ರ್ಯಾಕ್ ಮಾಡಬಹುದು."
        };
      }
      if (language === 'hi') {
        return {
          text: `🚚 **स्मार्ट कृषि ट्रांसपोर्ट व वाहन बुकिंग (Smart Logistics):**\n\n• **उपलब्ध वाहन:** महिंद्रा बोलेरो पिकअप (₹18/किमी), टाटा 407 (₹28/किमी), भारी ट्रक (₹45/किमी) और कोल्ड-चेन रीफर गाड़ियां।\n• **सुविधाएं:** खेत से सीधा उठाव, लाइव जीपीएस ट्रैकिंग, और ₹5 लाख तक का निःशुल्क बीमा।\n• **बुकिंग:** 'Smart Logistics' टैब पर जाएं, खेत का पता और गंतव्य मंडी दर्ज करें, दूरी एवं भाड़ा जांचें और एक क्लिक में बुक करें!`,
          audioPrompt: "आप एग्रीमित्र पर खेत से मंडी तक सीधे महिंद्रा पिकअप या टाटा 407 ट्रक बुक कर सकते हैं और लाइव जीपीएस द्वारा ट्रैक कर सकते हैं।"
        };
      }
      return {
        text: `🚚 **AgriMitra Smart Farm-Gate Logistics & Vehicle Booking:**\n\n• **Available Fleet Options:**\n  - 🛻 **Mahindra Bolero Maxi Truck (2T / 20 Qtl):** ₹18/km (Best for vegetables & local mandis)\n  - 🚚 **Tata 407 Agri Gold (5T / 50 Qtl):** ₹28/km (Grains, wheat, paddy)\n  - 🚛 **Heavy Multi-Axle Freighter (15T / 150 Qtl):** ₹45/km (Inter-state bulk procurement)\n  - ❄️ **Cold-Chain Reefer Truck (8T / 80 Qtl):** ₹38/km (Tomatoes, perishable crops)\n\n• **Key Features:** Real-time distance estimator, transparent toll & diesel cost breakdown, GPS live tracking, and loading OTP security.\n\n*Click the 'Smart Logistics' tab in the navbar to calculate route distance and book a vehicle today!*`,
        audioPrompt: "You can book verified farm pickup trucks on AgriMitra starting at 18 Rupees per kilometer with live GPS tracking."
      };
    }

    // 10. TOMORROW / FORECAST / PRICE PREDICTION
    if (
      q.includes('tomorrow') || 
      q.includes('forecast') || 
      q.includes('predict') || 
      q.includes('trend') || 
      q.includes('hold') || 
      q.includes('ಭವಿಷ್ಯ') || 
      q.includes('ಮುನ್ಸೂಚನೆ')
    ) {
      return {
        text: `📈 **AgriMitra 7-Day AI Price Prediction & Trend Forecast:**\n\n• **Wheat (Sharbati):** 🔼 Projected to rise **+4.2%** over next 7 days. AI Recommendation: **HOLD / WAIT** for peak export bids.\n• **Basmati Paddy:** 🔼 Steady upward momentum (+3.1%) driven by Gulf export tenders.\n• **Nashik Onion:** ⏸️ High volatility expected. Recommendation: **SELL AT PEAK BIDS** (above ₹2,700).\n• **Tomato:** 🔽 Downward trend anticipated due to incoming fresh harvest arrivals from South India.`,
        audioPrompt: "AI predicts Wheat will rise 4.2% over the next week. We recommend holding for peak bids."
      };
    }

    // 11. GENERAL CONVERSATIONAL / SMART GREETING / ASSISTANCE
    if (language === 'kn') {
      return {
        text: `🤖 **ಅಗ್ರಿಮಿತ್ರ AI ಸ್ಮಾರ್ಟ್ ಕೃಷಿ ಸಹಾಯಕ:**\n\nನಮಸ್ಕಾರ ರೈತ ಮಿತ್ರರೇ! ನಾನು ನಿಮಗೆ ಈ ಕೆಳಗಿನ ಎಲ್ಲಾ ವಿಷಯಗಳಲ್ಲಿ ನೆರವಾಗಬಲ್ಲೆ:\n\n1. 🌾 **ಇಂದಿನ ತಾಜಾ ಮಂಡಿ ದರಗಳು:** "ಗೋಧಿಯ ಇಂದಿನ ದರ ಎಷ್ಟು?", "ಈರುಳ್ಳಿಯ ದರ ತಿಳಿಸಿ"\n2. 📈 **ಲೈವ್ ಬಿಡ್ಡಿಂಗ್ ಮಾಹಿತಿ:** "ಲೈವ್ ಬಿಡ್ಡಿಂಗ್ ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ?", "ಗರಿಷ್ಠ ಬಿಡ್ ಯಾವುದು?"\n3. 🎁 **ರಿವಾರ್ಡ್ ಪಾಯಿಂಟ್ಸ್:** "ಟ್ರ್ಯಾಕ್ಟರ್ ರಿಯಾಯಿತಿ ಹೇಗೆ ಪಡೆಯುವುದು?"\n4. 📊 **ಬೆಲೆ ಮುನ್ಸೂಚನೆ:** "ನಾಳೆ ಗೋಧಿಯ ಬೆಲೆ ಏರಿಕೆಯಾಗುವುದೇ?"\n\n*ಮೈಕ್ ಬಟನ್ ಒತ್ತಿ ನಿಮ್ಮ ಮಾತೃಭಾಷೆಯಲ್ಲಿ ಮುಕ್ತವಾಗಿ ಪ್ರಶ್ನೆ ಕೇಳಿ!*`,
        audioPrompt: "ನಮಸ್ಕಾರ! ನೀವು ಯಾವುದೇ ಬೆಳೆಯ ಮಾರುಕಟ್ಟೆ ದರ, ಲೈವ್ ಬಿಡ್ಡಿಂಗ್ ಅಥವಾ ಉಪಕರಣಗಳ ರಿಯಾಯಿತಿ ಬಗ್ಗೆ ನನ್ನನ್ನು ಕೇಳಬಹುದು."
      };
    }

    if (language === 'hi') {
      return {
        text: `🤖 **एग्रीमित्र एआई कृषि सहायक:**\n\nनमस्ते किसान भाई! मैं आपकी फसल का सही मूल्य दिलाने में पूरी सहायता कर सकता हूँ:\n\n1. 🌾 **आज के ताजा मंडी भाव:** "गेहूं का आज का भाव?", "प्याज का रेट क्या है?"\n2. 📈 **लाइव बोली व बिक्री:** "फसल कैसे बेचें?", "सर्वश्रेष्ठ लाइव बोली कौन सी है?"\n3. 🎁 **रिवॉर्ड पॉइंट्स:** "ट्रैक्टर और खाद पर छूट कैसे पाएं?"\n4. 📊 **मूल्य पूर्वानुमान:** "क्या आने वाले दिनों में भाव बढ़ेगा?"\n\n*माइक बटन दबाकर अपनी पसंदीदा भाषा में बोलें!*`,
        audioPrompt: "नमस्ते किसान भाई! आप मुझसे किसी भी फसल का ताजा मंडी भाव, लाइव बोली या कृषि सलाह पूछ सकते हैं।"
      };
    }

    return {
      text: `🤖 **AgriMitra AI Agricultural Advisor:**\n\nHello! I am your real-time mandi intelligence advisor. How can I assist your farming business today?\n\n1. 🌾 **Today's Mandi Rates:** Ask *"Today Wheat rate"*, *"Today Mandi rate"*, or *"Onion price"*\n2. 📈 **Live Bidding & Selling:** Ask *"How does live stock bidding work?"* or *"Who is the highest bidder?"*\n3. 🎁 **Loyalty Rewards:** Ask *"How to redeem points for tractor discount?"*\n4. 📊 **Price Trajectory:** Ask *"What is the 7-day price forecast for Wheat?"*\n\n*Press the microphone button or click any of the quick prompts above to hear spoken answers!*`,
      audioPrompt: "Hello! You can ask me about today's live mandi prices, stock bidding procedures, or redeeming reward points."
    };
  }
}

export const aiVoiceService = new AIVoiceService();

// Voice-First Guide & Spoken Navigation Engine for Farmers with Limited Smartphone Experience
// Supports: English, Kannada (ಕನ್ನಡ), Hindi (हिन्दी), Telugu (తెలుగు), Tamil (தமிழ்)
// Includes phonetic speech fallbacks for Windows and systems without regional Indian TTS packs

export const PAGE_GUIDES = {
  MARKET: {
    en: {
      title: "Direct Produce Marketplace",
      summary: "Here you can see crops listed by farmers across India. To list and sell your own harvest directly to companies with 0% commission, click the green 'List New Crop Produce' button at the top.",
      audioText: "Welcome to the mandi trading floor. Here you can see crops listed across India. To sell your harvest without any middleman commission, tap the green button to list your crop, or simply tell me, 'List my crop'.",
      phoneticAudio: "Welcome to the mandi trading floor. Here you can see crops listed across India. To sell your harvest without any middleman commission, tap the green button to list your crop."
    },
    kn: {
      title: "ನೇರ ರೈತ ಮಾರುಕಟ್ಟೆ",
      summary: "ಇಲ್ಲಿ ಭಾರತದಾದ್ಯಂತ ರೈತರು ನಮೂದಿಸಿದ ಬೆಳೆಗಳನ್ನು ನೋಡಬಹುದು. ಮಧ್ಯವರ್ತಿಗಳಿಲ್ಲದೆ ನಿಮ್ಮ ಬೆಳೆಯನ್ನು ಕಂಪನಿಗಳಿಗೆ ಮಾರಾಟ ಮಾಡಲು ಮೇಲಿನ ಹಸಿರು 'ಹೊಸ ಬೆಳೆ ಪಟ್ಟಿ ಮಾಡಿ' ಬಟನ್ ಒತ್ತಿ.",
      audioText: "ನೇರ ಮಾರುಕಟ್ಟೆಗೆ ಸುಸ್ವಾಗತ. ಇಲ್ಲಿ ಮಧ್ಯವರ್ತಿಗಳಿಲ್ಲದೆ ಶೂನ್ಯ ಕಮಿಷನ್‌ನಲ್ಲಿ ನಿಮ್ಮ ಬೆಳೆಯನ್ನು ಮಾರಾಟ ಮಾಡಬಹುದು. ಬೆಳೆ ಸೇರಿಸಲು ಮೇಲಿನ ಹಸಿರು ಬಟನ್ ಒತ್ತಿ, ಅಥವಾ ಹೊಸ ಬೆಳೆ ಸೇರಿಸಿ ಎಂದು ನನಗೆ ಧ್ವನಿ ನೀಡಿ.",
      phoneticAudio: "Nera maarukattege suswaagatha. Illi madhyavarthigalillade shunya commission nalli nimma beleyannu maarata maadabahudu. Bele serisalu melina hasiru button otthi, athavaa Hosa bele serisi endhu nanage heliri."
    },
    hi: {
      title: "प्रत्यक्ष किसान मंडी",
      summary: "यहाँ देश भर की फसलें दिखाई देती हैं। अपनी फसल को बिना किसी दलाली के सीधे बड़ी कंपनियों को बेचने के लिए ऊपर दिए गए हरे बटन 'नई फसल दर्ज करें' पर क्लिक करें।",
      audioText: "नमस्ते किसान भाई! यहाँ आप अपनी फसल बिना किसी बिचौलिए के सीधे बेच सकते हैं। फसल जोड़ने के लिए ऊपर दिए गए हरे बटन को दबाएं या बोलें फसल बेचनी है।",
      phoneticAudio: "Namaste kisan bhai! Yahan aap apni fasal bina kisi bicholiye ke seedhe bech sakte hain. Fasal jodne ke liye upar diye gaye hare button ko dabayein ya bolein fasal bechni hai."
    },
    te: {
      title: "రైతు మార్కెట్",
      summary: "ఇక్కడ మీరు భారతదేశం అంతటా రైతులు నమోదు చేసిన పంటలను చూడవచ్చు. మీ పంటను దళారులు లేకుండా నేరుగా అమ్మడానికి పైనున్న ఆకుపచ్చ బటన్‌ను క్లిక్ చేయండి.",
      audioText: "రైతు బంధువులకు స్వాగతం! ఎటువంటి కమీషన్ లేకుండా మీ పంటను నేరుగా కంపెనీలకు అమ్మడానికి ఆకుపచ్చ బటన్ నొక్కండి.",
      phoneticAudio: "Raithu baandhavulaku swagatham! Etuvanti commission lekunda mee pantanu neruga companylaku ammadaniki aakupachha button nokkandi."
    },
    ta: {
      title: "நேரடி உழவர் சந்தை",
      summary: "இங்கு இடைத்தரகர்கள் இல்லாமல் 0% கமிஷனில் உங்கள் பயிர்களை நேரடியாக நிறுவனங்களுக்கு விற்கலாம்.",
      audioText: "வணக்கம் விவசாய தோழரே! இடைத்தரகர் இன்றி உங்கள் விளைபொருளை விற்க மேலே உள்ள பச்சை பொத்தானை அழுத்தவும்.",
      phoneticAudio: "Vanakkam vivasaaya thozhare! Idhatharagar indri ungal vilai porulai virka mele ulla pachai button-ai azhuthavum."
    }
  },

  BIDDING: {
    en: {
      title: "Live Stock-Market Bidding Floor",
      summary: "This is the live bidding floor. Multiple verified institutional buyers like ITC, Cargill, and Adani compete by offering higher prices for your crops. When you see a price you like, click 'Accept & Finalize Deal' to lock in the payment.",
      audioText: "You are in the live bidding room. Watch companies compete like a stock market to offer the highest price for your crops. You have full control. Click Accept Bid whenever you are happy with the price.",
      phoneticAudio: "You are in the live bidding room. Watch companies compete like a stock market to offer the highest price for your crops. Click Accept Bid whenever you are happy with the price."
    },
    kn: {
      title: "ಲೈವ್ ಷೇರುಪೇಟೆ ಶೈಲಿಯ ಬಿಡ್ಡಿಂಗ್ ಹಾಲ್",
      summary: "ಇದು ಲೈವ್ ಬಿಡ್ಡಿಂಗ್ ಕೋಣೆ. ITC, ಅದಾನಿ, ರಿಲಯನ್ಸ್ ಮುಂತಾದ ಕಂಪನಿಗಳು ನಿಮ್ಮ ಬೆಳೆಗೆ ಷೇರು ಮಾರುಕಟ್ಟೆಯಂತೆ ಒಬ್ಬರಿಗಿಂತ ಒಬ್ಬರು ಹೆಚ್ಚಿನ ಬೆಲೆ ಬಿಡ್ ಮಾಡುತ್ತವೆ. ಉತ್ತಮ ಬೆಲೆ ಬಂದಾಗ 'Accept Bid' ಒತ್ತಿ ಹಣ ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.",
      audioText: "ಲೈವ್ ಹರಾಜು ಕೋಣೆಗೆ ಸುಸ್ವಾಗತ. ಕಂಪನಿಗಳು ನಿಮ್ಮ ಬೆಳೆಗೆ ಹೆಚ್ಚಿನ ಬೆಲೆ ನೀಡಲು ಸ್ಪರ್ಧಿಸುತ್ತಿವೆ. ನಿಮಗೆ ಇಷ್ಟವಾದ ಬೆಲೆ ಬಂದಾಗ Accept Bid ಬಟನ್ ಒತ್ತಿ ತಕ್ಷಣ ಸೌದಾ ಮುಗಿಸಿ.",
      phoneticAudio: "Live haraju kothanige suswaagatha. ITC mathu Adani companygalu nimma belege hechhina bele needalu spardhisuthive. Nimage ishtavaada bele bandhaaga Accept Bid button otthi thakshana souda mugisi."
    },
    hi: {
      title: "लाइव स्टॉक-स्टाइल बोली कक्ष",
      summary: "यह लाइव बोली कक्ष है। यहाँ आईटीसी, अडानी और कारगिल जैसी कंपनियां आपकी फसल पर ऊंची बोलियां लगाती हैं। सही दाम मिलने पर 'Accept Bid' पर क्लिक करें।",
      audioText: "यह लाइव बोली कक्ष है। यहाँ बड़ी कंपनियां आपकी फसल के लिए अधिक भाव की होड़ करती हैं। जैसे ही मनपसंद भाव मिले, आप बोली स्वीकार कर सकते हैं।",
      phoneticAudio: "Yeh live boli kaksh hai. Yahan badi companyan aapki fasal ke liye adhik bhav ki hod karti hain. Jaise hi manpasand bhav mile, aap boli sweekar kar sakte hain."
    },
    te: {
      title: "లైవ్ బిడ్డింగ్ హాల్",
      summary: "ఇక్కడ కంపెనీలు మీ పంటపై పోటీపడి ఎక్కువ ధర బిడ్ చేస్తాయి. నచ్చిన ధరకు 'Accept Bid' నొక్కండి.",
      audioText: "లైవ్ బిడ్డింగ్ గదికి స్వాగతం. కంపెనీలు ఇచ్చే గరిష్ట ధరను పరిశీలించి మీరు అంగీకరించవచ్చు.",
      phoneticAudio: "Live bidding gadiki swagatham. Companylu mee pantapai ekuva dhara bid chesthaayi. Accept bid nokki thakshanam payment pondhandi."
    },
    ta: {
      title: "நேரடி ஏல அறை",
      summary: "இங்கு நிறுவனங்கள் போட்டி போட்டு உங்கள் பயிருக்கு அதிக விலை கொடுப்பார்கள். சிறந்த விலையை நீங்கள் ஏற்கலாம்.",
      audioText: "நிறுவனங்களின் நேரடி ஏலங்களை ஒப்பிட்டு நீங்கள் சிறந்த விலையை ஏற்கலாம்.",
      phoneticAudio: "Niruvanangalin neradi yelathai oppittu neengal sirandha vilaiyai yerka mudiyum."
    }
  },

  LOGISTICS: {
    en: {
      title: "Smart Logistics & Transport Booking",
      summary: "Need to carry your harvest to the mandi? Compare pickup trucks, calculate exact road distance and tolls, book a verified vehicle, and track the driver in real time using GPS.",
      audioText: "Need to transport your crop to the mandi? Here you can book a pickup truck or tractor with GPS tracking starting at 18 Rupees per kilometer. Say 'Book transport' or tap the book button.",
      phoneticAudio: "Need to transport your crop to the mandi? Here you can book a pickup truck or tractor with GPS tracking starting at 18 Rupees per kilometer."
    },
    kn: {
      title: "ಸ್ಮಾರ್ಟ್ ಕೃಷಿ ಸಾರಿಗೆ & ವಾಹನ ಬುಕಿಂಗ್",
      summary: "ನಿಮ್ಮ ಫಸಲನ್ನು ಮಂಡಿಗೆ ಸಾಗಿಸಬೇಕೆ? ಇಲ್ಲಿ ಮಹೀಂದ್ರಾ ಬೊಲೆರೊ ಪಿಕಪ್ ಅಥವಾ ಟಾಟಾ 407 ಲಾರಿಯನ್ನು ನೇರವಾಗಿ ಬುಕ್ ಮಾಡಬಹುದು ಮತ್ತು ಲೈವ್ ಜಿಪಿಎಸ್ ಮೂಲಕ ಟ್ರ್ಯಾಕ್ ಮಾಡಬಹುದು.",
      audioText: "ನಿಮ್ಮ ಬೆಳೆಯನ್ನು ಮಂಡಿಗೆ ಸಾಗಿಸಲು ಇಲ್ಲಿ ಪಿಕಪ್ ವಾಹನ ಅಥವಾ ಟ್ರಕ್ ಬುಕ್ ಮಾಡಬಹುದು. ಲೈವ್ ಜಿಪಿಎಸ್ ಟ್ರ್ಯಾಕಿಂಗ್ ಇರುತ್ತದೆ. ಬುಕ್ ಮಾಡಲು ಬಟನ್ ಒತ್ತಿ.",
      phoneticAudio: "Nimma beleyannu mandige saagisalu illi Mahindra pickup athavaa Tata 407 truck book maadabahudu. Live GPS tracking iruthadhe. Gaadi book maadalike button otthi."
    },
    hi: {
      title: "स्मार्ट कृषि ट्रांसपोर्ट व वाहन बुकिंग",
      summary: "खेत से मंडी तक फसल ले जाने के लिए वाहन खोजें, भाड़े की तुलना करें, दूरी मापें और जीपीएस ट्रैकिंग के साथ गाड़ी बुक करें।",
      audioText: "अपनी फसल को खेत से मंडी तक ले जाने के लिए यहाँ बोलेरो पिकअप या ट्रक बुक करें। दूरी और भाड़े का हिसाब पारदर्शी है।",
      phoneticAudio: "Apni fasal ko khet se mandi tak le jaane ke liye yahan Bolero pickup ya truck book karein. Doori aur bhaade ka hisaab bilkul paaradarshi hai."
    },
    te: {
      title: "స్మార్ట్ రవాణా బుకింగ్",
      summary: "పంటను మార్కెట్‌కు తరలించడానికి వాహనాలను బుక్ చేసుకోండి మరియు లైవ్ ట్రాక్ చేయండి.",
      audioText: "పంటను రవాణా చేయడానికి ఇక్కడ మీరు ట్రాన్స్‌పోర్ట్ వాహనాలను బుక్ చేసుకోవచ్చు.",
      phoneticAudio: "Pantanu mandiki theesukelladaniki pickup truck mariyu live GPS thoti book cheyandi."
    },
    ta: {
      title: "ஸ்மார்ட் போக்குவரத்து முன்பதிவு",
      summary: "உங்கள் விளைபொருட்களை மண்டிக்கு எடுத்துச் செல்ல வாகனங்களை முன்பதிவு செய்யுங்கள்.",
      audioText: "விளைபொருளை சந்தைக்கு கொண்டு செல்ல இங்கு சரக்கு வாகனங்களை பதிவு செய்யலாம்.",
      phoneticAudio: "Ungal vilai porulai mandikku kondu sella saraku vaaganathai GPS thodanbugaludan book seiyungal."
    }
  },

  STORE: {
    en: {
      title: "Agricultural Equipment & Loyalty Store",
      summary: "Redeem the loyalty reward points you earned by selling crops to get massive company-sponsored discounts on Mahindra tractors, Jain drip irrigation, and IFFCO fertilizers.",
      audioText: "Welcome to the farmer rewards store. Use your loyalty credits here for big discounts on tractors, drip pipes, and fertilizers.",
      phoneticAudio: "Welcome to the farmer rewards store. Use your loyalty credits here for big discounts on tractors, drip pipes, and fertilizers."
    },
    kn: {
      title: "ಕೃಷಿ ಉಪಕರಣಗಳು & ರಿವಾರ್ಡ್ ಅಂಗಡಿ",
      summary: "ಬೆಳೆ ಮಾರಾಟ ಮಾಡಿ ನೀವು ಗಳಿಸಿದ ಲಾಯಲ್ಟಿ ರಿವಾರ್ಡ್ ಪಾಯಿಂಟ್‌ಗಳನ್ನು ಮಹೀಂದ್ರಾ ಟ್ರ್ಯಾಕ್ಟರ್, ಜೈನ್ ಹನಿ ನೀರಾವರಿ ಮತ್ತು ಇಫ್ಕೋ ರಸಗೊಬ್ಬರಗಳ ಮೇಲೆ ರಿಯಾಯಿತಿ ಪಡೆಯಲು ಬಳಸಿ.",
      audioText: "ಕೃಷಿ ಉಪಕರಣ ಅಂಗಡಿಗೆ ಸುಸ್ವಾಗತ. ನೀವು ಗಳಿಸಿದ ಅಂಕಗಳನ್ನು ಬಳಸಿ ಟ್ರ್ಯಾಕ್ಟರ್ ಹಾಗೂ ರಸಗೊಬ್ಬರಗಳ ಮೇಲೆ ವಿಶೇಷ ರಿಯಾಯಿತಿ ಪಡೆಯಿರಿ.",
      phoneticAudio: "Krishi upakarana angadige suswaagatha. Neevu galisidha reward points baalasi Mahindra tractor mathu IFFCO rasagobbara melhe vishesha riyaayithi padeyiri."
    },
    hi: {
      title: "कृषि उपकरण व रिवॉर्ड स्टोर",
      summary: "फसल बेचकर कमाए गए रिवॉर्ड अंकों का उपयोग करें और महिंद्रा ट्रैक्टर, ड्रिप सिंचाई और इफको उर्वरकों पर भारी छूट पाएं।",
      audioText: "यहाँ अपने रिवॉर्ड पॉइंट्स का उपयोग करके महिंद्रा ट्रैक्टर और खाद पर विशेष छूट प्राप्त करें।",
      phoneticAudio: "Yahan apne reward points ka upyog karke Mahindra tractor aur khaad par vishesh chhoot praapt karein."
    },
    te: {
      title: "వ్యవసాయ పరికరాల స్టోర్",
      summary: "మీ రివార్డ్ పాయింట్లను ఉపయోగించి ట్రాక్టర్లు మరియు ఎరువులపై రాయితీలు పొందండి.",
      audioText: "మీ పాయింట్లతో వ్యవసాయ పనిముట్లు మరియు ఎరువులపై రాయితీ పొందండి.",
      phoneticAudio: "Mee reward pointlatho vyavasaaya panimootlu mariyu eruvulapai raayithi pondhandi."
    },
    ta: {
      title: "விவசாய உபகரணங்கள் கடை",
      summary: "உங்கள் ரிவார்டு புள்ளிகளைப் பயன்படுத்தி டிராக்டர்கள் மற்றும் உரங்களுக்கு தள்ளுபடி பெறுங்கள்.",
      audioText: "உங்கள் புள்ளிகளைப் பயன்படுத்தி டிராக்டர் மற்றும் உரங்களுக்கு தள்ளுபடி பெறுங்கள்.",
      phoneticAudio: "Ungal reward pulligalai payanpaduththi tractor matrum urangalukku thallupadi perungal."
    }
  },

  INTELLIGENCE: {
    en: {
      title: "AI Price Forecast & Mandi Arbitrage",
      summary: "Compare current prices across major APMC mandis and see AI 7-day price predictions to decide whether to sell today or hold for higher profits.",
      audioText: "This is the AI market intelligence dashboard. See whether crop prices will rise or fall over the next 7 days, and find which mandi offers the highest net profit.",
      phoneticAudio: "This is the AI market intelligence dashboard. See whether crop prices will rise or fall over the next 7 days."
    },
    kn: {
      title: "AI ಬೆಲೆ ಮುನ್ಸೂಚನೆ & ಮಂಡಿ ಹೋಲಿಕೆ",
      summary: "ವಿವಿಧ ಮಂಡಿಗಳ ಬೆಲೆಗಳನ್ನು ಹೋಲಿಸಿ. ಮುಂದಿನ 7 ದಿನಗಳಲ್ಲಿ ಬೆಲೆ ಏರಿಕೆಯಾಗುವುದೇ ಅಥವಾ ಇಳಿಕೆಯಾಗುವುದೇ ಎಂದು ಎಐ ಮುನ್ಸೂಚನೆ ತಿಳಿಯಿರಿ.",
      audioText: "ಇಲ್ಲಿ ನೀವು ಬೆಲೆ ಮುನ್ಸೂಚನೆ ನೋಡಬಹುದು. ಮುಂದಿನ ವಾರ ಬೆಲೆ ಹೆಚ್ಚಾಗುವುದೇ ಎಂದು ಎಐ ನಿಮಗೆ ಸಲಹೆ ನೀಡುತ್ತದೆ.",
      phoneticAudio: "Illi neevu bele munsoochane nodabahudu. Mundhina vaara bele hechhaaguvudhe endhu AI nimage salahe needuthadhe."
    },
    hi: {
      title: "एआई भाव पूर्वानुमान व मंडी तुलना",
      summary: "देश भर की मंडियों के भाव देखें और एआई से जानें कि फसल आज बेचनी चाहिए या रोककर रखनी चाहिए।",
      audioText: "यहाँ देखें कि अगले 7 दिनों में फसल के भाव बढ़ेंगे या घटेंगे, ताकि आप सही समय पर बेच सकें।",
      phoneticAudio: "Yahan dekhein ki agle 7 dinon mein fasal ke bhav badhenge ya ghatenge, taaki aap sahi samay par bech sakein."
    },
    te: {
      title: "ధరల అంచనా డ్యాష్‌బోర్డ్",
      summary: "మార్కెట్ ధరల భవిష్యత్తును అంచనా వేసి సరైన సమయానికి పంటను అమ్మండి.",
      audioText: "రాబోయే రోజుల్లో ధరలు ఎలా ఉంటాయో ఇక్కడ ముందస్తుగా తెలుసుకోవచ్చు.",
      phoneticAudio: "Raaboye rojulalo dharalu ela untaayo ikkada thelusukovachu."
    },
    ta: {
      title: "விலை கணிப்பு பலகை",
      summary: "அடுத்த 7 நாட்களில் விலை ஏறுமா இறங்குமா என்பதை AI மூலம் அறியலாம்.",
      audioText: "அடுத்த 7 நாட்களில் விலை எப்படி இருக்கும் என்பதை AI மூலம் தெரிந்துகொள்ளுங்கள்.",
      phoneticAudio: "Adutha 7 naatkalil vilai yeppadi irukkum enbadhai AI moolam therindhukollungal."
    }
  },

  ADMIN: {
    en: {
      title: "Platform Administration & Audit",
      summary: "Centralized governance panel overseeing escrow liquidity, registered users, and settled contracts.",
      audioText: "This is the administrative oversight panel displaying platform escrow liquidity and settled contracts.",
      phoneticAudio: "This is the administrative oversight panel displaying platform escrow liquidity and settled contracts."
    },
    kn: {
      title: "ವೇದಿಕೆ ಆಡಳಿತ ನಿಯಂತ್ರಣ",
      summary: "ಪ್ಲಾಟ್‌ಫಾರ್ಮ್‌ನ ವಹಿವಾಟುಗಳು, ಬಳಕೆದಾರರು ಮತ್ತು ಹಣಕಾಸು ಸುರಕ್ಷತೆಯ ಮೇಲ್ವಿಚಾರಣಾ ಕೊಠಡಿ.",
      audioText: "ಇದು ಆಡಳಿತಾತ್ಮಕ ಕೊಠಡಿ. ಇಲ್ಲಿ ಒಟ್ಟು ವಹಿವಾಟುಗಳು ಮತ್ತು ಸುರಕ್ಷತೆಯನ್ನು ಪರಿಶೀಲಿಸಲಾಗುತ್ತದೆ.",
      phoneticAudio: "Idhu aadalitha kotadi. Illi ottu vahivaatugalu mathu surakshtatheyannu parishilisalaaguthadhe."
    },
    hi: {
      title: "प्रशासनिक नियंत्रण कक्ष",
      summary: "मंच की निगरानी, सुरक्षा और लेन-देन का रिकॉर्ड।",
      audioText: "यह व्यवस्थापक कक्ष है जहाँ कुल व्यापार और सुरक्षा का हिसाब रहता है।",
      phoneticAudio: "Yeh prashasnik kaksh hai jahan kul vyapaar aur suraksha ka hisaab rehta hai."
    },
    te: {
      title: "అడ్మిన్ ప్యానెల్",
      summary: "మొత్తం లావాదేవీలు మరియు నియంత్రణ ప్యానెల్.",
      audioText: "ఇది ప్లాట్‌ఫారమ్ అడ్మిన్ ప్యానెల్.",
      phoneticAudio: "Idhi platform admin panel."
    },
    ta: {
      title: "நிர்வாகக் குழு",
      summary: "தளத்தின் நிர்வாகம் மற்றும் கண்காணிப்பு பலகை.",
      audioText: "இது நிர்வாகக் கட்டுப்பாட்டு பலகை.",
      phoneticAudio: "Idhu nirvaaga kattupaattu palagai."
    }
  },

  TRANSACTIONS: {
    en: {
      title: "Automated Invoices & Transaction Reports",
      summary: "This is your official digital transaction ledger. Every time a crop is sold, an electronic bill is automatically created with zero commission, GST exemption, and full payout details. You can view, print, or download your invoices and reports anytime.",
      audioText: "Welcome to your transactions ledger. Whenever you sell your crops, an official electronic bill and settlement receipt is automatically generated. Tap View Bill on any row to see or print your invoice, or tap Export to download a full report.",
      phoneticAudio: "Welcome to your transactions ledger. Whenever you sell your crops, an official electronic bill and settlement receipt is automatically generated. Tap View Bill on any row to see or print your invoice, or tap Export to download a full report."
    },
    kn: {
      title: "ಸ್ವಯಂಚಾಲಿತ ಬಿಲ್‌ಗಳು ಮತ್ತು ವಹಿವಾಟು ವರದಿ",
      summary: "ಇದು ನಿಮ್ಮ ಅಧಿಕೃತ ಡಿಜಿಟಲ್ ವಹಿವಾಟು ದಾಖಲೆ. ನೀವು ಬೆಳೆಯನ್ನು ಮಾರಾಟ ಮಾಡಿದಾಗಲೆಲ್ಲಾ ಶೂನ್ಯ ಕಮಿಷನ್‌ನೊಂದಿಗೆ ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಡಿಜಿಟಲ್ ಬಿಲ್ ಸಿದ್ಧವಾಗುತ್ತದೆ. ಬಿಲ್ ನೋಡಲು 'View Bill' ಒತ್ತಿರಿ.",
      audioText: "ವಹಿವಾಟು ಮತ್ತು ಬಿಲ್ ಕೋಣೆಗೆ ಸುಸ್ವಾಗತ. ನೀವು ಬೆಳೆ ಮಾರಾಟ ಮಾಡಿದ ತಕ್ಷಣ ಸರ್ಕಾರಿ ಮಾನ್ಯತೆಯ ಡಿಜಿಟಲ್ ಬಿಲ್ ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಸೃಷ್ಟಿಯಾಗುತ್ತದೆ. ಬಿಲ್ ನೋಡಲು ಅಥವಾ ಪ್ರಿಂಟ್ ಮಾಡಲು View Bill ಒತ್ತಿ.",
      phoneticAudio: "Vahivaatu mathu bill kothanige suswaagatha. Neevu bele maarata maadidha thakshana sarkaari maanyatheya digital bill swayamchalithavaagi srushtiyaaguththe. Bill nodalu athavaa print maadalu View Bill otthi."
    },
    hi: {
      title: "स्वचालित डिजिटल बिल एवं लेन-देन रिपोर्ट",
      summary: "यह आपका आधिकारिक वित्तीय लेन-देन बहीखाता है। जब भी फसल बिकती है, शून्य कमीशन और जीएसटी छूट के साथ तुरंत पक्का डिजिटल बिल बन जाता है। बिल देखने के लिए 'View Bill' दबाएं।",
      audioText: "यह आपका लेन-देन और डिजिटल बिल बहीखाता है। फसल बिकते ही तुरंत पक्का सरकारी रसीद व बिल तैयार हो जाता है। बिल देखने के लिए View Bill पर क्लिक करें या एक्सपोर्ट दबाकर पूरी रिपोर्ट डाउनलोड करें।",
      phoneticAudio: "Yeh aapka len den aur digital bill bahi khaata hai. Fasal bikte hi turant pakka sarkaari raseed aur bill taiyar ho jaata hai. Bill dekhne ke liye View Bill par click karein ya Export dabakar poori report download karein."
    },
    te: {
      title: "లావాదేవీలు & ఆటోమేటెడ్ బిల్లులు",
      summary: "ఇది మీ అధికారిక డిజిటల్ లెడ్జర్. పంట అమ్మిన వెంటనే డిజిటల్ బిల్లు స్వయంచాలకంగా ఉత్పత్తి అవుతుంది. బిల్లు చూడటానికి 'View Bill' నొక్కండి.",
      audioText: "ఇది మీ లావాదేవీల రికార్డు. పంట విక్రయించిన వెంటనే సున్నా కమీషన్‌తో డిజిటల్ బిల్లు సిద్ధమవుతుంది. బిల్లు చూడటానికి View Bill నొక్కండి.",
      phoneticAudio: "Idhi mee laavaadeveela record. Panta vikrayinchina ventane shunya commission tho digital bill siddhamavuthundhi. Bill choodataaniki View Bill nokkandi."
    },
    ta: {
      title: "பரிவர்த்தனை மற்றும் டிஜிட்டல் பில்கள்",
      summary: "விளைபொருட்கள் விற்கப்பட்டவுடன் அரசு அங்கீகாரம் பெற்ற டிஜிட்டல் ரசீது தானாக உருவாகிறது. பில்லைப் பார்க்க 'View Bill' அழுத்தவும்.",
      audioText: "வணக்கம்! நீங்கள் பயிர்களை விற்றதும் அதிகாரப்பூர்வ டிஜிட்டல் பில் தானாக உருவாகும். பில்லைப் பார்க்க View Bill பொத்தானை அழுத்தவும்.",
      phoneticAudio: "Vanakkam! Neengal payirkalai vitrathum athigaarapoorva digital bill thaanaaga uruvaagum. Billai paarka View Bill button-ai azhuthavum."
    }
  }
};

// Interactive Beginner Tutorial Steps for Low-Literacy Farmers
export const FARMER_TUTORIAL_STEPS = [
  {
    stepNumber: 1,
    title: {
      en: "1. 100% Free Registration",
      kn: "೧. ಉಚಿತ ರೈತ ನೋಂದಣಿ",
      hi: "१. निःशुल्क किसान पंजीकरण",
      te: "1. ఉచిత నమోదు",
      ta: "1. இலவச பதிவு"
    },
    description: {
      en: "Farmers never pay any fee to join AgriMitra. Enter your mobile number, receive a 4-digit code on SMS, and you immediately get 100 Welcome Loyalty Points!",
      kn: "ರೈತರಿಗೆ ಯಾವುದೇ ನೋಂದಣಿ ಶುಲ್ಕವಿಲ್ಲ. ನಿಮ್ಮ ಮೊಬೈಲ್ ನಂಬರ್ ಹಾಕಿ, ೪ ಅಂಕಿಗಳ OTP ದೃಢಪಡಿಸಿದ ತಕ್ಷಣ ನಿಮಗೆ ೧೦೦ ವೆಲ್‌ಕಮ್ ಪಾಯಿಂಟ್ಸ್ ಸಿಗುತ್ತವೆ!",
      hi: "किसानों के लिए कोई शुल्क नहीं है। अपना मोबाइल नंबर डालें, ओटीपी सत्यापित करें और तुरंत 100 स्वागत रिवॉर्ड अंक पाएं!",
      te: "రైతులకు నమోదు పూర్తిగా ఉచితం. మీ మొబైల్ నంబర్ మరియు ఓటీపీతో తక్షణమే నమోదు చేసుకోండి.",
      ta: "விவசாயிகளுக்கு கட்டணம் எதுவுமில்லை. மொபைல் எண் மூலம் எளிதாக பதிவு செய்யுங்கள்."
    },
    voicePrompt: {
      en: "Step 1: Registration is 100% free with no charges. Just enter your mobile number and OTP to start.",
      kn: "ಹಂತ ಒಂದು: ರೈತರಿಗೆ ಯಾವುದೇ ನೋಂದಣಿ ಶುಲ್ಕವಿಲ್ಲ. ನಿಮ್ಮ ಮೊಬೈಲ್ ನಂಬರ್ ಹಾಕಿ ತಕ್ಷಣ ಶುರುಮಾಡಿ.",
      hi: "चरण एक: किसानों के लिए पंजीकरण बिल्कुल मुफ्त है। बस मोबाइल नंबर और ओटीपी से शुरू करें."
    },
    phoneticPrompt: {
      en: "Step 1: Registration is 100% free with no charges. Just enter your mobile number and OTP to start.",
      kn: "Hanta ondu: Raitharige yaavude nondani shulka illa. Nimma mobile number haaki OTP dhudapadisi 100 welcome bonus points thakshana padeyiri.",
      hi: "Charan ek: Kisanon ke liye registration bilkul muft hai. Apna mobile number aur OTP daalkar turant shuru karein."
    },
    actionLabel: "Try Free Registration",
    actionType: "OPEN_AUTH_MODAL",
    icon: "👨‍🌾"
  },
  {
    stepNumber: 2,
    title: {
      en: "2. List Your Crop Harvest",
      kn: "೨. ನಿಮ್ಮ ಬೆಳೆ ವಿವರ ನಮೂದಿಸಿ",
      hi: "२. अपनी फसल की जानकारी दर्ज करें",
      te: "2. పంట వివరాలు నమోదు",
      ta: "2. பயிர் விவரங்களை பதிவு செய்க"
    },
    description: {
      en: "Click 'List New Crop Produce'. Select your crop (Wheat, Paddy, Onion, Tomato), enter quantity in quintals, quality grade, and your expected minimum price. No agent needed!",
      kn: "ಹಸಿರು 'ಹೊಸ ಬೆಳೆ ಸೇರಿಸಿ' ಬಟನ್ ಒತ್ತಿ. ಗೋಧಿ, ಭತ್ತ, ಈರುಳ್ಳಿ ಅಥವಾ ಯಾವುದೇ ಬೆಳೆ ಆರಿಸಿ, ಕ್ವಿಂಟಾಲ್ ಪ್ರಮಾಣ ಹಾಗೂ ನಿರೀಕ್ಷಿತ ದರ ಹಾಕಿ.",
      hi: "'नई फसल दर्ज करें' पर क्लिक करें। गेहूं, धान, प्याज चुनें, क्विंटल में मात्रा और अपना न्यूनतम भाव दर्ज करें।",
      te: "మీ పంట పేరు, పరిమాణం క్వింటాళ్లలో మరియు ఆశించిన ధరను నమోదు చేయండి.",
      ta: "உங்கள் பயிர் பெயர், அளவு மற்றும் எதிர்பார்க்கும் விலையை உள்ளிடவும்."
    },
    voicePrompt: {
      en: "Step 2: Tell us which crop you harvested and how many quintals you have. Set your minimum floor price.",
      kn: "ಹಂತ ಎರಡು: ನಿಮ್ಮ ಬೆಳೆಯ ಹೆಸರು, ಪ್ರಮಾಣ ಮತ್ತು ಕನಿಷ್ಠ ದರವನ್ನು ನಮೂದಿಸಿ.",
      hi: "चरण दो: अपनी फसल और क्विंटल की मात्रा बताएं और अपना न्यूनतम भाव तय करें."
    },
    phoneticPrompt: {
      en: "Step 2: Tell us which crop you harvested and how many quintals you have. Set your minimum floor price.",
      kn: "Hanta eradu: Hosa bele serisi button otthi. Godhi, bhatta athava eerulli aayke maadi, quantity mathu kanishta bele namoodisi.",
      hi: "Charan do: Nayi fasal darj karein par click karein. Fasal ka naam, quintal mein maatra aur minimum daam bharein."
    },
    actionLabel: "Open Listing Form",
    actionType: "OPEN_LISTING_MODAL",
    icon: "🌾"
  },
  {
    stepNumber: 3,
    title: {
      en: "3. Watch Live Bids Compete",
      kn: "೩. ಲೈವ್ ಬಿಡ್ಡಿಂಗ್ ಸ್ಪರ್ಧೆ ವೀಕ್ಷಿಸಿ",
      hi: "३. लाइव बोली की प्रतिस्पर्धा देखें",
      te: "3. లైవ్ బిడ్ల పోటీని చూడండి",
      ta: "3. நேரடி ஏலப் போட்டியைப் பாருங்கள்"
    },
    description: {
      en: "Corporate buyers like ITC, Adani, and Cargill compete openly by bidding higher prices for your crop. Watch the prices tick upwards in real time on your screen!",
      kn: "ITC, ಅದಾನಿ ಮತ್ತು ರಿಲಯನ್ಸ್‌ನಂತಹ ದೊಡ್ಡ ಕಂಪನಿಗಳು ಷೇರುಪೇಟೆಯಂತೆ ನಿಮ್ಮ ಬೆಳೆಗೆ ಹೆಚ್ಚಿನ ಬೆಲೆ ನೀಡಲು ಒಬ್ಬರಿಗಿಂತ ಒಬ್ಬರು ಸ್ಪರ್ಧಿಸುತ್ತವೆ!",
      hi: "आईटीसी, अडानी जैसी कंपनियां शेयर बाजार की तरह आपकी फसल के लिए ऊंची बोली लगाती हैं। भाव स्क्रीन पर बढ़ते हुए देखें!",
      te: "పెద్ద కంపెనీలు మీ పంట కోసం పోటీ పడి ఎక్కువ ధరను బిడ్ చేస్తాయి.",
      ta: "பெரிய நிறுவனங்கள் உங்கள் பயிருக்கு அதிக விலையை ஏலத்தில் கோருவார்கள்."
    },
    voicePrompt: {
      en: "Step 3: Companies compete live like a stock market to offer the best price. You can watch prices increase.",
      kn: "ಹಂತ ಮೂರು: ಕಂಪನಿಗಳು ಷೇರು ಮಾರುಕಟ್ಟೆಯಂತೆ ಸ್ಪರ್ಧಿಸಿ ಹೆಚ್ಚಿನ ಬೆಲೆ ಬಿಡ್ ಮಾಡುತ್ತವೆ.",
      hi: "चरण तीन: कंपनियां शेयर बाजार की तरह मुकाबला करके आपको सबसे ऊंचा भाव देती हैं."
    },
    phoneticPrompt: {
      en: "Step 3: Companies compete live like a stock market to offer the best price.",
      kn: "Hanta mooru: ITC mathu Adani companygalu share market thara nimma belege hechhina bele bid maaduvudannu live nodi.",
      hi: "Charan teen: ITC aur Adani jaisi companyan share bazaar ki tarah unchi boli lagati hain. Bhav badhte hue dekhein."
    },
    actionLabel: "View Live Bidding Room",
    actionType: "NAVIGATE_BIDDING",
    icon: "📈"
  },
  {
    stepNumber: 4,
    title: {
      en: "4. Accept Best Bid & Get Paid",
      kn: "೪. ಉತ್ತಮ ಬಿಡ್ ಒಪ್ಪಿ & ಹಣ ಪಡೆಯಿರಿ",
      hi: "४. सर्वश्रेष्ठ बोली स्वीकारें और भुगतान पाएं",
      te: "4. ఉత్తమ బిడ్‌ను ఆమోదించండి",
      ta: "4. சிறந்த ஏலத்தை ஏற்று பணம் பெறுங்கள்"
    },
    description: {
      en: "When satisfied with the offer, click 'Accept & Finalize Deal'. Payment is released instantly from the buyer's prepaid wallet directly into your account with 0% commission!",
      kn: "ಬೆಲೆ ಇಷ್ಟವಾದ ತಕ್ಷಣ 'Accept Bid' ಬಟನ್ ಒತ್ತಿ. ಖರೀದಿದಾರರ ಪ್ರಿಪೇಯ್ಡ್ ಖಾತೆಯಿಂದ ಪೂರ್ಣ ಹಣ ನಿಮಗೆ ತಕ್ಷಣ ಸಿಗುತ್ತದೆ. ಯಾವುದೇ ದಲ್ಲಾಳಿ ಕಮಿಷನ್ ಇಲ್ಲ!",
      hi: "मनपसंद भाव मिलने पर 'Accept Bid' पर क्लिक करें। खरीदार के प्रीपेड वॉलेट से तुरंत बिना किसी कमीशन के भुगतान प्राप्त करें!",
      te: "నచ్చిన ధర వద్ద అంగీకరించి తక్షణ చెల్లింపు పొందండి.",
      ta: "விலை திருப்திகரமாக இருந்தால் உடனடியாக விற்று முழுப் பணத்தைப் பெறுங்கள்."
    },
    voicePrompt: {
      en: "Step 4: Click Accept Bid to lock in the deal. Payment is released immediately with zero commission.",
      kn: "ಹಂತ ನಾಲ್ಕು: ಬಿಡ್ ಸ್ವೀಕರಿಸಿ ಸೌದಾ ಮುಗಿಸಿ. ಯಾವುದೇ ಕಮಿಷನ್ ಇಲ್ಲದೆ ಪೂರ್ಣ ಹಣ ಸಿಗುತ್ತದೆ.",
      hi: "चरण चार: मनपसंद बोली स्वीकारें। शून्य कमीशन पर तुरंत पक्का भुगतान मिलेगा."
    },
    phoneticPrompt: {
      en: "Step 4: Click Accept Bid to lock in the deal. Payment is released immediately with zero commission.",
      kn: "Hanta naalku: Bele ishtavaadhaaga Accept Bid otthi. Shunya commission nalli poorthi hana thakshana nimma account ge baruthadhe.",
      hi: "Charan chaar: Manpasand bhav milne par Accept Bid dabayein. Zero commission par seedhe account mein payment paayein."
    },
    actionLabel: "See Sold Transactions",
    actionType: "NAVIGATE_MARKET",
    icon: "🤝"
  },
  {
    stepNumber: 5,
    title: {
      en: "5. Book Farm-Gate Pickup Truck",
      kn: "೫. ಹೊಲದಿಂದ ಮಂಡಿಗೆ ವಾಹನ ಬುಕ್ ಮಾಡಿ",
      hi: "५. खेत से मंडी तक गाड़ी बुक करें",
      te: "5. రవాణా వాహనం బుక్ చేయండి",
      ta: "5. சரக்கு வாகனத்தை பதிவு செய்யுங்கள்"
    },
    description: {
      en: "Need a vehicle to carry your produce? Go to 'Smart Logistics', pick a Bolero or Tata 407, calculate distance and toll charges, and track the driver with live GPS until delivery.",
      kn: "'Smart Logistics' ಗೆ ಹೋಗಿ ಮಹೀಂದ್ರಾ ಪಿಕಪ್ ಅಥವಾ ಟಾಟಾ 407 ಲಾರಿ ಬುಕ್ ಮಾಡಿ. ಹೊಲದ ಬಾಗಿಲಿಗೆ ಬಂದು ಲೋಡ್ ಮಾಡಿಕೊಳ್ಳುತ್ತಾರೆ ಮತ್ತು ಜಿಪಿಎಸ್ ಮೂಲಕ ಟ್ರ್ಯಾಕ್ ಮಾಡಬಹುದು.",
      hi: "'Smart Logistics' में जाकर पिकअप या ट्रक बुक करें। ड्राइवर खेत पर आकर फसल लोड करेगा और जीपीएस से लाइव ट्रैक होगा।",
      te: "పంటను తరలించడానికి పికప్ లేదా ట్రక్ బుక్ చేసుకోండి.",
      ta: "பயிர்களை சந்தைக்கு கொண்டு செல்ல வாகனத்தை எளிதாக பதிவு செய்யுங்கள்."
    },
    voicePrompt: {
      en: "Step 5: Book a verified pickup truck to carry your crops to the mandi with GPS tracking and insurance.",
      kn: "ಹಂತ ಐದು: ನಿಮ್ಮ ಫಸಲನ್ನು ಸಾಗಿಸಲು ಜಿಪಿಎಸ್ ಟ್ರ್ಯಾಕಿಂಗ್ ಇರುವ ಪಿಕಪ್ ವಾಹನವನ್ನು ಸುಲಭವಾಗಿ ಬುಕ್ ಮಾಡಿ.",
      hi: "चरण पांच: फसल को मंडी तक पहुंचाने के लिए जीपीएस युक्त गाड़ी आसानी से बुक करें."
    },
    phoneticPrompt: {
      en: "Step 5: Book a verified pickup truck to carry your crops to the mandi with GPS tracking.",
      kn: "Hanta aydhu: Smart logistics nalli Mahindra pickup athava Tata 407 truck book maadi. Holada baagilige bandhu load maadikondu live GPS tracking nalli delivery maaduthaare.",
      hi: "Charan paanch: Smart logistics mein jaakar Bolero pickup ya truck book karein. Live GPS tracking ke saath khet se delivery hogi."
    },
    actionLabel: "Open Smart Logistics",
    actionType: "NAVIGATE_LOGISTICS",
    icon: "🚚"
  }
];

// Spoken Voice Command Recognizer & Dispatcher
export const parseVoiceCommand = (rawTranscript, language = 'en') => {
  const t = (rawTranscript || '').toLowerCase().trim();

  // Signature Intent Bypass: If the farmer asks where to sell produce with quantity (e.g. 500 kg tomato)
  // or asks for disease remedy advice, route directly to the Intelligent AI Market & Crop Advisor!
  if (
    t.includes('500') ||
    ((t.includes('ಟೊಮೇಟೊ') || t.includes('ಟೊಮೆಟೊ') || t.includes('tomato') || t.includes('टमाटर')) && 
     (t.includes('ಮಾರಾಟ') || t.includes('ಎಲ್ಲಿ') || t.includes('ಬಳಿ') || t.includes('ಹತ್ತಿರ') || t.includes('sell') || t.includes('where') || t.includes('कहाँ') || t.includes('बेच'))) ||
    t.includes('ರೋಗ') || t.includes('ನಿಯಂತ್ರಣ') || t.includes('रोग') || t.includes('उपाय') || t.includes('remedy') || t.includes('disease') || t.includes('ತುಕ್ಕು')
  ) {
    return null;
  }

  // 1. Navigation Commands
  // Bidding Hall
  if (
    t.includes('bidding') || 
    t.includes('auction') || 
    t.includes('haraju') || 
    t.includes('boli') || 
    t.includes('ಹರಾಜು') || 
    t.includes('ಬಿಡ್ಡಿಂಗ್') || 
    t.includes('बोली') || 
    t.includes('नीलामी') ||
    t.includes('బిడ్డింగ్') ||
    t.includes('ஏலம்')
  ) {
    return {
      type: 'NAVIGATION',
      tab: 'BIDDING',
      feedbackSpeech: language === 'kn' 
        ? "ಲೈವ್ ಬಿಡ್ಡಿಂಗ್ ಕೋಣೆಯನ್ನು ತೆರೆಯಲಾಗುತ್ತಿದೆ. ಇಲ್ಲಿ ನೀವು ಕಂಪನಿಗಳ ಸ್ಪರ್ಧಾತ್ಮಕ ಬಿಡ್‌ಗಳನ್ನು ನೋಡಬಹುದು."
        : language === 'hi'
        ? "लाइव बोली कक्ष खोला जा रहा है। यहाँ आप कंपनियों की बोलियां देख सकते हैं।"
        : "Opening the Live Bidding Floor for you. You can see real-time buyer bids here.",
      phoneticSpeech: language === 'kn'
        ? "Live bidding kothaneyannu thereyalaaguthadhe. Illi neevu companygala spardhaathmaka bidgalannu nodabahudu."
        : language === 'hi'
        ? "Live boli kaksh khola jaa raha hai. Yahan aap companyon ki boliyan dekh sakte hain."
        : "Opening the Live Bidding Floor for you. You can see real-time buyer bids here."
    };
  }

  // Market / Mandi
  if (
    t.includes('mandi') || 
    t.includes('market') || 
    t.includes('produce') || 
    t.includes('crops') || 
    t.includes('ಮಂಡಿ') || 
    t.includes('ಮಾರುಕಟ್ಟೆ') || 
    t.includes('ಮಂಡಿ ದರ') || 
    t.includes('मंडी') || 
    t.includes('बाजार') ||
    t.includes('మార్కెట్')
  ) {
    return {
      type: 'NAVIGATION',
      tab: 'MARKET',
      feedbackSpeech: language === 'kn'
        ? "ನೇರ ರೈತ ಮಾರುಕಟ್ಟೆಗೆ ಕರೆದೊಯ್ಯಲಾಗುತ್ತಿದೆ. ಇಲ್ಲಿ ಎಲ್ಲಾ ಬೆಳೆಗಳು ಕಾಣಿಸುತ್ತವೆ."
        : language === 'hi'
        ? "सीधा किसान बाजार खोला जा रहा है।"
        : "Navigating to the Produce Marketplace.",
      phoneticSpeech: language === 'kn'
        ? "Nera raitha maarukattege karedhoyyalaaguthadhe. Illi ella belegalu kaanisuthave."
        : language === 'hi'
        ? "Seedha kisaan bazaar khola jaa raha hai."
        : "Navigating to the Produce Marketplace."
    };
  }

  // Logistics / Truck / Transport
  if (
    t.includes('truck') || 
    t.includes('transport') || 
    t.includes('vehicle') || 
    t.includes('logistics') || 
    t.includes('lorry') || 
    t.includes('tempo') || 
    t.includes('ಸಾರಿಗೆ') || 
    t.includes('ವಾಹನ') || 
    t.includes('ಲಾರಿ') || 
    t.includes('ಟ್ರಕ್') || 
    t.includes('गाड़ी') || 
    t.includes('ट्रांसपोर्ट') ||
    t.includes('రవాణా')
  ) {
    return {
      type: 'NAVIGATION',
      tab: 'LOGISTICS',
      feedbackSpeech: language === 'kn'
        ? "ಸ್ಮಾರ್ಟ್ ಸಾರಿಗೆ ವಿಭಾಗ ತೆರೆಯಲಾಗುತ್ತಿದೆ. ಇಲ್ಲಿ ನೀವು ಪಿಕಪ್ ಲಾರಿ ಬುಕ್ ಮಾಡಬಹುದು."
        : language === 'hi'
        ? "स्मार्ट ट्रांसपोर्ट अनुभाग खोला जा रहा है। यहाँ आप गाड़ी बुक कर सकते हैं।"
        : "Opening Smart Logistics and Transport Booking for you.",
      phoneticSpeech: language === 'kn'
        ? "Smart saarige vibhaaga thereyalaaguthadhe. Illi neevu pickup lorry book maadabahudu."
        : language === 'hi'
        ? "Smart transport vibhaag khola jaa raha hai. Yahan aap gaadi book kar sakte hain."
        : "Opening Smart Logistics and Transport Booking for you."
    };
  }

  // Agri Store / Equipment / Tractor / Rewards
  if (
    t.includes('store') || 
    t.includes('tractor') || 
    t.includes('equipment') || 
    t.includes('fertilizer') || 
    t.includes('reward') || 
    t.includes('points') || 
    t.includes('ಅಂಗಡಿ') || 
    t.includes('ಟ್ರ್ಯಾಕ್ಟರ್') || 
    t.includes('ಉಪಕರಣ') || 
    t.includes('ದುಕಾನ') || 
    t.includes('ट्रैक्टर') ||
    t.includes('స్టోర్')
  ) {
    return {
      type: 'NAVIGATION',
      tab: 'STORE',
      feedbackSpeech: language === 'kn'
        ? "ಕೃಷಿ ಉಪಕರಣ ಹಾಗೂ ರಿವಾರ್ಡ್ ಅಂಗಡಿ ತೆರೆಯಲಾಗುತ್ತಿದೆ. ಇಲ್ಲಿ ಟ್ರ್ಯಾಕ್ಟರ್ ಮತ್ತು ಗೊಬ್ಬರದ ಮೇಲೆ ರಿಯಾಯಿತಿ ಪಡೆಯಿರಿ."
        : language === 'hi'
        ? "कृषि उपकरण स्टोर खोला जा रहा है।"
        : "Opening Agricultural Store and Loyalty Rewards.",
      phoneticSpeech: language === 'kn'
        ? "Krishi upakarana mathu reward angadi thereyalaaguthadhe. Illi tractor mathu rasagobbara melhe riyaayithi padeyiri."
        : language === 'hi'
        ? "Krishi upkaran store khola jaa raha hai."
        : "Opening Agricultural Store and Loyalty Rewards."
    };
  }

  // AI Price Forecast / Mandi Intelligence
  if (
    t.includes('forecast') || 
    t.includes('prediction') || 
    t.includes('intelligence') || 
    t.includes('trend') || 
    t.includes('ಮುನ್ಸೂಚನೆ') || 
    t.includes('ಪೂರ್ವಾನುಮಾನ') || 
    t.includes('पूर्वानुमान')
  ) {
    return {
      type: 'NAVIGATION',
      tab: 'INTELLIGENCE',
      feedbackSpeech: language === 'kn'
        ? "AI ಬೆಲೆ ಮುನ್ಸೂಚನೆ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್ ತೆರೆಯಲಾಗುತ್ತಿದೆ."
        : language === 'hi'
        ? "एआई भाव पूर्वानुमान खोला जा रहा है।"
        : "Opening AI Price Forecast & Market Intelligence.",
      phoneticSpeech: language === 'kn'
        ? "AI bele munsoochane dashboard thereyalaaguthadhe."
        : language === 'hi'
        ? "AI bhav poorvanumaan dashboard khola jaa raha hai."
        : "Opening AI Price Forecast & Market Intelligence."
    };
  }

  // Transactions / Digital Bills / Invoices / Reports
  if (
    t.includes('bill') || 
    t.includes('invoice') || 
    t.includes('receipt') || 
    t.includes('transaction') || 
    t.includes('transactions') || 
    t.includes('report') || 
    t.includes('ledger') || 
    t.includes('ಬಿಲ್') || 
    t.includes('ವಹಿವಾಟು') || 
    t.includes('ರಸೀದಿ') || 
    t.includes('ವರದಿ') || 
    t.includes('बिल') || 
    t.includes('रसीद') || 
    t.includes('लेनदेन') || 
    t.includes('बहीखाता') ||
    t.includes('లావాదేవీ') ||
    t.includes('రసీదు') ||
    t.includes('பில்') ||
    t.includes('பரிவர்த்தனை')
  ) {
    return {
      type: 'NAVIGATION',
      tab: 'TRANSACTIONS',
      feedbackSpeech: language === 'kn'
        ? "ವಹಿವಾಟು ಹಾಗೂ ಸ್ವಯಂಚಾಲಿತ ಡಿಜಿಟಲ್ ಬಿಲ್‌ಗಳ ವಿಭಾಗವನ್ನು ತೆರೆಯಲಾಗುತ್ತಿದೆ. ನಿಮ್ಮ ಎಲ್ಲಾ ಮಾರಾಟ ರಸೀದಿಗಳು ಇಲ್ಲಿವೆ."
        : language === 'hi'
        ? "लेनदेन और स्वचालित डिजिटल बिल बहीखाता खोला जा रहा है। आपके सभी बिक्री बिल यहाँ उपलब्ध हैं।"
        : "Opening your automated invoices and transaction ledger. All your official crop sale receipts and settlement bills are recorded here.",
      phoneticSpeech: language === 'kn'
        ? "Vahivaatu haagu swayamchalitha digital billgala vibhaagavannu thereyalaaguthadhe. Nimma ella maarata raseedhigalu illive."
        : language === 'hi'
        ? "Len den aur swachalit digital bill bahi khaata khola jaa raha hai. Aapke sabhi bikri bill yahan uplabdh hain."
        : "Opening your automated invoices and transaction ledger."
    };
  }

  // 2. Action Commands
  // List New Crop Produce
  if (
    t.includes('list crop') || 
    t.includes('sell crop') || 
    t.includes('sell wheat') || 
    t.includes('sell paddy') || 
    t.includes('sell onion') || 
    t.includes('new crop') || 
    t.includes('add produce') || 
    t.includes('ಹೊಸ ಬೆಳೆ') || 
    t.includes('ಬೆಳೆ ಸೇರಿಸಿ') || 
    t.includes('ಬೆಳೆ ಮಾರಾಟ') || 
    t.includes('ಫಸಲ್ ಬೇಚನಾ') || 
    t.includes('नई फसल') || 
    t.includes('फसल दर्ज') ||
    t.includes('పంట అమ్మకం')
  ) {
    return {
      type: 'ACTION',
      action: 'OPEN_LISTING_MODAL',
      feedbackSpeech: language === 'kn'
        ? "ಹೊಸ ಬೆಳೆ ನೋಂದಣಿ ಫಾರ್ಮ್ ತೆರೆಯಲಾಗಿದೆ. ನಿಮ್ಮ ಬೆಳೆ ಹೆಸರು ಮತ್ತು ನಿರೀಕ್ಷಿತ ಬೆಲೆ ನಮೂದಿಸಿ."
        : language === 'hi'
        ? "नई फसल दर्ज करने का फॉर्म खोला जा रहा है। फसल का नाम और भाव भरें।"
        : "Opening the crop listing form. Please enter your crop name, quantity, and reserve price.",
      phoneticSpeech: language === 'kn'
        ? "Hosa bele nondani form thereyalaagidhe. Nimma bele hesaru mathu nireekshitha bele namoodisi."
        : language === 'hi'
        ? "Nayi fasal darj karne ka form khola jaa raha hai. Fasal ka naam aur bhav bharein."
        : "Opening the crop listing form. Please enter your crop name, quantity, and reserve price."
    };
  }

  // Register / Login
  if (
    t.includes('register') || 
    t.includes('login') || 
    t.includes('profile') || 
    t.includes('sign up') || 
    t.includes('account') || 
    t.includes('ನೋಂದಣಿ') || 
    t.includes('ಖಾತೆ') || 
    t.includes('पंजीकरण') || 
    t.includes('खाता')
  ) {
    return {
      type: 'ACTION',
      action: 'OPEN_AUTH_MODAL',
      feedbackSpeech: language === 'kn'
        ? "ಉಚಿತ ರೈತ ನೋಂದಣಿ ಪುಟವನ್ನು ತೆರೆಯಲಾಗುತ್ತಿದೆ. ನಿಮ್ಮ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ ನಮೂದಿಸಿ."
        : language === 'hi'
        ? "मुफ्त किसान पंजीकरण फॉर्म खोला जा रहा है।"
        : "Opening free farmer registration for you.",
      phoneticSpeech: language === 'kn'
        ? "Uchitha raitha nondani putavannu thereyalaaguthadhe. Nimma mobile number namoodisi."
        : language === 'hi'
        ? "Muft kisan panjikaran form khola jaa raha hai."
        : "Opening free farmer registration for you."
    };
  }

  // Explain Current Page / What to do here?
  if (
    t.includes('explain page') || 
    t.includes('guide me') || 
    t.includes('help me') || 
    t.includes('what to do') || 
    t.includes('where to click') || 
    t.includes('ಇಲ್ಲಿ ಏನು ಮಾಡಬೇಕು') || 
    t.includes('ವಿವರಿಸಿ') || 
    t.includes('ಮಾರ್ಗದರ್ಶನ') || 
    t.includes('यह क्या है') || 
    t.includes('मदद करो') || 
    t.includes('मार्गदर्शन')
  ) {
    return {
      type: 'ACTION',
      action: 'EXPLAIN_CURRENT_PAGE',
      feedbackSpeech: null // Handled dynamically based on activeTab
    };
  }

  // Tutorial / Learn how to use AgriMitra
  if (
    t.includes('tutorial') || 
    t.includes('learn') || 
    t.includes('how to use') || 
    t.includes('tour') || 
    t.includes('guide') || 
    t.includes('ಕಲಿಸು') || 
    t.includes('ಹೇಗೆ ಬಳಸುವುದು') || 
    t.includes('ತಿಳಿಸಿಕೊಡು') || 
    t.includes('सीखना है') || 
    t.includes('कैसे चलाएं')
  ) {
    return {
      type: 'ACTION',
      action: 'OPEN_TUTORIAL',
      feedbackSpeech: language === 'kn'
        ? "ರೈತ ಮಿತ್ರರಿಗೆ ಹಂತ-ಹಂತದ ಆಡಿಯೋ ಮಾರ್ಗದರ್ಶನ ಆರಂಭಿಸಲಾಗುತ್ತಿದೆ."
        : language === 'hi'
        ? "चरण-दर-चरण ऑडियो ट्यूटोरियल शुरू किया जा रहा है।"
        : "Starting the interactive voice tutorial for you.",
      phoneticSpeech: language === 'kn'
        ? "Raitha mithrarige hanta hantadha audio maargadarshana aarambhisalaaguthadhe."
        : language === 'hi'
        ? "Charan dar charan audio tutorial shuru kiya jaa raha hai."
        : "Starting the interactive voice tutorial for you."
    };
  }

  // Language Change via Voice
  if (t.includes('kannada') || t.includes('ಕನ್ನಡ') || t.includes('kannadaದಲ್ಲಿ')) {
    return {
      type: 'SET_LANGUAGE',
      lang: 'kn',
      feedbackSpeech: "ಭಾಷೆಯನ್ನು ಕನ್ನಡಕ್ಕೆ ಬದಲಾಯಿಸಲಾಗಿದೆ. ನಾನು ನಿಮ್ಮ ಅಗ್ರಿಮಿತ್ರ ಕೃಷಿ ಸಹಾಯಕ. ಏನು ಸಹಾಯ ಬೇಕು?",
      phoneticSpeech: "Bhaasheyannu Kannadakke badhalaayisalaagidhe. Naanu nimma AgriMitra krishi sahaayaka. Yenu sahaaya beku?"
    };
  }
  if (t.includes('hindi') || t.includes('हिंदी') || t.includes('hindi mein')) {
    return {
      type: 'SET_LANGUAGE',
      lang: 'hi',
      feedbackSpeech: "भाषा हिंदी चुनी गई है। मैं आपका एग्रीमित्र कृषि सहायक हूँ। मैं आपकी क्या मदद करूँ?",
      phoneticSpeech: "Bhasha Hindi chuni gayi hai. Main aapka AgriMitra krishi sahayak hoon. Main aapki kya madad karoon?"
    };
  }
  if (t.includes('english') || t.includes('in english')) {
    return {
      type: 'SET_LANGUAGE',
      lang: 'en',
      feedbackSpeech: "Switched to English. I am AgriMitra AI, your personal farming guide.",
      phoneticSpeech: "Switched to English. I am AgriMitra AI, your personal farming guide."
    };
  }

  return null;
};

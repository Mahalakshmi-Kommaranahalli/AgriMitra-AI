// All 22 Constitutionally Scheduled Indian Languages + English
// English as Primary (1st), Kannada as 2nd, followed by all major Indian scheduled languages
export const SCHEDULED_LANGUAGES = [
  { code: 'en', speechCode: 'en-IN', name: 'English', native: 'English', region: 'Pan-India / International', greeting: 'Welcome to AgriMitra AI!' },
  { code: 'kn', speechCode: 'kn-IN', name: 'Kannada', native: 'ಕನ್ನಡ', region: 'Karnataka (ಕರ್ನಾಟಕ)', greeting: 'ರೈತ ಮಿತ್ರರಿಗೆ ಆತ್ಮೀಯ ಸ್ವಾಗತ!' },
  { code: 'hi', speechCode: 'hi-IN', name: 'Hindi', native: 'हिन्दी', region: 'North/Central India', greeting: 'नमस्ते किसान भाई!' },
  { code: 'te', speechCode: 'te-IN', name: 'Telugu', native: 'తెలుగు', region: 'Andhra Pradesh, Telangana', greeting: 'రైతు సోదరులకు నమస్కారం!' },
  { code: 'ta', speechCode: 'ta-IN', name: 'Tamil', native: 'தமிழ்', region: 'Tamil Nadu', greeting: 'வணக்கம் விவசாய நண்பரே!' },
  { code: 'mr', speechCode: 'mr-IN', name: 'Marathi', native: 'मराठी', region: 'Maharashtra', greeting: 'नमस्कार शेतकरी बंधूंनो!' },
  { code: 'bn', speechCode: 'bn-IN', name: 'Bengali', native: 'বাংলা', region: 'West Bengal, Tripura', greeting: 'নমস্কার কৃষক ভাই!' },
  { code: 'gu', speechCode: 'gu-IN', name: 'Gujarati', native: 'ગુજરાતી', region: 'Gujarat', greeting: 'નમસ્તે ખેડૂત મિત્ર!' },
  { code: 'ml', speechCode: 'ml-IN', name: 'Malayalam', native: 'മലയാളം', region: 'Kerala', greeting: 'നമസ്കാരം കർഷಕ സുഹൃത്തേ!' },
  { code: 'pa', speechCode: 'pa-IN', name: 'Punjabi', native: 'ਪੰਜਾਬੀ', region: 'Punjab, Haryana', greeting: 'ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ ਕਿਸਾਨ ਵੀਰੋ!' },
  { code: 'ur', speechCode: 'ur-IN', name: 'Urdu', native: 'اردو', region: 'Pan-India', greeting: 'خوش آمدید کسان بھائی!' },
  { code: 'or', speechCode: 'or-IN', name: 'Odia', native: 'ଓଡ଼ିଆ', region: 'Odisha', greeting: 'ନମସ୍କାର କୃଷକ ଭାଇ!' },
  { code: 'as', speechCode: 'as-IN', name: 'Assamese', native: 'অসমীয়া', region: 'Assam', greeting: 'নমস্কাৰ কৃষক ভাই!' },
  { code: 'mai', speechCode: 'hi-IN', name: 'Maithili', native: 'मैथिली', region: 'Bihar, Jharkhand', greeting: 'प्रणाम किसान भैया!' },
  { code: 'sat', speechCode: 'hi-IN', name: 'Santali', native: 'ᱥᱟᱱᱛᱟᱲᱤ', region: 'Jharkhand, West Bengal, Odisha', greeting: 'ᱡᱚᱦᱟᱨ ᱪᱟᄉᱤ ᱵᱚᱭᱦᱟ!' },
  { code: 'ks', speechCode: 'ur-IN', name: 'Kashmiri', native: 'کٲشُر', region: 'Jammu & Kashmir', greeting: 'سلام کسان بھایا!' },
  { code: 'ne', speechCode: 'ne-NP', name: 'Nepali', native: 'नेपाली', region: 'Sikkim, West Bengal', greeting: 'नमस्ते किसान मित्र!' },
  { code: 'kok', speechCode: 'mr-IN', name: 'Konkani', native: 'कोंಕणी', region: 'Goa, Coastal Karnataka', greeting: 'नमस्कार शेतकार भावांनो!' },
  { code: 'sd', speechCode: 'hi-IN', name: 'Sindhi', native: 'سنڌي / सिन्धी', region: 'Gujarat, Rajasthan, Maharashtra', greeting: 'سلام هارين ڀائر!' },
  { code: 'doi', speechCode: 'hi-IN', name: 'Dogri', native: 'डोगरी', region: 'Jammu', greeting: 'नमस्ते किसान भरावा!' },
  { code: 'mni', speechCode: 'bn-IN', name: 'Manipuri', native: 'মৈতৈলোন্', region: 'Manipur', greeting: 'খুরুমজরি লৌমী ইচিন-ইনাও!' },
  { code: 'brx', speechCode: 'as-IN', name: 'Bodo', native: 'बड़ो', region: 'Assam, Bodoland', greeting: 'खुसुमनाय आबादारी बिदा-फंबाय!' },
  { code: 'sa', speechCode: 'hi-IN', name: 'Sanskrit', native: 'संस्कृतम्', region: 'Pan-India', greeting: 'नमो नमः कृषक बन्धो!' }
];

export const getLanguageByCode = (code) => {
  return SCHEDULED_LANGUAGES.find(lang => lang.code === code) || SCHEDULED_LANGUAGES[0];
};

import React, { useState, useEffect } from 'react';
import { 
  X, 
  Volume2, 
  VolumeX, 
  ChevronRight, 
  ChevronLeft, 
  Play, 
  CheckCircle2, 
  HelpCircle,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { FARMER_TUTORIAL_STEPS } from '../../services/voiceGuideService';
import { aiVoiceService } from '../../services/aiVoiceService';

export const VoiceTutorialModal = ({ isOpen, onClose, onExecuteAction }) => {
  const { currentLanguage, langObj } = useApp();
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);

  const step = FARMER_TUTORIAL_STEPS[currentStepIndex] || FARMER_TUTORIAL_STEPS[0];
  const totalSteps = FARMER_TUTORIAL_STEPS.length;

  // Spoken voice text for this step
  const getAudioPromptForStep = (stepObj) => {
    if (!stepObj) return '';
    const prompts = stepObj.voicePrompt || {};
    return prompts[currentLanguage] || prompts.en || stepObj.description[currentLanguage] || stepObj.description.en || '';
  };

  const playStepAudio = (stepObj = step) => {
    const audioText = getAudioPromptForStep(stepObj);
    if (!audioText) return;

    const phoneticText = (stepObj.phoneticPrompt && stepObj.phoneticPrompt[currentLanguage])
      || (stepObj.phoneticPrompt && stepObj.phoneticPrompt.en)
      || null;

    aiVoiceService.stopSpeaking();
    setIsPlayingAudio(true);

    aiVoiceService.speakText(audioText, langObj.speechCode, () => {
      setIsPlayingAudio(false);
    }, phoneticText);
  };

  // Play audio when modal opens or step changes
  useEffect(() => {
    if (isOpen) {
      playStepAudio(step);
    } else {
      aiVoiceService.stopSpeaking();
      setIsPlayingAudio(false);
    }
  }, [isOpen, currentStepIndex]);

  const handleNext = () => {
    if (currentStepIndex < totalSteps - 1) {
      setCurrentStepIndex(prev => prev + 1);
    } else {
      handleClose();
    }
  };

  const handlePrev = () => {
    if (currentStepIndex > 0) {
      setCurrentStepIndex(prev => prev - 1);
    }
  };

  const handleClose = () => {
    aiVoiceService.stopSpeaking();
    setIsPlayingAudio(false);
    onClose();
  };

  const handleStepAction = () => {
    if (onExecuteAction && step.actionType) {
      handleClose();
      onExecuteAction(step.actionType);
    }
  };

  if (!isOpen) return null;

  const titleText = step.title[currentLanguage] || step.title.en;
  const descText = step.description[currentLanguage] || step.description.en;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="bg-white rounded-3xl shadow-2xl max-w-lg w-full overflow-hidden border border-emerald-900/20 flex flex-col max-h-[92vh] animate-in zoom-in-95 duration-150"
        role="dialog"
        aria-modal="true"
      >
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-emerald-800 via-emerald-700 to-green-700 text-white p-4 sm:p-5 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-2xl bg-white/10 flex items-center justify-center text-2xl shadow-inner border border-white/20">
              🌾
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-black text-base tracking-wide">
                  {currentLanguage === 'kn' ? 'ಕಿಸಾನ್ ಆಡಿಯೋ ಗೈಡ್' : currentLanguage === 'hi' ? 'किसान आवाज गाइड' : 'Kisan Voice Assistant Tour'}
                </h3>
                <span className="text-[10px] font-bold bg-amber-400 text-amber-950 px-2 py-0.5 rounded-full uppercase tracking-wider">
                  Step {currentStepIndex + 1}/{totalSteps}
                </span>
              </div>
              <p className="text-xs text-emerald-100 font-medium">
                {currentLanguage === 'kn' ? 'ಮೊಬೈಲ್ ತಿಳಿಯದಿದ್ದರೂ ಧ್ವನಿ ಮೂಲಕ ಸುಲಭವಾಗಿ ಬಳಸಿ' : 'Simple step-by-step guidance in your language'}
              </p>
            </div>
          </div>

          <button
            onClick={handleClose}
            className="p-2 text-white/80 hover:text-white hover:bg-white/10 rounded-2xl transition-colors cursor-pointer"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Step Progress Indicators */}
        <div className="flex items-center justify-between px-5 pt-4 bg-slate-50 border-b border-slate-100 pb-3">
          {FARMER_TUTORIAL_STEPS.map((s, idx) => (
            <button
              key={s.stepNumber}
              onClick={() => setCurrentStepIndex(idx)}
              className={`flex-1 mx-1 h-2 rounded-full transition-all duration-300 ${
                idx === currentStepIndex
                  ? 'bg-emerald-600 ring-2 ring-emerald-300'
                  : idx < currentStepIndex
                  ? 'bg-emerald-400'
                  : 'bg-slate-200'
              }`}
              title={`Step ${idx + 1}`}
            />
          ))}
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-4">
          
          {/* Visual Step Card */}
          <div className="bg-gradient-to-br from-emerald-50 via-green-50 to-amber-50/40 p-5 rounded-3xl border border-emerald-100 text-center relative overflow-hidden shadow-inner">
            <div className="text-5xl mb-3 animate-bounce [animation-duration:2s]">
              {step.icon}
            </div>

            <h4 className="text-lg font-black text-emerald-950 mb-2">
              {titleText}
            </h4>

            <p className="text-slate-700 text-sm leading-relaxed font-medium">
              {descText}
            </p>

            {/* Audio Voice Speaking Bar */}
            <div className="mt-4 pt-4 border-t border-emerald-200/60 flex items-center justify-center gap-2">
              <button
                onClick={() => playStepAudio(step)}
                className={`px-4 py-2 rounded-full font-bold text-xs flex items-center gap-2 shadow-sm transition-all cursor-pointer ${
                  isPlayingAudio
                    ? 'bg-amber-500 text-white animate-pulse'
                    : 'bg-white hover:bg-emerald-100 text-emerald-900 border border-emerald-300'
                }`}
              >
                {isPlayingAudio ? (
                  <>
                    <Volume2 className="w-4 h-4 animate-bounce" />
                    <span>
                      {currentLanguage === 'kn' ? 'ಧ್ವನಿ ಪ್ಲೇ ಆಗುತ್ತಿದೆ...' : 'Speaking now...'}
                    </span>
                  </>
                ) : (
                  <>
                    <Volume2 className="w-4 h-4 text-emerald-700" />
                    <span>
                      {currentLanguage === 'kn' ? 'ಮತ್ತೆ ಕೇಳಿ (Listen Again)' : 'Listen to Audio Guide'}
                    </span>
                  </>
                )}
              </button>

              {isPlayingAudio && (
                <button
                  onClick={() => {
                    aiVoiceService.stopSpeaking();
                    setIsPlayingAudio(false);
                  }}
                  className="p-2 bg-white text-slate-600 hover:text-rose-600 rounded-full border border-slate-200 text-xs shadow-xs"
                  title="Stop audio"
                >
                  <VolumeX className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Interactive Try Button */}
          {step.actionType && (
            <div className="p-4 bg-emerald-900/5 rounded-2xl border border-emerald-200/80 flex items-center justify-between gap-3">
              <div>
                <p className="text-xs font-bold text-emerald-950">
                  {currentLanguage === 'kn' ? 'ಈಗಲೇ ಈ ಹಂತವನ್ನು ಪ್ರಯತ್ನಿಸಿ:' : 'Want to try this right now?'}
                </p>
                <p className="text-[11px] text-slate-500">
                  {currentLanguage === 'kn' ? 'ಕ್ಲಿಕ್ ಮಾಡಿದರೆ ನೇರವಾಗಿ ಈ ಪುಟ ತೆರೆಯುತ್ತದೆ' : 'One click takes you to this section'}
                </p>
              </div>

              <button
                onClick={handleStepAction}
                className="px-4 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl font-bold text-xs flex items-center gap-1.5 shadow-sm transition-all shrink-0 cursor-pointer hover:scale-102"
              >
                <span>{step.actionLabel}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          {/* Friendly Farmer Reassurance */}
          <div className="text-center text-[11px] text-slate-500 font-medium">
            💡 {currentLanguage === 'kn' 
              ? 'ನೆನಪಿಡಿ: ಅಗ್ರಿಮಿತ್ರದಲ್ಲಿ ರೈತರಿಗೆ ಯಾವುದೇ ಶುಲ್ಕವಿಲ್ಲ, ದಲ್ಲಾಳಿ ಕಮಿಷನ್ ೦%!' 
              : 'Remember: AgriMitra is 100% free for farmers with 0% broker commission.'}
          </div>

        </div>

        {/* Modal Footer Controls */}
        <div className="bg-slate-50 border-t border-slate-200 p-4 flex items-center justify-between">
          <button
            onClick={handlePrev}
            disabled={currentStepIndex === 0}
            className="px-4 py-2 rounded-xl border border-slate-300 font-bold text-xs text-slate-700 hover:bg-slate-100 disabled:opacity-30 disabled:pointer-events-none flex items-center gap-1 transition-all cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>{currentLanguage === 'kn' ? 'ಹಿಂದಿನದು' : 'Previous'}</span>
          </button>

          <div className="text-xs font-bold text-slate-500">
            {currentStepIndex + 1} / {totalSteps}
          </div>

          <button
            onClick={handleNext}
            className="px-5 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs flex items-center gap-1.5 shadow-md transition-all cursor-pointer hover:scale-102"
          >
            <span>
              {currentStepIndex === totalSteps - 1
                ? (currentLanguage === 'kn' ? 'ಮುಗಿಸಿ' : 'Got it! Finish')
                : (currentLanguage === 'kn' ? 'ಮುಂದಿನ ಹಂತ' : 'Next Step')}
            </span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
};

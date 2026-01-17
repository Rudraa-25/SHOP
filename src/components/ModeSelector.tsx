import React from 'react';
import { useAccessibility, AccessibilityMode } from '../contexts/AccessibilityContext';
import { Eye, Hand, Brain, Ear, Sparkles } from 'lucide-react';

const modes: { id: AccessibilityMode; label: string; icon: React.ElementType; description: string; color: string }[] = [
  {
    id: 'vision',
    label: 'Vision',
    icon: Eye,
    description: 'E-paper style, large text, screen reader',
    color: 'bg-mode-vision'
  },
  {
    id: 'motor',
    label: 'Motor',
    icon: Hand,
    description: 'Large buttons, voice control ready',
    color: 'bg-mode-motor'
  },
  {
    id: 'cognitive',
    label: 'Cognitive',
    icon: Brain,
    description: 'Simplified layout, clear labels',
    color: 'bg-mode-cognitive'
  },
  {
    id: 'hearing',
    label: 'Hearing',
    icon: Ear,
    description: 'Visual alerts, vibration feedback',
    color: 'bg-mode-hearing'
  },
  {
    id: 'standard',
    label: 'Standard',
    icon: Sparkles,
    description: 'Default experience with full features',
    color: 'bg-mode-standard'
  },
];

export function ModeSelector() {
  const { mode, setMode, playFeedbackSound } = useAccessibility();

  const isEpaper = mode === 'vision';
  const isHearing = mode === 'hearing';

  const handleModeChange = (newMode: AccessibilityMode) => {
    // Vibrate when switching modes
    if ('vibrate' in navigator) {
      navigator.vibrate([30, 20, 30]);
    }
    setMode(newMode);

    // Play sound if switching TO hearing or cognitive, or FROM it (transition feedback)
    // Here we just play a neutral sound as feedback for the click itself if active
    if (newMode === 'hearing' || newMode === 'cognitive' || mode === 'hearing' || mode === 'cognitive') {
      // We need a small timeout to ensure the state update might have processed or just play directly
      // Actually playFeedbackSound checks the CURRENT mode, so we might need to bypass it or invoke it after render.
      // But wait, playFeedbackSound checks `mode` from closure. 
      // Simpler: just play a sound here using the context.
      setTimeout(() => playFeedbackSound('neutral'), 100);
    }
  };

  return (
    <section
      aria-labelledby="mode-selector-heading"
      className="px-5 py-6"
    >
      <h2
        id="mode-selector-heading"
        className={`font-bold text-foreground mb-4 ${isEpaper ? 'text-2xl' : 'text-xl'}`}
      >
        Choose Your Mode
      </h2>

      <div
        role="radiogroup"
        aria-label="Accessibility mode selection"
        className="space-y-3"
      >
        {modes.map((m) => {
          const Icon = m.icon;
          const isSelected = mode === m.id;

          return (
            <button
              key={m.id}
              role="radio"
              aria-checked={isSelected}
              aria-describedby={`${m.id}-description`}
              onClick={() => handleModeChange(m.id)}
              className={`
                w-full flex items-center gap-4 p-4 rounded-xl border-2 transition-all
                touch-target-large
                ${isSelected
                  ? isEpaper
                    ? 'border-foreground bg-foreground text-background'
                    : isHearing
                      ? 'border-mode-hearing bg-mode-hearing/10 shadow-lg'
                      : 'border-primary bg-primary/10 shadow-lg'
                  : isEpaper
                    ? 'border-foreground bg-background hover:bg-foreground/5'
                    : 'border-border bg-card hover:border-primary/50 hover:bg-muted'
                }
                focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2
                active:scale-[0.98]
              `}
            >
              <div
                className={`
                  w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0
                  ${isSelected && isEpaper ? 'bg-background' : m.color}
                  ${isSelected && isEpaper ? 'text-foreground' : 'text-white'}
                `}
                aria-hidden="true"
              >
                <Icon className="w-7 h-7" strokeWidth={2.5} />
              </div>

              <div className="flex-1 text-left">
                <span className={`text-lg font-semibold block ${isSelected && isEpaper ? 'text-background' : 'text-foreground'}`}>
                  {m.label} Mode
                </span>
                <span
                  id={`${m.id}-description`}
                  className={`text-sm ${isSelected && isEpaper ? 'text-background/80' : 'text-muted-foreground'}`}
                >
                  {m.description}
                </span>
              </div>

              {isSelected && (
                <div
                  className={`
                    w-6 h-6 rounded-full flex items-center justify-center
                    ${isEpaper ? 'bg-background' : 'bg-primary'}
                  `}
                  aria-hidden="true"
                >
                  <svg
                    className={`w-4 h-4 ${isEpaper ? 'text-foreground' : 'text-primary-foreground'}`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              )}
            </button>
          );
        })}
      </div>
    </section>
  );
}

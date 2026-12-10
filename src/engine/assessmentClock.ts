import type { AssessmentMode } from '../types';

export function countdownSeconds(mode: AssessmentMode, questionCount: number) {
  return (mode === 'cepat' ? 5 : mode === 'komprehensif' ? 30 : questionCount) * 60;
}

export function readAssessmentClock(startedAtMs: number, nowMs: number, limitSeconds: number | null) {
  const elapsed = Math.max(0, Math.floor((nowMs - startedAtMs) / 1000));
  return {
    elapsedSeconds: limitSeconds === null ? elapsed : Math.min(limitSeconds, elapsed),
    remainingSeconds: limitSeconds === null ? null : Math.max(0, limitSeconds - elapsed),
    expired: limitSeconds !== null && elapsed >= limitSeconds,
  };
}

export function formatTimer(seconds: number) {
  return [Math.floor(seconds / 60), seconds % 60].map(n => String(n).padStart(2, '0')).join(':');
}

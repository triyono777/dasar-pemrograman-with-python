import assert from 'node:assert/strict';
import { test } from 'node:test';
import { countdownSeconds, formatTimer, readAssessmentClock } from './assessmentClock';

test('batas waktu mengikuti jenis asesmen dan jumlah soal fokus', () => {
  assert.equal(countdownSeconds('cepat', 6), 300);
  assert.equal(countdownSeconds('komprehensif', 26), 1800);
  assert.equal(countdownSeconds('modul', 12), 720);
});

test('waktu berjalan naik tanpa kedaluwarsa', () => {
  assert.deepEqual(readAssessmentClock(1000, 1000, null), { elapsedSeconds: 0, remainingSeconds: null, expired: false });
  assert.deepEqual(readAssessmentClock(1000, 601000, null), { elapsedSeconds: 600, remainingSeconds: null, expired: false });
});

test('waktu mundur berakhir tepat di batas dan tak negatif setelah tab tertunda', () => {
  assert.deepEqual(readAssessmentClock(1000, 300999, 300), { elapsedSeconds: 299, remainingSeconds: 1, expired: false });
  assert.deepEqual(readAssessmentClock(1000, 301000, 300), { elapsedSeconds: 300, remainingSeconds: 0, expired: true });
  assert.deepEqual(readAssessmentClock(1000, 999000, 300), { elapsedSeconds: 300, remainingSeconds: 0, expired: true });
  assert.equal(formatTimer(4680), '78:00');
});

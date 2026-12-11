import test from 'node:test';
import assert from 'node:assert/strict';
import { createInitialProgressState } from '../data/badgesAndPeers';
import {
  buildProfileShareText,
  buildProfileShareUrl,
  buildSharedProfilePayload,
  decodeSharedProfilePayload,
  encodeSharedProfilePayload,
  validateProfileInput,
  readSharedProfileHash,
  renderProfileCardPng,
} from './profileShare';

test('validateProfileInput enforces required profile fields and email format', () => {
  const valid = {
    name: 'Triyono Pratama',
    nim: '24060120140099',
    kelas: 'IF-1B',
    prodi: 'Teknik Informatika',
    institusi: 'Universitas Nusantara',
    semester: 'Semester 2',
    email: 'triyono@kampus.ac.id',
    bio: 'Belajar Python dan struktur data.',
    avatarId: 'student' as const,
  };
  assert.equal(validateProfileInput(valid), null);

  assert.notEqual(validateProfileInput({ ...valid, name: 'A' }), null);
  assert.notEqual(validateProfileInput({ ...valid, nim: '12' }), null);
  assert.notEqual(validateProfileInput({ ...valid, prodi: '' }), null);
  assert.notEqual(validateProfileInput({ ...valid, email: 'bukan-email' }), null);
  assert.equal(validateProfileInput({ ...valid, email: '' }), null);
});

function fixture() {
  const state = createInitialProgressState();
  Object.assign(state.profile, {
    name: 'Nama Lengkap Fiktif', nim: 'NIM-FIKTIF-1234', kelas: 'Kelas Fiktif',
    prodi: 'Prodi Fiktif', institusi: 'Institusi Fiktif', semester: 'Semester Fiktif',
    email: 'fiktif@example.test', bio: 'Bio Fiktif', photoDataUrl: 'data:image/png;base64,FAKEPHOTO',
  });
  return state;
}

test('new URLs and summaries contain only nickname and progress', () => {
  const state = fixture();
  const payload = buildSharedProfilePayload(state, '  Bintang   Kecil  ');
  const extra = { ...state.profile, rank: 7, ...payload };
  const shareUrl = buildProfileShareUrl('https://pydasar.vercel.app/?profil=old&private=abc#ruang-belajar', extra);
  const url = new URL(shareUrl);
  assert.equal(url.search, '');
  assert.ok(url.hash.startsWith('#progres='));
  const token = url.hash.slice('#progres='.length);
  const raw = JSON.parse(Buffer.from(token, 'base64url').toString('utf8'));
  assert.deepEqual(raw, payload);
  assert.equal(raw.nickname, 'Bintang Kecil');
  assert.equal(raw.xp, state.profile.xp);
  assert.equal(raw.completedModules, 1);
  assert.equal(raw.totalStars, 3);
  assert.deepEqual(readSharedProfileHash(url.hash), payload);
  const summary = buildProfileShareText(extra, shareUrl);
  assert.match(summary, /Bintang Kecil/);
  for (const privateValue of ['Nama Lengkap Fiktif', 'NIM-FIKTIF-1234', 'Kelas Fiktif', 'Prodi Fiktif', 'Institusi Fiktif', 'Semester Fiktif', 'fiktif@example.test', 'Bio Fiktif', 'FAKEPHOTO']) {
    assert.ok(!summary.includes(privateValue));
  }
  assert.equal(state.profile.nim, 'NIM-FIKTIF-1234');
});

test('nickname defaults to a generic alias and old profile tokens are ignored', () => {
  const state = fixture();
  const payload = buildSharedProfilePayload(state, '');
  assert.equal(payload.nickname, 'Pelajar Python');
  assert.deepEqual(decodeSharedProfilePayload(encodeSharedProfilePayload(payload)), payload);
  const old = Buffer.from(JSON.stringify({ ...state.profile })).toString('base64url');
  assert.equal(decodeSharedProfilePayload(old), null);
  assert.equal(readSharedProfileHash('#ruang-belajar'), null);
  assert.equal(decodeSharedProfilePayload('invalid%%%token'), null);
});

test('PNG draws the alias and progress without personal text or photo', async (t) => {
  const state = fixture();
  const drawn: string[] = [];
  const context = new Proxy({}, {
    get: (_, key) => {
      if (key === 'fillText') return (line: string) => drawn.push(line);
      if (key === 'drawImage') return () => assert.fail('A photo must never be rendered');
      return () => {};
    },
  });
  const { document: previousDocument } = globalThis;
  const done = () => {
    if (previousDocument) globalThis.document = previousDocument;
    else Reflect.deleteProperty(globalThis, 'document');
  };
  t.after(done);
  Object.defineProperty(globalThis, 'document', { configurable: true, writable: true, value: {
    createElement: () => ({ getContext: () => context, toDataURL: () => 'data:image/png;base64,TEST' }),
  } });
  const image = await renderProfileCardPng({ ...state.profile, ...buildSharedProfilePayload(state, 'Bintang Kecil') });
  assert.match(image, /^data:image\/png/);
  assert.ok(drawn.includes('Bintang Kecil'));
  assert.ok(drawn.some(line => line.includes('XP')));
  assert.doesNotMatch(drawn.join(' '), /NIM|Fiktif|FAKEPHOTO/);
});

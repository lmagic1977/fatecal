import assert from 'node:assert/strict';
import { pagePilot, PILOTS, pilotHref, isPilot, isStage, trackPilot, enterPilot, pilotStage, takeRegistrationPilot, currentPilot } from '../lib/growthPilot';

assert.deepEqual([pagePilot('es'), pagePilot('es','goat'), pagePilot('pt','dog'), pagePilot('pt','dragon')], [...PILOTS]);
for (const lang of ['en','zh','pt','es']) {
  for (const slug of [undefined,'rat','ox','tiger','rabbit','dragon','snake','horse','goat','monkey','rooster','dog','pig']) {
    const expected = (lang === 'es' && (!slug || slug === 'goat')) || (lang === 'pt' && (slug === 'dog' || slug === 'dragon'));
    assert.equal(!!pagePilot(lang,slug),expected);
  }
}
assert.equal(pilotHref('es', 'es-goat'), '/es/?fc_pilot=es-goat#peek');
assert.equal(pilotHref('pt', 'pt-dog'), '/pt/?fc_pilot=pt-dog#peek');
assert.equal(isPilot('es-hub'), true);
assert.equal(isPilot('../secret'), false);
assert.equal(isStage('signup'), false);
assert.equal(isStage('read'), true);
const storage = new Map<string,string>();
const calls: RequestInit[] = [];
Object.defineProperty(globalThis,'window',{value:{location:{hostname:'fatecal.com'}},configurable:true});
Object.defineProperty(globalThis,'navigator',{value:{doNotTrack:'0',globalPrivacyControl:false},configurable:true});
Object.defineProperty(globalThis,'sessionStorage',{value:{getItem:(k:string)=>storage.get(k)??null,setItem:(k:string,v:string)=>storage.set(k,v),removeItem:(k:string)=>storage.delete(k)},configurable:true});
globalThis.fetch = (async (_: RequestInfo|URL, init?: RequestInit) => { calls.push(init!); return new Response(null,{status:204}); }) as typeof fetch;
trackPilot('es-hub','view'); trackPilot('es-hub','view');
trackPilot('es-hub','click');
enterPilot('es-hub'); pilotStage('read'); pilotStage('read'); pilotStage('save');
assert.equal(calls.length,4);
assert.deepEqual(calls.map(r=>JSON.parse(r.body as string)), ['view','click','read','save'].map(stage=>({pilot:'es-hub',stage})));
assert.ok(calls.every(r => r.credentials==='omit' && r.referrerPolicy==='no-referrer'));
assert.equal(takeRegistrationPilot(),'es-hub');
assert.equal(takeRegistrationPilot(),null);
enterPilot('pt-dog');
assert.equal(takeRegistrationPilot(),null,'no reading, no attribution');
Object.defineProperty(globalThis,'navigator',{value:{globalPrivacyControl:true},configurable:true});
trackPilot('pt-dog','view'); enterPilot('pt-dog'); pilotStage('read');
assert.equal(currentPilot(),null); assert.equal(calls.length,4);
Object.defineProperty(globalThis,'navigator',{value:{doNotTrack:'0'},configurable:true});
Object.defineProperty(globalThis,'window',{value:{location:{hostname:'localhost'}},configurable:true});
enterPilot('pt-dragon'); assert.equal(currentPilot(),'pt-dragon'); pilotStage('read');
assert.equal(takeRegistrationPilot(),null); assert.equal(calls.length,4,'preview never counts');
console.log('growth pilot scope, anonymous payload, privacy opt-out, repeat guard and preview isolation passed');

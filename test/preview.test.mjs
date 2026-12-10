import { readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { preview } from '../src/index.mjs';
const fixture=JSON.parse(readFileSync(new URL('../fixtures/example.json',import.meta.url),'utf8'));
test('CLI fixture returns an advisory preview', () => {
  const result=JSON.parse(execFileSync(process.execPath,['cli.mjs','fixtures/example.json'],{encoding:'utf8'}));
  assert.equal(result.ok,true); assert.equal(result.mode,'preview');
});
test('rejects extra, missing and wrong-typed fields', () => {
  const key=Object.keys(fixture)[0];
  const missing={...fixture}; delete missing[key];
  for (const v of [null,[],missing,{...fixture,secret:'not accepted'},{...fixture,[key]:null}]) assert.equal(preview(v).reason,'invalid_input');
});
test('offer_expired',() => assert.deepEqual(preview({...fixture,now:180}),{ok:false,mode:'preview',reason:'offer_expired'}));

test('no resource allocation on invalid quantity, mismatch or same party', () => {
  assert.equal(preview({...fixture,requestedUnits:101}).reason,'quantity_unavailable');
  assert.equal(preview({...fixture,requestedUnits:0}).reason,'quantity_unavailable');
  assert.equal(preview({...fixture,requestedKind:'compute'}).reason,'different_offer');
  assert.equal(preview({...fixture,consumer:fixture.provider}).reason,'self_match');
});
test('deterministic and no input mutation', () => {
  const input=Object.freeze({...fixture});
  assert.deepEqual(preview(input),preview(fixture));
  assert.deepEqual(preview(input).result,{offerId:'offer-1',requestId:'req-1',kind:'storage',units:40});
});

test('schema agrees with starter on fixture and rejects trailing newline in an identifier', () => {
  const s=JSON.parse(readFileSync(new URL('../schema/input.schema.json',import.meta.url),'utf8'));
  assert.deepEqual(s.required,Object.keys(fixture));
  const key=s.required[0];
  const bad=fixture[key]+String.fromCharCode(10);
  assert.equal(new RegExp(s.properties[key].pattern).test(bad),false);
  assert.equal(preview({...fixture,[key]:bad}).reason,'invalid_input');
});

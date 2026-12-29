import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createAiBudget } from './ai-budget.server.ts';
test('rechaza identidad de desarrollo y anónima', () => {
  const b = createAiBudget(() => 0);
  assert.equal(b.acquire(''), null); assert.equal(b.acquire('dev-user'), null);
});
test('cuota individual y reinicio temporal', () => {
  let t = 0; const b = createAiBudget(() => t);
  for (let i=0;i<6;i++) {const release=b.acquire('synthetic');assert.ok(release);release();}
  assert.equal(b.acquire('synthetic'),null);
  t=60000; assert.ok(b.acquire('synthetic'));
});
test('concurrencia máxima; liberar dos veces no aumenta capacidad',()=>{
  const b=createAiBudget(()=>0), releases=Array.from({length:4},(_,i)=>b.acquire('u'+i));
  assert.ok(releases.every(Boolean)); assert.equal(b.acquire('new'),null);
  releases[0]!(); releases[0]!(); assert.ok(b.acquire('new')); assert.equal(b.acquire('other'),null);
});
test('cuota agregada por minuto y día',()=>{
  let t=0; const b=createAiBudget(()=>t);
  for(let i=0;i<30;i++) b.acquire('u'+i)!();
  assert.equal(b.acquire('other'),null);
  for(let m=1;m<=5;m++){t=60000*m;for(let i=0;i<30;i++)b.acquire('u'+i)!();}
  t=360000;for(let i=0;i<20;i++)b.acquire('u'+i)!();
  assert.equal(b.acquire('next'),null);
  t=86400000;assert.ok(b.acquire('next'));
});

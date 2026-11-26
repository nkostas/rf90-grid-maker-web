const assert=require('node:assert/strict');const {grid,DECKS,JavaRandom}=require('./grid');
// Known Java Random output; Java's Random(0).nextInt(100) is 60.
assert.equal(new JavaRandom(0).nextInt(100),60);
const player={slot:0,name:'Blue',mp:6,check:20};const counts=[1,1,1,1];const a=grid(counts,[player],12345);
assert.deepEqual(a.map(({name,mp,check,pit})=>[name,mp,check,pit]),[['Blue',6,20,''],['Super Fast',5,30,'10'],['Ultra Fast',5,65,'12 / 22'],['Fast',4,40,'12'],['Slow',3,35,'10']]);
assert.deepEqual(a,grid(counts,[player],12345));
const b=grid([0,0,0,0],[{slot:0,name:'Blue',mp:3,check:15},{slot:1,name:'Red',mp:4,check:80},{slot:2,name:'Green',mp:3,check:10}],12345);assert.deepEqual(b.map(x=>x.name),['Red','Green','Blue']);
const all=grid([10,10,10,10],[],12345);assert.equal(all.length,40);assert.equal(new Set(all.map(x=>x.slot)).size,40);for(const [i,name] of ['Slow','Fast','Super Fast','Ultra Fast'].entries()){const key=['SLOW','FAST','SUPER_FAST','ULTRA_FAST'][i];assert.deepEqual(all.filter(x=>x.name===name).map(x=>JSON.stringify([x.mp,x.check,x.pit])).sort(),DECKS[key].map(x=>JSON.stringify(x)).sort())};for(let i=1;i<all.length;i++)assert.ok(all[i-1].mp>all[i].mp||(all[i-1].mp===all[i].mp&&all[i-1].check<=all[i].check));
console.log('PASS: Java RNG reference, fixed-seed results, MP/check order, all 40 chits without replacement.');

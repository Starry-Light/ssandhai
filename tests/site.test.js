import { folkArts, artForPhoto, folkPracticeEntries } from '../src/folk-arts.js';
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
import { bi, categories, entries, events, gallery, questions, weavingFeature, heritageGames } from '../src/content.js';
import { saaralStory } from '../src/saaral-story.js';
import { scoreAnswers } from '../src/quiz.js';
import { kayalvizhiStory, team } from '../src/community.js';

test('published editorial records have English and Tamil content', () => {
  const bilingual = value => {
    if (!value || typeof value !== 'object') return;
    if ('en' in value || 'ta' in value) {
      assert.ok(value.en?.trim(), 'English copy missing');
      assert.ok(value.ta?.trim(), 'Tamil copy missing');
    } else Object.values(value).forEach(bilingual);
  };
  [categories, entries, events, gallery, questions, saaralStory, folkArts].forEach(bilingual);
});
test('content IDs are unique and references resolve', async () => {
  const all = [...entries, saaralStory];
  assert.equal(new Set(all.map(e => e.id)).size, all.length);
  for (const e of all) {
    assert.ok(categories.some(c => c.id === e.category));
    await access('assets/' + e.art + '.svg');
  }
  for (const g of gallery) {
    await access(g.src.slice(1));
    assert.ok(g.credit.en && g.credit.ta);
    assert.ok(g.width > 0 && g.height > 0);
  }
  assert.equal(new Set(gallery.map(g => g.sourceSha256)).size, gallery.length);
});
test('the full Saaral article is preserved and distinguished from samples', () => {
  assert.equal(saaralStory.sample, false);
  assert.equal(saaralStory.sections.length, 6);
  const text = JSON.stringify(saaralStory);
  for (const name of ['Murugesan', 'Prabhakaran', 'Sengadir', 'Rakshagan', 'Lakshana', 'Rajalakshmi', 'Parthiban', 'Nadaswaram', '2004']) assert.ok(text.includes(name), name);
  assert.ok(!text.includes('canvas'));
  assert.equal(events[0].date.en, 'Date to be announced');
});
test('quiz scoring handles partial, correct and incorrect attempts', () => {
  assert.equal(scoreAnswers([], questions), 0);
  assert.equal(scoreAnswers(questions.map(q => q.answer), questions), questions.length);
  assert.equal(scoreAnswers(questions.map(q => (q.answer + 1) % q.options.length), questions), 0);
  assert.equal(scoreAnswers([questions[0].answer], questions), 1);
});
test('question answers are valid choices and explained bilingually', () => {
  for (const q of questions) {
    assert.ok(q.answer >= 0 && q.answer < q.options.length);
    assert.ok(q.explanation.en && q.explanation.ta);
  }
});
test('application renders all public pages, language switching and quiz flow', async () => {
  const listeners = {};
  const fakeElement = () => ({innerHTML:'',focus(){},classList:{remove(){},toggle(){}},setAttribute(){}});
  const app = fakeElement(), panel = fakeElement(), viewer = {...fakeElement(),open:false,addEventListener(){},close(){this.open=false},showModal(){this.open=true}};
  globalThis.document = {
    documentElement: {lang:'en'},body:{},
    querySelector(s){return s==='#app'?app:s==='#viewer'?viewer:s==='#quiz-panel'?panel:fakeElement()},
    addEventListener(name,callback){listeners[name]=callback},
  };
  globalThis.localStorage={getItem(){return null},setItem(){}};
  globalThis.location={pathname:'/'};
  globalThis.history={pushState(_a,_b,path){location.pathname=path}};
  let pop;
  globalThis.window={scrollY:0,scrollTo(){},addEventListener(_name,callback){pop=callback}};
  await import('../src/app.js');
  assert.ok(app.innerHTML.includes('Our roots.'));
  assert.ok(app.innerHTML.includes('Game by Sanjana Y'));
  assert.ok(!app.innerHTML.includes('&lt;br&gt;'));
  assert.ok(app.innerHTML.includes('<em>Still growing.</em>'));
  assert.ok(app.innerHTML.includes(heritageGames.paramapadam.url));
  location.pathname='/practice/weaving-demonstration';pop();
  assert.ok(app.innerHTML.includes('<video controls playsinline preload="metadata"'));
  assert.equal((app.innerHTML.match(/<video /g)||[]).length,8);
  assert.ok(app.innerHTML.indexOf('paavu-voiceover.mp4') < app.innerHTML.indexOf('paavu-3.mp4'));
  assert.ok(app.innerHTML.includes('Video courtesy of Kayalvizhi M. V.'));
  assert.equal((app.innerHTML.match(/Read transcript/g)||[]).length,1);
  assert.ok(app.innerHTML.includes(weavingFeature.media[0].transcript.en));
  assert.ok(app.innerHTML.includes('/assets/videos/weaving.mp4'));
  assert.ok(!app.innerHTML.includes('SAMPLE CONTENT'));
  assert.ok(!app.innerHTML.includes('autoplay'));
  location.pathname='/quiz';pop();
  assert.ok(app.innerHTML.includes(heritageGames.paramapadam.url));
  assert.ok(app.innerHTML.includes('Play Paramapadam'));
  assert.ok(app.innerHTML.includes(heritageGames.paramapadam.credit.en));
  const paths=['/about','/people','/practice','/product','/perspectives','/events','/events/saaral','/archive','/community','/quiz','/perspectives/saaral-story','/perspectives/kayalvizhi-life-journey','/practice/kolam','/missing'];
  for(const path of paths){location.pathname=path;pop();assert.ok(app.innerHTML.includes('<main'),path);assert.ok(!app.innerHTML.includes('undefined'),path);}
  location.pathname='/practice';pop();
  for(const entry of folkPracticeEntries){
    assert.ok(app.innerHTML.includes('href="/practice/'+entry.id+'"'));
    location.pathname='/practice/'+entry.id;pop();
    assert.ok(app.innerHTML.includes(entry.body[0].en));
    assert.ok(app.innerHTML.includes(gallery.find(p=>p.id===entry.photo).src));
    assert.ok(!app.innerHTML.includes('SAMPLE CONTENT'));
    location.pathname='/practice';pop();
  }
  location.pathname='/people';pop();
  for (const person of team) assert.ok(app.innerHTML.includes(person.name));
  location.pathname='/perspectives/kayalvizhi-life-journey';pop();
  assert.ok(app.innerHTML.includes('lang="en"'));
  assert.ok(app.innerHTML.includes('kayalvizhi.jpg'));
  assert.equal(kayalvizhiStory.body.length,15);
  assert.equal(kayalvizhiStory.body[0].en,'My name is Kayalvizhi M. V. I am from a small village called Podaturpet in Tiruvallur district.');
  location.pathname='/perspectives/saaral-story';pop();
  assert.ok(app.innerHTML.includes('There is no fruit without a root'));
  for(const art of folkArts){assert.ok(app.innerHTML.includes(art.brief.en));assert.ok(app.innerHTML.includes(art.photo));}
  const clickAction=(action,extra={})=>listeners.click({target:{closest(s){return s==='button'?{dataset:{action,...extra}}:null}}});
  clickAction('language');assert.equal(document.documentElement.lang,'ta');
  assert.ok(app.innerHTML.includes('கல்லூரியின் ஆன்மா'));
  for(const art of folkArts)assert.ok(app.innerHTML.includes(art.brief.ta));
  for(const entry of folkPracticeEntries){location.pathname='/practice/'+entry.id;pop();assert.ok(app.innerHTML.includes(entry.body[0].ta));assert.ok(app.innerHTML.includes(entry.title.ta));}
  location.pathname='/practice/weaving-demonstration';pop();
  assert.ok(app.innerHTML.includes('எழுத்துப்பதிவைப் படிக்க'));
  assert.ok(app.innerHTML.includes(weavingFeature.media[0].transcript.ta));
  assert.ok(!app.innerHTML.includes(weavingFeature.media[0].transcript.en));
  location.pathname='/quiz';pop();
  assert.ok(app.innerHTML.includes(heritageGames.paramapadam.credit.ta));
  clickAction('start-quiz');
  questions.forEach(q=>{clickAction('',{answer:String(q.answer)});assert.ok(panel.innerHTML.includes('quiz-feedback'));clickAction('next-question')});
  assert.ok(panel.innerHTML.includes('5 / 5'));
  clickAction('start-quiz');assert.ok(panel.innerHTML.includes('1 / 5'));
  clickAction('language');assert.equal(document.documentElement.lang,'en');
  location.pathname='/archive';pop();clickAction('',{filter:'music'});
  assert.ok(app.innerHTML.includes('3 photographs'));
  assert.ok(app.innerHTML.includes('Photo: Mallesh'));
  clickAction('',{gallery:gallery.find(g=>g.group==='music').id});
  assert.equal(viewer.open,true);
  assert.ok(!viewer.innerHTML.includes('viewer-art-brief'));
  assert.ok(viewer.innerHTML.includes('Mallesh'));
  assert.ok(!viewer.innerHTML.includes('Photo placeholder'));
  clickAction('',{gallery:'saaral-24'});
  assert.ok(viewer.innerHTML.includes(artForPhoto('saaral-24').brief.en));
  clickAction('close-viewer');assert.equal(viewer.open,false);
});
test('Vercel output contains every module and local asset', async () => {
  for(const file of ['index.html','styles.css','src/app.js','src/folk-arts.js','src/content.js','src/quiz.js','src/saaral-story.js','assets/basket.svg','assets/flowers.svg','assets/kolam.svg','assets/food.svg','assets/arts.svg','assets/ssn-logo.svg','assets/videos/weaving.mp4'])await access('dist/'+file);
  const config=JSON.parse(await readFile('vercel.json','utf8'));
  assert.equal(config.outputDirectory,'dist');
});

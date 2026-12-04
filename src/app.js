import { documentationDate, formatCaptureDate } from './documentation.js';
import { pallanguzhiGame, pallanguzhiArticle } from './pallanguzhi.js';
import { koodaiFeature } from './koodai-story.js';
import { vibrationsFeature } from './vibrations.js';
import { folkArts, artForPhoto, folkPracticeEntries } from './folk-arts.js';
import { bi, settings, categories, entries, events, clubs, questions, purpose, aboutBrief, weavingFeature, heritageGames } from './content.js';

import { saaralStory } from './saaral-story.js';

import { scoreAnswers } from './quiz.js';
import { kayalvizhi, kayalvizhiStory, team } from './community.js';
import { photos as gallery, photoById } from './photos.js';



let lang = 'en';

try { lang = localStorage.getItem('sandhai-language') === 'ta' ? 'ta' : 'en'; } catch {}

let galleryFilter = 'all';

let quizIndex = 0;

let answers = [];

let quizStarted = false;

const allEntries = [saaralStory, weavingFeature, ...folkPracticeEntries, pallanguzhiArticle, koodaiFeature, vibrationsFeature, kayalvizhiStory, ...entries.filter(entry=>entry.id!=='koodai')];
const gameList = [heritageGames.paramapadam, pallanguzhiGame];

const app = document.querySelector('#app');

const viewer = document.querySelector('#viewer');

const esc = value => String(value).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));

const t = value => esc(typeof value === 'string' ? value : value[lang]);

const say = (en,ta) => t(bi(en,ta)).replaceAll('&lt;br&gt;', '<br>').replaceAll('&lt;em&gt;', '<em>').replaceAll('&lt;/em&gt;', '</em>');

const url = path => '/' + (path || '');

const link = (path,label,cls='') => `<a href="${url(path)}" data-route class="${cls}">${label}</a>`;

const art = (name,alt,cls='',lazy=true) => `<img class="${cls}" src="${esc(name.startsWith('/')||name.startsWith('https://')?name:'/assets/'+name+'.svg')}" alt="${t(alt)}" ${lazy?'loading="lazy"':''} width="800" height="680">`;

const motif = '<span class="motif" aria-hidden="true">✳</span>';


const photo = (item,cls='',lazy=true) => `<img class="${cls}" src="${esc(item.src)}" alt="${t(item.alt || item.title)}" width="${item.width}" height="${item.height}" ${lazy?'loading="lazy" decoding="async"':'fetchpriority="high"'}>`;
const documentedOn = (item,label) => {const date=documentationDate(item);return `<span class="documentation-date">${label||say('Documented on','பதிவு செய்யப்பட்ட நாள்')}: ${date?`<time datetime="${date}">${esc(formatCaptureDate(date,lang))}</time>`:say('Date not recorded','தேதி பதிவு செய்யப்படவில்லை')}</span>`;};
const photoCredit = item => `<span class="photo-credit">${t(item.credit)}</span>${documentedOn(item)}`;
const photoFigure = (id,cls='',lazy=true) => {const item=photoById(id);return `<figure class="photo-figure ${cls}">${photo(item,'',lazy)}<figcaption>${photoCredit(item)}</figcaption></figure>`;};
const featuredPhotos = ['saaral-17','saaral-28','saaral-27','saaral-24'].map(photoById);
function galleryTile(item) {return `<button class="gallery-tile" data-gallery="${item.id}" aria-label="${say('View photograph: ','புகைப்படத்தைக் காண்க: ')}${t(item.title)}">${photo(item)}<span>${t(item.title)}${photoCredit(item)}</span></button>`;}
function performanceAlbum() {return `<section class="performance-album"><p class="eyebrow">${say('FROM THE COMMUNITY PHOTO ARCHIVE','சமூகப் புகைப்படக் காப்பகத்திலிருந்து')}</p><h2>${say('Traditions, in motion.','அசைவில் வாழும் மரபுகள்.')}</h2><p>${say('Meet the dance, music and martial traditions in Saaral’s performances.','சாரல் நிகழ்ச்சிகளில் இடம்பெறும் நடனம், இசை, தற்காப்புக் கலை மரபுகளை அறிந்துகொள்ளுங்கள்.')}</p><div class="folk-arts-grid">${folkArts.map(art=>`<article class="folk-art-card" data-art="${art.id}">${galleryTile(photoById(art.photo))}<p class="eyebrow">${t(art.kind)}</p><h3>${t(art.name)}</h3><p class="folk-art-brief">${t(art.brief)}</p>${link('practice/'+art.id,say('Explore this tradition','இந்த மரபை அறிய'),'text-link')}</article>`).join('')}</div><details class="folk-art-sources"><summary>${say('About these introductions','இந்த அறிமுகங்கள் பற்றி')}</summary><p>${say('Background references:','பின்னணித் தகவல்களுக்கான ஆதாரங்கள்:')} <a href="https://thanjavurtourism.org/folk-arts/">${say('Thanjavur Tourism Promotion Council','தஞ்சாவூர் சுற்றுலா மேம்பாட்டுக் குழுமம்')}</a> · <a href="https://www.silambamfederation.org/rules-and-regulations">${say('Silambam Federation','சிலம்பம் கூட்டமைப்பு')}</a></p></details>${link('archive',say('Explore all photographs','அனைத்துப் புகைப்படங்களையும் காண்க'),'text-link')}</section>`;}

function currentRoute() { return decodeURIComponent(location.pathname.replace(/^\/+|\/+$/g,'')); }

function header() {

  const route = currentRoute();

  const nav = [['about',bi('Our story','எங்கள் கதை')],['practice',bi('Practice','மரபுப் பழக்கங்கள்')],['product',bi('Products','பொருட்கள்')],['perspectives',bi('Perspectives','பார்வைகள்')],...(settings.showPeople?[['people',bi('People','மனிதர்கள்')]]:[]),['events',bi('Events','நிகழ்வுகள்')],['archive',bi('Archive','காப்பகம்')]];

  return `<header><div class="brand-row wrap">${link('',`<img class="ssn-logo" src="${settings.ssnLogo}" alt="SSN" width="112" height="48"><span class="institution">${say('A community. A living heritage.','ஒரு சமூகம். வாழும் மரபு.')}</span>`,'college-brand')}

  <div class="header-actions"><button class="language" data-action="language" aria-label="${say('Switch to Tamil','ஆங்கிலத்திற்கு மாற்று')}"><span class="${lang==='en'?'selected':''}">EN</span><span aria-hidden="true">/</span><span lang="ta" class="${lang==='ta'?'selected':''}">தமிழ்</span></button>

  ${link('',settings.sandhaiLogo?`<img src="${esc(settings.sandhaiLogo)}" class="sandhai-logo" alt="SSN Sandhai">`:`<span class="wordmark"><span lang="ta">சந்தை</span><small>SSN SANDHAI</small></span>`,'sandhai-brand')}</div></div>

  <div class="nav-line"><div class="wrap nav-inner"><button class="menu-button" data-action="menu" aria-controls="navigation" aria-expanded="false">${say('Explore menu','பட்டியல்')} <span aria-hidden="true">☰</span></button><nav id="navigation" aria-label="${say('Main navigation','முதன்மைப் பட்டியல்')}">${nav.map(([p,n])=>link(p,t(n),route===p?'active':'')).join('')}</nav>${link('quiz',say('A little play, a little learning','விளையாடிக் கற்போம்'),'quiz-nav')}</div></div></header>`;

}

function footer() {

 return `<footer><div class="wrap footer-main"><div><div class="footer-wordmark">SSN Sandhai<span lang="ta">எங்கள் மரபு. எங்கள் கதைகள்.</span></div><p>${say('A shared space for the things that make us, us.','நம்மை நாமாக ஆக்கும் மரபுகளுக்கான பகிர்விடம்.')}</p></div><div><p class="eyebrow">${say('WANDER A LITTLE','மேலும் அறிய')}</p>${link('about',say('About Sandhai','சந்தை பற்றி'))}${link('community',say('Our community','நம் சமூகம்'))}${link('people',say('Our team','எங்கள் குழு'))}${link('events',say('Events & gatherings','நிகழ்வுகளும் சந்திப்புகளும்'))}</div><div><p class="eyebrow">${say('KEEP EXPLORING','தொடர்ந்து காண்க')}</p>${link('archive',say('The archive','காப்பகம்'))}${link('quiz',say('Heritage quiz','மரபு வினாடி வினா'))}<a class="footer-game" href="${heritageGames.paramapadam.url}" target="_blank" rel="noopener noreferrer">${say('Play Paramapadam','பரமபதம் விளையாடுங்கள்')}</a><span class="footer-game-credit">${t(heritageGames.paramapadam.credit)}</span><a class="footer-game" href="${pallanguzhiGame.url}" target="_blank" rel="noopener noreferrer">${say('Play Pallanguzhi','பல்லாங்குழி விளையாடுங்கள்')}</a><span class="footer-game-credit">${t(pallanguzhiGame.credit)}</span>${link('perspectives/saaral-story',say('The story of Saaral','சாரலின் கதை'))}</div></div><div class="wrap footer-bottom"><span>© ${new Date().getFullYear()} SSN Sandhai</span><span>${say('Rooted in heritage. Open to everyone.','மரபில் வேரூன்றி. அனைவருக்கும் திறந்தது.')}</span><a href="#top">${say('Back to top','மேலே செல்ல')}</a></div></footer>`;

}

function sampleNote() { return `<p class="sample-note">${say('An evolving collection · Illustrations and sample entries will be replaced with community contributions.','வளரும் தொகுப்பு · மாதிரி உள்ளடக்கங்களுக்குப் பதிலாக சமூகப் பங்களிப்புகள் சேர்க்கப்படும்.')}</p>`; }

function card(item) {

 const route = item.id==='saaral-story'?'perspectives/saaral-story':item.category+'/'+item.id;

 return `<a class="story-card" href="/${route}" data-route>${item.cover?photo(item.cover,'story-photo'+(item.cover.fit==='contain'?' story-cover-contained':'')):item.photo?photo(photoById(item.photo),'story-photo'):item.contributor?`<img class="story-contributor" src="${esc(item.contributor.photo)}" alt="${esc(item.contributor.name)}" width="850" height="1086" loading="lazy">`:art(item.art,item.title)}<div class="card-copy">${item.cover?photoCredit(item.cover):item.photo?photoCredit(photoById(item.photo)):item.contributor?documentedOn({src:item.contributor.photo}):''}<span class="eyebrow">${t(item.kind)}</span><h3>${t(item.title)}</h3><p>${t(item.summary)}</p><span class="text-link">${item.id===weavingFeature.id?say('Watch the video','காணொளியைக் காண்க'):say('Read the story','கதையைப் படிக்க')}</span>${item.sample===false?'':`<span class="sample-tag">${say('Sample story','மாதிரிக் கட்டுரை')}</span>`}</div></a>`;

}

function sectionHeading(kicker,title,more,moreRoute) {return `<div class="section-heading"><div><p class="eyebrow">${kicker}</p><h2>${title}</h2></div>${more?link(moreRoute,more,'text-link'):''}</div>`;}

function home() {return `

<section class="hero wrap"><div class="hero-copy"><p class="eyebrow">${motif} ${say('ROOTED IN SSN. SHARED WITH THE WORLD.','SSN-இல் வேரூன்றி. உலகுடன் பகிர்ந்து.')}</p><h1>${say('Our roots.<br>Our stories.<br><em>Still growing.</em>','நம் வேர்கள்.<br>நம் கதைகள்.<br><em>தொடரும் பயணம்.</em>')}</h1><p class="hero-desc">${t(aboutBrief[0])}</p><div class="hero-buttons">${link('practice',say('Explore our heritage','நம் மரபை அறிய'),'button')}${link('about',say('The idea behind Sandhai','சந்தையின் நோக்கம்'),'text-link')}</div><div class="hero-footnote"><span class="small-flower" aria-hidden="true">✳</span><span>${say('Not just remembered. Practised. Shared. Lived.','நினைவில் மட்டும் அல்ல. பயின்று. பகிர்ந்து. வாழ்வது.')}</span></div></div><div class="hero-visual">${photoFigure('saaral-18','hero-photo',false)}<span class="visual-label">${say('HERITAGE, LIVED TOGETHER','இணைந்து வாழும் மரபு')}</span><div class="hero-stamp"><span>${say('Stories','நம்')}</span><strong>${say('in motion','மரபுகள்')}</strong><span>${say('from SSN','அசைவில்')}</span></div></div></section>

<div class="heritage-strip"><div class="wrap">${[bi('Craft','கைவினை'),bi('Culture','பண்பாடு'),bi('Community','சமூகம்'),bi('Continuity','தொடர்ச்சி')].map(n=>`<span>${t(n)}</span><i aria-hidden="true">✳</i>`).join('')}</div></div>

<section class="wrap home-purpose"><p class="eyebrow">${say('OUR VISION','எங்கள் தொலைநோக்கு')}</p><div><h2>${say('Heritage, held in common.','அனைவருக்கும் பொதுவான மரபு.')}</h2><p>${t(purpose.vision)}</p>${link('about#mission-vision',say('Our vision & mission','எங்கள் தொலைநோக்கும் பணியும்'),'text-link')}</div></section>
<section class="section wrap">${sectionHeading(say('A WORLD WE INHERIT. A WORLD WE SHAPE.','நாம் பெற்ற உலகம். நாம் உருவாக்கும் உலகம்.'),say('Many ways to belong.','ஒன்றிணையப் பல வழிகள்.'))}<div class="category-grid">${categories.map(c=>link(c.id,`<div class="category-image ${c.color}">${art(c.art,c.name)}<span class="category-icon" aria-hidden="true">✳</span></div><div class="category-copy"><h3>${t(c.name)}</h3><p>${t(c.description)}</p><span class="text-link">${say('Discover','கண்டறிய')}</span></div>`,'category-card')).join('')}</div></section>

<section class="feature-section"><div class="wrap feature">${photoFigure('saaral-17','feature-photo')}<div class="feature-copy"><p class="eyebrow">${say('IN FOCUS · SAARAL MANDRAM','சிறப்புப் பார்வை · சாரல் மன்றம்')}</p><h2>${say('The soul of<br>the college.','கல்லூரியின்<br>ஆன்மா.')}</h2><p class="feature-subtitle">${t(saaralStory.title)}</p><blockquote>${say('“There is no fruit without a root.”','“வேர் இல்லாமல் கனி இல்லை.”')}<cite>${say('Professor K. Murugesan','பேராசிரியர் கே. முருகேசன்')}</cite></blockquote><p>${t(saaralStory.summary)}</p>${link('perspectives/saaral-story',say('Read the full story','முழுக் கதையைப் படிக்க'),'button')}</div></div></section>

<section class="section wrap">${sectionHeading(say('FROM THE SANDHAI JOURNAL','சந்தை இதழிலிருந்து'),say('Small stories. Deep roots.','சிறிய கதைகள். ஆழமான வேர்கள்.'),say('All perspectives','அனைத்துப் பார்வைகள்'),'perspectives')}<div class="story-grid">${[kayalvizhiStory,weavingFeature,koodaiFeature].map(card).join('')}</div>${sampleNote()}</section>

<section class="gathering wrap"><div><p class="eyebrow">${say('ON THE HORIZON','விரைவில்')}</p><h2>${say('Good things happen<br>when we gather.','நாம் கூடும்போது<br>நன்மைகள் மலரும்.')}</h2><p>${say('Celebrations, conversations, and a little shared discovery. Find out what’s coming to our community.','கொண்டாட்டங்கள், உரையாடல்கள், புதிய கண்டுபிடிப்புகள். நம் சமூகத்தின் நிகழ்வுகளை அறியுங்கள்.')}</p>${link('events',say('Explore events','நிகழ்வுகளைக் காண்க'),'button secondary')}</div><div class="event-preview"><span class="event-symbol" aria-hidden="true">✺</span><div><p class="eyebrow">${say('UPCOMING · DETAILS TO FOLLOW','விரைவில் · விவரங்கள் பின்னர்')}</p><h3>${t(events[0].title)}</h3><p>${t(events[0].date)}</p>${link('events/saaral',say('About the gathering','நிகழ்வு பற்றி'),'text-link')}</div></div></section>

<section class="section wrap">${sectionHeading(say('A LIVING ARCHIVE','வாழும் காப்பகம்'),say('Moments worth keeping.','பாதுகாக்க வேண்டிய தருணங்கள்.'),say('Open the archive','காப்பகத்தைக் காண்க'),'archive')}<div class="archive-preview">${featuredPhotos.map(galleryTile).join('')}</div></section>

<section class="quiz-invite"><div class="wrap"><span class="play-symbol" aria-hidden="true">✳</span><div><p class="eyebrow">${say('A LITTLE PLAY. A LITTLE DISCOVERY.','சிறு விளையாட்டு. புதிய கண்டுபிடிப்பு.')}</p><h2>${say('How well do you know your roots?','நம் மரபை எவ்வளவு அறிவீர்கள்?')}</h2><p>${say('Five questions. A few familiar traditions. Something new to take home.','ஐந்து கேள்விகள். பழகிய மரபுகள். புதிதாகக் கற்க ஒரு வாய்ப்பு.')}</p><p class="game-teaser">${say('Explore Paramapadam and Pallanguzhi, two traditional games reimagined for shared play.','பரமபதம், பல்லாங்குழி ஆகிய பாரம்பரிய விளையாட்டுகளின் மின்னணு வடிவங்களையும் அறியுங்கள்.')}</p><p class="game-credit">${t(heritageGames.paramapadam.credit)}</p></div><div class="heritage-game-actions">${link('quiz',say('Take the heritage quiz','வினாடி வினா விளையாட'),'button')}<a class="button secondary" href="${heritageGames.paramapadam.url}" target="_blank" rel="noopener noreferrer">${say('Play Paramapadam','பரமபதம் விளையாடுங்கள்')}</a><a class="button secondary" href="${pallanguzhiGame.url}" target="_blank" rel="noopener noreferrer">${say('Play Pallanguzhi','பல்லாங்குழி விளையாடுங்கள்')}</a></div></div></section>`;}

function pageIntro(kicker,title,desc){return `<div class="page-intro wrap"><p class="eyebrow">${kicker}</p><h1>${title}</h1><p>${desc}</p></div>`;}

function categoryPage(c) {

 const items=allEntries.filter(x=>x.category===c.id);

 return pageIntro(t(c.kicker),t(c.name),t(c.description))+`<section class="wrap page-content"><div class="story-grid">${items.map(card).join('')}</div>${sampleNote()}${c.id==='practice'?clubSection():''}</section>`;

}

function clubSection(){return `<section class="club-section"><p class="eyebrow">${say('HERITAGE IN COMPANY','இணைந்து காக்கும் மரபு')}</p><h2>${say('Meet the mandrams.','மன்றங்களை அறியுங்கள்.')}</h2><div class="club-grid">${clubs.map(c=>`<article><h3>${t(c.name)}</h3><p>${t(c.description)}</p>${c.url?`<a href="${esc(c.url)}" target="_blank" rel="noopener noreferrer">${say('Visit club','மன்றத்தைக் காண்க')}</a>`:link('perspectives/saaral-story',say('Explore the Saaral story','சாரலின் கதையை அறிய'),'text-link')}</article>`).join('')}</div></section>`;}


function contributorCard(person,withLink=true){
 return `<aside class="contributor-card"><img src="${esc(person.photo)}" alt="${esc(person.name)}" width="170" height="217" loading="lazy"><div><p class="eyebrow">${say('COMMUNITY CONTRIBUTOR','சமூகப் பங்களிப்பாளர்')}</p><h2>${esc(person.name)}</h2><p>${t(person.role)}</p>${documentedOn({src:person.photo})}${withLink?link(person.storyPath,say('Read her story','அவரது கதையைப் படிக்க'),'text-link'):''}</div></aside>`;
}
function teamTeaser(){return `<section class="team-teaser"><div><p class="eyebrow">${say('LEARNING ABOUT HERITAGE, TOGETHER','இணைந்து மரபைக் கற்போம்')}</p><h2>${say('Meet the people behind Sandhai.','சந்தையின் பின்னுள்ள மனிதர்களைச் சந்தியுங்கள்.')}</h2></div>${link('people',say('Meet our team','எங்கள் குழுவை அறிய'),'button secondary')}</section>`;}
function teamPerson(person,index=0){return `<article class="team-person ${index===0?'principal':''}">${person.photo?`<figure class="team-portrait"><img class="team-photo" src="${esc(person.photo)}" alt="${esc(person.name)}" width="${person.photoWidth}" height="${person.photoHeight}" loading="lazy"><figcaption>${documentedOn({src:person.photo})}</figcaption></figure>`:`<div class="team-initials" aria-hidden="true">${person.initials}</div>`}<div><p class="eyebrow">${t(person.role)}</p><h3>${esc(person.name)}</h3><p class="team-bio">${t(person.bio)}</p></div></article>`;}
function people(){
 return pageIntro(say('PEOPLE & SHARED LEARNING','மனிதர்களும் பகிரப்பட்ட கற்றலும்'),say('The people behind Sandhai.','சந்தையின் பின்னுள்ள மனிதர்கள்.'),say('A faculty and student team learning about heritage, and creating a space to share it with the SSN community.','மரபைப் பற்றிக் கற்று, அதை SSN சமூகத்துடன் பகிர்வதற்கான இடத்தை உருவாக்கும் ஆசிரியர் மற்றும் மாணவர் குழு.'))+`<section class="wrap page-content"><h2 class="team-section-title">${say('Our team','எங்கள் குழு')}</h2><div class="team-grid">${team.map(teamPerson).join('')}</div><section class="community-contributors"><p class="eyebrow">${say('KNOWLEDGE SHARED WITH US','எங்களுடன் பகிரப்பட்ட அறிவு')}</p><h2>${say('Learning from our community.','நம் சமூகத்திடமிருந்து கற்றல்.')}</h2><p>${t(kayalvizhiStory.summary)}</p>${contributorCard(kayalvizhi)}</section></section>`;
}

function articleGallery(item){return item.gallery?.length?`<section class="article-gallery" aria-label="${say('More photographs','மேலும் புகைப்படங்கள்')}">${item.gallery.map(ref=>{const image=typeof ref==='string'?photoById(ref):ref;return `<figure>${photo(image)}<figcaption><p>${t(image.title)}</p>${photoCredit(image)}</figcaption></figure>`;}).join('')}</section>`:'';}
function articleSources(item){const sources=item.sources|| (item.source?[{url:item.source,label:bi('Background reference','பின்னணித் தகவலுக்கான ஆதாரம்')}]:[]);return sources.length?`<aside class="article-sources"><h2>${say('Sources & further reading','ஆதாரங்களும் கூடுதல் வாசிப்பும்')}</h2><ul>${sources.map(source=>`<li><a href="${esc(source.url)}" target="_blank" rel="noopener noreferrer">${t(source.label)}</a></li>`).join('')}</ul></aside>`:'';}
function articlePage(item) {
 const sections=item.sections||[{paragraphs:item.body}];
 const media=(item.media||[]).map((m,index)=>`<figure class="article-media">${m.title?`<h3>${t(m.title)}</h3>`:''}${m.type==='audio'?`<audio controls preload="metadata" src="${esc(m.src)}" aria-label="${t(m.caption)}"></audio>`:`<video controls playsinline preload="${index===0?'metadata':'none'}" width="${m.width||1280}" height="${m.height||720}" ${m.poster?'poster="'+esc(m.poster)+'"':''} aria-label="${t(m.title||m.caption)}"><source src="${esc(m.src)}" type="video/mp4">${(m.tracks||[]).map(track=>`<track kind="captions" src="${esc(track.src)}" srclang="${esc(track.lang)}" label="${esc(track.label)}">`).join('')}</video>`}<figcaption>${t(m.caption)}${documentedOn(m)}</figcaption>${m.transcript?`<details><summary>${say('Read transcript','எழுத்துப்பதிவைப் படிக்க')}</summary><p>${t(m.transcript)}</p></details>`:''}</figure>`).join('');
 const sectionText=(item.epigraph?`<p class="article-invocation" lang="${item.bodyLanguage||lang}">${esc(item.epigraph)}</p>`:'')+sections.map(s=>`${s.heading?`<h2>${t(s.heading)}</h2>`:''}${s.portrait?`<figure class="article-portrait"><img src="${esc(s.portrait.src)}" alt="${t(s.portrait.alt)}" width="200" height="200" loading="lazy"><figcaption>${t(s.portrait.caption)}${documentedOn(s.portrait)}</figcaption></figure>`:''}${s.paragraphs.map(p=>`<p>${t(p)}</p>`).join('')}${s.list?`<ul>${s.list.map(l=>`<li>${t(l)}</li>`).join('')}</ul>`:''}${(s.after||[]).map(p=>`<p>${t(p)}</p>`).join('')}`).join('');
 return `<article class="article"><div class="wrap article-top">${link(item.category,say('Back to ','மீண்டும்: ')+t(categories.find(c=>c.id===item.category).name),'back-link')}<p class="eyebrow">${t(item.kind)}${item.sample===false?'':' · '+say('SAMPLE CONTENT','மாதிரி உள்ளடக்கம்')}</p><h1 ${item.bodyLanguage?'lang="'+item.bodyLanguage+'"':''}>${t(item.title)}</h1><p class="article-deck">${t(item.summary)}</p>${item.credit?`<p class="credit">${t(item.credit)}</p>`:''}${item.sample===false?documentedOn(item,item.id==='saaral-story'?say('Interview documented on','நேர்காணல் பதிவு செய்யப்பட்ட நாள்'):undefined):''}${item.externalUrl?`<p class="article-action"><a class="button" href="${esc(item.externalUrl)}" target="_blank" rel="noopener noreferrer">${t(item.externalLabel)}</a></p>`:''}</div>${item.contributor||item.id===weavingFeature.id?'':item.cover?`<figure class="photo-figure article-photo">${photo(item.cover,'',false)}<figcaption>${photoCredit(item.cover)}</figcaption></figure>`:item.photo?photoFigure(item.photo,'article-photo',false):art(item.art,item.title,'article-cover',false)}<div class="reading-column">${item.contributor?contributorCard(item.contributor,item.id!==kayalvizhiStory.id):''}${item.sample===false?'':`<aside class="notice">${say('This is sample content for the first version of Sandhai. Contributor stories and media will be added here.','இது சந்தையின் முதல் பதிப்பிற்கான மாதிரி உள்ளடக்கம். பங்களிப்பாளர்களின் கதைகளும் ஊடகங்களும் பின்னர் சேர்க்கப்படும்.')}</aside>`}${item.bodyLanguage?`${lang==='ta'?`<p class="original-language-note">${item.originalLanguageNote||'பங்களிப்பாளர் வழங்கிய ஆங்கில மூல உரை மாற்றமின்றி கீழே வழங்கப்பட்டுள்ளது.'}</p>`:''}<div class="original-account" lang="${item.bodyLanguage}">${sectionText}</div>`:sectionText}${articleGallery(item)}${media}${articleSources(item)}${item.id==='saaral-story'?performanceAlbum():''}<div class="article-end">${motif}<p>${say('Keep the conversation growing.','உரையாடல் தொடரட்டும்.')}</p>${item.id===kayalvizhiStory.id?link('practice/weaving-demonstration',say('Watch Kayalvizhi’s weaving videos','Kayalvizhi-யின் நெசவுக் காணொளிகளைக் காண்க'),'button secondary'):link(item.category,say('Explore more stories','மேலும் கதைகளைக் காண்க'),'button secondary')}</div></div></article>`;
}
function missionPoint(point){const text=lang==='ta'?point.ta:point.en;const action=lang==='ta'?['உருவாக்குதல்','உருவாக்கிப் பராமரித்தல்','வளர்த்தல்','தூண்டுதல்','ஆதரித்தல்','பங்களித்தல்'].find(word=>text.includes(word)):text.split(' ')[0];if(!action)return esc(text);const index=text.indexOf(action);return esc(text.slice(0,index))+'<strong>'+esc(action)+'</strong>'+esc(text.slice(index+action.length));}
function about(){return pageIntro(say('THE IDEA BEHIND SANDHAI','சந்தையின் நோக்கம்'),say('A meeting place.<br>A sense of belonging.','ஒரு சந்திப்பிடம்.<br>சொந்தமென்ற உணர்வு.'),say('Heritage lives in what we do, what we make, and what we share.','நாம் செய்வதிலும் உருவாக்குவதிலும் பகிர்வதிலும் மரபு வாழ்கிறது.'))+`<div class="wrap about-layout">${art('kolam',bi('Kolam-inspired illustration','கோலத்தால் ஈர்க்கப்பட்ட ஓவியம்'))}<div><p class="eyebrow">${say('ABOUT SSN SANDHAI','SSN சந்தை பற்றி')}</p><h2>${say('A sandhai of ideas, stories, and traditions.','கருத்துகள், கதைகள், மரபுகளின் சந்தை.')}</h2>${aboutBrief.map(paragraph=>`<p>${t(paragraph)}</p>`).join('')}</div></div><section id="mission-vision" class="wrap mission-grid"><article><p class="eyebrow">${say('OUR VISION','எங்கள் தொலைநோக்கு')}</p><h2>${say('A shared heritage space.','பகிரப்பட்ட மரபுத் தளம்.')}</h2><p>${t(purpose.vision)}</p></article><article><p class="eyebrow">${say('OUR MISSION','எங்கள் பணி')}</p><h2>${say('Preserve. Celebrate. Carry forward.','பாதுகாப்போம். கொண்டாடுவோம். முன்னெடுத்துச் செல்வோம்.')}</h2><ul class="mission-list">${purpose.mission.map(point=>`<li>${missionPoint(point)}</li>`).join('')}</ul></article></section><section class="wrap about-principal">${teamPerson(team[0])}</section><div class="wrap">${teamTeaser()}${clubSection()}</div>`;}

function eventsPage(){return pageIntro(say('COME TOGETHER','ஒன்றுகூடுவோம்'),say('Heritage happens here.','இங்கே மரபு நிகழ்கிறது.'),say('Gatherings, celebrations and announcements from our community.','நம் சமூகத்தின் சந்திப்புகள், கொண்டாட்டங்கள், அறிவிப்புகள்.'))+`<section class="wrap page-content"><div class="events-list">${events.map(e=>`<article class="event-card">${art(e.art,e.title)}<div><span class="eyebrow">${t(e.type)}</span><h2>${t(e.title)}</h2><p class="event-date">${t(e.date)}</p><p>${t(e.summary)}</p>${link('events/'+e.id,say('View event details','நிகழ்வு விவரங்கள்'),'text-link')}</div></article>`).join('')}</div></section>`;}

function eventPage(e){return pageIntro(t(e.type),t(e.title),t(e.date))+`<div class="wrap event-detail">${art(e.art,e.title)}<div><h2>${say('A time to connect.','இணைவதற்கான நேரம்.')}</h2><p>${t(e.summary)}</p><div class="notice">${say('No registration is open. Confirmed date, venue and organiser details will appear here.','பதிவு இன்னும் தொடங்கவில்லை. உறுதிசெய்யப்பட்ட தேதி, இடம், ஏற்பாட்டாளர் விவரங்கள் இங்கு இடம்பெறும்.')}</div>${e.id==='saaral'?link('perspectives/saaral-story',say('Read the story behind Saaral','சாரலின் பின்னணிக் கதையைப் படிக்க'),'button'):''}${link('events',say('All events','அனைத்து நிகழ்வுகள்'),'back-link')}</div></div>`;}

function archive(){
 const list=gallery.filter(g=>galleryFilter==='all'||g.group===galleryFilter);
 return pageIntro(say('THE PHOTO ARCHIVE','புகைப்படக் காப்பகம்'),say('A place for our memories.','நம் நினைவுகளுக்கான இடம்.'),say('Saaral through the eyes of the SSN community. Explore photographs of dance, music, Silambam and moments of togetherness.','SSN சமூகத்தின் பார்வையில் சாரல். நடனம், இசை, சிலம்பம், ஒன்றிணைந்த தருணங்களின் புகைப்படங்களைக் காணுங்கள்.'))+`<section class="wrap page-content"><p class="archive-credit-note">${say('Photographer credits follow the supplied contributor folders. Four photographs have no recorded photographer; their credits can be updated when identified.','வழங்கப்பட்ட பங்களிப்பாளர் கோப்புறைகளின் அடிப்படையில் புகைப்படக் கலைஞர்களுக்குப் பாராட்டு வழங்கப்பட்டுள்ளது. நான்கு புகைப்படங்களின் கலைஞர் பெயர்கள் பதிவு செய்யப்படவில்லை; அறியப்படும்போது சேர்க்கப்படும்.')}</p><div class="filters" role="group" aria-label="${say('Filter archive','காப்பக வடிகட்டி')}">${[['all',bi('Everything','அனைத்தும்')],['dance',bi('Dance','நடனம்')],['silambam',bi('Silambam','சிலம்பம்')],['music',bi('Music','இசை')],['community',bi('Together','ஒன்றிணைவு')]].map(([id,n])=>`<button data-filter="${id}" aria-pressed="${id===galleryFilter}">${t(n)}</button>`).join('')}</div><p class="archive-count" role="status">${list.length} ${say('photographs','புகைப்படங்கள்')}</p><div class="gallery-grid">${list.map(galleryTile).join('')}</div></section>`;
}
function community(){return pageIntro(say('THE PEOPLE WHO KEEP IT GOING','மரபைத் தொடரும் மனிதர்கள்'),say('Our heritage.<br>Our shared space.','நம் மரபு.<br>நம் பகிர்விடம்.'),say('A place for the SSN community to connect through knowledge, stories and creative practice.','அறிவு, கதைகள், படைப்பாற்றல் வழியே SSN சமூகத்தை இணைக்கும் இடம்.'))+`<section class="wrap page-content"><div class="community-grid"><article class="community-panel"><span class="big-motif" aria-hidden="true">✳</span><h2>${say('Every memory has a place.','ஒவ்வொரு நினைவுக்கும் ஓர் இடம்.')}</h2><p>${say('A recipe from home. A craft you learned. A story someone told you. Community contributions will help this collection grow.','வீட்டுச் சமையல் குறிப்பு, கற்ற கைவினை, கேட்ட கதை—சமூகத்தின் பங்களிப்புகள் இத்தொகுப்பை வளர்க்கும்.')}</p></article><article class="contact-panel"><p class="eyebrow">${say('GET IN TOUCH','தொடர்புகொள்ள')}</p><h2>${say('Let’s keep in touch.','தொடர்பில் இருப்போம்.')}</h2>${settings.contactEmail?`<a class="text-link" href="mailto:${esc(settings.contactEmail)}">${esc(settings.contactEmail)}</a>`:`<p>${say('The official SSN Sandhai contact email and contribution details will be added here.','அதிகாரப்பூர்வ SSN சந்தை மின்னஞ்சலும் பங்களிப்பு விவரங்களும் பின்னர் சேர்க்கப்படும்.')}</p>`}${settings.socialLinks.map(s=>`<p><a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${t(s.label)}</a></p>`).join('')}<p class="muted">${link('people',say('Meet the faculty and student team behind Sandhai','சந்தையின் ஆசிரியர் மற்றும் மாணவர் குழுவை அறியுங்கள்'),'text-link')}</p></article></div>${clubSection()}</section>`;}

function gamePanel(game){return `<aside class="paramapadam-panel"><div><p class="eyebrow">${say('TRADITIONAL GAMES','பாரம்பரிய விளையாட்டுகள்')}</p><h2>${t(game.name)}</h2><p>${t(game.brief)}</p><p class="game-credit">${t(game.credit)}</p>${game.articlePath?link(game.articlePath,say('Read about the game','விளையாட்டு பற்றி வாசிக்க'),'text-link'):''}${game.source?`<a class="game-source" href="${game.source}" target="_blank" rel="noopener noreferrer">${say('Traditional game background: Indian Heritage Centre','விளையாட்டின் பின்னணி: இந்திய மரபுடைமை நிலையம்')}</a>`:''}</div><a class="button secondary" href="${game.url}" target="_blank" rel="noopener noreferrer">${say('Play ','')}${t(game.name)}${say('',' விளையாடுங்கள்')}</a></aside>`;}
function quiz(){return pageIntro(say('PLAY. REMEMBER. DISCOVER.','விளையாடு. நினைவுகூர். கண்டறி.'),say('A little heritage challenge.','ஒரு சிறிய மரபுச் சவால்.'),say('Five questions about everyday traditions. No timer, just curiosity.','அன்றாட மரபுகள் பற்றிய ஐந்து கேள்விகள். நேர வரம்பில்லை; ஆர்வம் மட்டும் போதும்.'))+`<section class="wrap page-content"><div id="quiz-panel" class="quiz-panel">${quizBody()}</div>${gameList.map(gamePanel).join('')}</section>`;}

function quizBody(){

 if(!quizStarted)return `<span class="big-motif" aria-hidden="true">✳</span><h2>${say('Ready to discover something familiar?','பழகிய ஒன்றைப் புதிதாகக் கண்டறியத் தயாரா?')}</h2><p>${say('Choose one answer per question. You’ll get the story behind each answer as you go.','ஒவ்வொரு கேள்விக்கும் ஒரு பதிலைத் தேர்ந்தெடுக்கவும். ஒவ்வொரு பதிலின் விளக்கத்தையும் அறியலாம்.')}</p><button class="button" data-action="start-quiz">${say('Let’s begin','தொடங்கலாம்')}</button>`;

 if(quizIndex>=questions.length)return `<span class="big-motif" aria-hidden="true">✳</span><p class="eyebrow">${say('A LITTLE MORE CONNECTED','இன்னும் கொஞ்சம் நெருக்கமாக')}</p><h2>${say('You scored','உங்கள் மதிப்பெண்')} ${scoreAnswers(answers,questions)} / ${questions.length}</h2><p>${say('There’s always another story to discover. Keep exploring, or have another go.','கண்டறிய எப்போதும் ஒரு புதிய கதை உள்ளது. தொடர்ந்து அறியுங்கள் அல்லது மீண்டும் விளையாடுங்கள்.')}</p><div class="quiz-buttons"><button class="button" data-action="start-quiz">${say('Play again','மீண்டும் விளையாடு')}</button>${link('practice',say('Explore the practices','மரபுப் பழக்கங்களைக் காண்க'),'text-link')}</div>`;

 const q=questions[quizIndex], answered=answers[quizIndex]!==undefined;

 return `<div class="quiz-progress"><span>${say('Question','கேள்வி')} ${quizIndex+1} / ${questions.length}</span><span>${scoreAnswers(answers,questions)} ${say('correct','சரி')}</span></div><progress max="${questions.length}" value="${quizIndex+Number(answered)}" aria-label="${say('Quiz progress','வினாடி வினா முன்னேற்றம்')}"></progress><h2 tabindex="-1" id="question-title">${t(q.prompt)}</h2><div class="answers">${q.options.map((o,i)=>`<button data-answer="${i}" ${answered?'disabled':''} class="${answered?(i===q.answer?'correct':i===answers[quizIndex]?'incorrect':''):''}"><span class="answer-letter" aria-hidden="true">${String.fromCharCode(65+i)}</span>${t(o)}${answered&&i===q.answer?`<span class="answer-mark">${say('Correct answer','சரியான பதில்')}</span>`:''}${answered&&i===answers[quizIndex]&&i!==q.answer?`<span class="answer-mark">${say('Your answer','உங்கள் பதில்')}</span>`:''}</button>`).join('')}</div>${answered?`<div class="quiz-feedback" role="status"><strong>${answers[quizIndex]===q.answer?say('That’s right!','சரியான பதில்!'):say('A little discovery.','ஒரு புதிய கண்டுபிடிப்பு.')}</strong><p>${t(q.explanation)}</p></div><button class="button" data-action="next-question">${quizIndex===questions.length-1?say('See my result','முடிவைக் காண்க'):say('Next question','அடுத்த கேள்வி')}</button>`:''}`;

}

function notFound(){return pageIntro('404',say('A little off the path.','பாதை மாறிவிட்டது.'),say('This page could not be found. Let’s return to the Sandhai.','இந்தப் பக்கம் கிடைக்கவில்லை. சந்தைக்குத் திரும்புவோம்.'))+`<div class="wrap page-content">${link('',say('Back to home','முகப்பிற்குச் செல்ல'),'button')}</div>`;}

function render(focus=false){

 const route=currentRoute();let body;

 if(!route)body=home();else if(route==='about')body=about();else if(route==='events')body=eventsPage();else if(route==='archive')body=archive();else if(route==='community')body=community();else if(route==='people')body=people();else if(route==='quiz')body=quiz();else if(categories.some(c=>c.id===route))body=categoryPage(categories.find(c=>c.id===route));else{const item=allEntries.find(e=>route===e.category+'/'+e.id);const event=events.find(e=>route==='events/'+e.id);body=item?articlePage(item):event?eventPage(event):notFound();}

 document.documentElement.lang=lang; document.title=(route?((allEntries.find(e=>route===e.category+'/'+e.id)?.title||categories.find(c=>c.id===route)?.name||({about:bi('Our story','எங்கள் கதை'),people:bi('Our team','எங்கள் குழு'),events:bi('Events','நிகழ்வுகள்'),archive:bi('Archive','காப்பகம்'),community:bi('Community','சமூகம்'),quiz:bi('Heritage quiz','மரபு வினாடி வினா')})[route])?.[lang]||'SSN Sandhai')+' · SSN Sandhai':(lang==='en'?'SSN Sandhai — Our roots. Our stories.':'SSN சந்தை — நம் வேர்கள். நம் கதைகள்.'));

 app.innerHTML=header()+`<main id="main" tabindex="-1">${body}</main>`+footer();document.body.id='top';if(focus)document.querySelector('#main').focus({preventScroll:true});

}

function navigate(path){if(viewer.open)viewer.close();history.pushState({},'',path);render(true);if(location.hash)document.getElementById(location.hash.slice(1))?.scrollIntoView();else window.scrollTo({top:0,behavior:'instant'});}

function updateQuiz(focus=true){document.querySelector('#quiz-panel').innerHTML=quizBody();if(focus)(document.querySelector('#question-title')||document.querySelector('#quiz-panel h2')).focus?.();}

function openGallery(id){

 const list=currentRoute()==='archive'?gallery.filter(g=>galleryFilter==='all'||g.group===galleryFilter):gallery;const i=list.findIndex(g=>g.id===id),g=list[i];if(!g)return;

 viewer.innerHTML=`<button class="viewer-close" data-action="close-viewer" aria-label="${say('Close image','படத்தை மூடு')}">×</button>${photo(g,'viewer-image',false)}<div class="viewer-caption"><div><h2 id="viewer-title">${t(g.title)}</h2><p>${t(g.credit)}</p>${documentedOn(g)}${artForPhoto(g.id)?`<p class="viewer-art-brief">${t(artForPhoto(g.id).brief)}</p>`:''}</div><div class="viewer-controls"><button data-gallery="${list[(i-1+list.length)%list.length].id}" aria-label="${say('Previous image','முந்தைய படம்')}">‹</button><span>${i+1} / ${list.length}</span><button data-gallery="${list[(i+1)%list.length].id}" aria-label="${say('Next image','அடுத்த படம்')}">›</button></div></div>`;

 if(!viewer.open)viewer.showModal();

}

document.addEventListener('click',e=>{

 const anchor=e.target.closest('a[data-route]');if(anchor&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&!e.altKey&&e.button===0){e.preventDefault();navigate(anchor.pathname + anchor.hash);return;}

 const button=e.target.closest('button');if(!button)return;

 if(button.dataset.gallery){openGallery(button.dataset.gallery);return;}

 if(button.dataset.filter){galleryFilter=button.dataset.filter;render();document.querySelector(`[data-filter="${galleryFilter}"]`).focus();return;}

 if(button.dataset.answer!==undefined){if(answers[quizIndex]===undefined){answers[quizIndex]=Number(button.dataset.answer);updateQuiz(false);document.querySelector('[data-action="next-question"]').focus();}return;}

 switch(button.dataset.action){

 case 'language':{const scroll=window.scrollY;lang=lang==='en'?'ta':'en';try{localStorage.setItem('sandhai-language',lang);}catch{}render();window.scrollTo(0,scroll);document.querySelector('[data-action="language"]').focus();break;}

 case 'menu':{const open=button.getAttribute('aria-expanded')==='true';button.setAttribute('aria-expanded',String(!open));document.querySelector('#navigation').classList.toggle('open',!open);break;}

 case 'start-quiz':quizStarted=true;quizIndex=0;answers=[];updateQuiz();break;

 case 'next-question':quizIndex++;updateQuiz();break;

 case 'close-viewer':viewer.close();break;

 }

});

viewer.addEventListener('click',e=>{if(e.target===viewer){const r=viewer.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)viewer.close();}});

document.addEventListener('keydown',e=>{if(e.key==='Escape'){document.querySelector('#navigation')?.classList.remove('open');document.querySelector('[data-action="menu"]')?.setAttribute('aria-expanded','false');}if(viewer.open&&(e.key==='ArrowRight'||e.key==='ArrowLeft')){e.preventDefault();viewer.querySelector(e.key==='ArrowRight'?'.viewer-controls button:last-child':'.viewer-controls button:first-child').click();}});

window.addEventListener('popstate',()=>{render(true);window.scrollTo(0,0);});

render();




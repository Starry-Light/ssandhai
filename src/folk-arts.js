import { bi } from './content.js';
import { danceArticles } from './dance-articles.js';

// Match only identified photographs; general stage photos retain their original captions.
const tourismSource = 'https://thanjavurtourism.org/folk-arts/';
export const folkArts = [
  {
    id: 'oyilattam', name: bi('Oyilattam', 'ஒயிலாட்டம்'),
    kind: bi('Folk dance', 'நாட்டுப்புற நடனம்'),
    photo: 'saaral-18', photos: ['saaral-05', 'saaral-17', 'saaral-18', 'saaral-19', 'saaral-36'],
    gallery: ['saaral-19'],
    brief: bi('Oyilattam is a group dance from Tamil Nadu, known for graceful steps and colourful handkerchiefs. Dancers move together to a shared rhythm, making coordination and expressive movement central to the performance.', 'ஒயிலாட்டம் என்பது தமிழ்நாட்டின் நாட்டுப்புறக் குழு நடனம். வண்ணக் கைத்துணிகளை அசைத்தபடி, ஒரே தாளத்துக்கு ஏற்பக் கலைஞர்கள் அழகிய அடிகளை வைத்து ஆடுவர். ஒத்திசைவும் உடல் அசைவுகளின் நளினமும் இதன் சிறப்புகள்.'),
    source: tourismSource
  },
  {
    id: 'karagattam', name: bi('Karagattam', 'கரகாட்டம்'),
    kind: bi('Folk dance', 'நாட்டுப்புற நடனம்'),
    photo: 'saaral-25', photos: ['saaral-11', 'saaral-25', 'saaral-26', 'saaral-27'],
    gallery: ['saaral-26', { src: '/assets/photos/karagam-detail.webp', width: 720, height: 1280, title: bi('Decorated karagams', 'அலங்கரிக்கப்பட்ட கரகங்கள்'), credit: bi('Photo: Dr. Nimeshika Venkatesan', 'புகைப்படம்: முனைவர் நிமேஷிகா வெங்கடேசன்') }],
    brief: bi('Karagattam brings rhythm and balance together as dancers carry decorated pots, called karagams, on their heads. Rooted in Tamil Nadu’s festival traditions, the dance combines lively footwork with careful control of posture.', 'கரகாட்டத்தில், அலங்கரிக்கப்பட்ட கரகத்தைத் தலையில் சமநிலையுடன் வைத்தபடி கலைஞர்கள் ஆடுவர். தமிழ்நாட்டின் விழா மரபுகளுடன் தொடர்புடைய இந்நடனத்தில், துடிப்பான காலடிகளும் உடல் சமநிலையைக் காக்கும் திறனும் இணைகின்றன.'),
    source: tourismSource
  },
  {
    id: 'kavadi', name: bi('Kavadi Attam', 'காவடியாட்டம்'),
    kind: bi('Folk dance', 'நாட்டுப்புற நடனம்'),
    photo: 'saaral-31', photos: ['saaral-10', 'saaral-31', 'saaral-32', 'saaral-35'],
    gallery: ['saaral-32'],
    brief: bi('Kavadi Attam is associated with devotion to Murugan. Performers carry a decorated kavadi across their shoulders and move rhythmically, combining balance and movement in a tradition also presented on cultural stages.', 'முருக வழிபாட்டுடன் தொடர்புடைய நாட்டுப்புறக் கலை காவடியாட்டம். அலங்கரிக்கப்பட்ட காவடியைத் தோளில் சுமந்தபடி, தாளத்துக்கு ஏற்பக் கலைஞர்கள் ஆடுவர். சமநிலையும் அசைவும் இணையும் இக்கலை, பண்பாட்டு மேடைகளிலும் நிகழ்த்தப்படுகிறது.'),
    source: tourismSource
  },
  {
    id: 'silambam', name: bi('Silambam', 'சிலம்பம்'),
    kind: bi('Martial art', 'தற்காப்புக் கலை'),
    photo: 'saaral-37', photos: ['saaral-37'],
    gallery: ['saaral-28', 'saaral-29'],
    brief: bi('Silambam is a Tamil martial art best known for its use of a bamboo staff. Its practice brings together footwork, staff movements and coordination; stage demonstrations highlight the performer’s control and agility.', 'சிலம்பம் என்பது மூங்கில் கம்பைப் பயன்படுத்தும் முறைக்காக அறியப்படும் தமிழர் தற்காப்புக் கலை. காலடி முறைகள், கம்பு அசைவுகள், உடல் ஒருங்கிணைப்பு ஆகியவை இதில் இணைகின்றன. மேடைச் செயல்விளக்கங்கள் கலைஞரின் கட்டுப்பாட்டையும் சுறுசுறுப்பையும் வெளிப்படுத்துகின்றன.'),
    source: tourismSource
  },
  {
    id: 'fire-silambam', name: bi('Fire Silambam', 'தீச்சிலம்பம்'),
    kind: bi('Martial arts performance', 'தற்காப்புக் கலை நிகழ்ச்சி'),
    photo: 'saaral-28', photos: ['saaral-28', 'saaral-29', 'saaral-34'],
    gallery: ['saaral-29'],
    brief: bi('Fire Silambam is a performance form that uses fire-lit equipment with movements drawn from Silambam. The moving flames create trails of light, making the performer’s timing and control visible. It is one of Saaral’s signature performances.', 'சிலம்ப அசைவுகளுடன் தீ ஏற்றப்பட்ட கருவிகளைப் பயன்படுத்தி நிகழ்த்தப்படும் கலை தீச்சிலம்பம். அசையும் தீ உருவாக்கும் ஒளித்தடங்கள் கலைஞரின் தாள ஒத்திசைவையும் கட்டுப்பாட்டையும் வெளிப்படுத்துகின்றன. சாரலின் முக்கிய அடையாள நிகழ்ச்சிகளில் இதுவும் ஒன்று.'),
    source: 'https://www.silambamfederation.org/rules-and-regulations'
  },
  {
    id: 'parai-isai', name: bi('Parai Isai', 'பறையிசை'),
    kind: bi('Percussion tradition', 'தாள இசை மரபு'),
    photo: 'saaral-24', photos: ['saaral-24'],
    brief: bi('Parai Isai centres on the parai, a frame drum played with sticks. Its strong rhythms accompany movement and bring performers together in a shared beat. The tradition is heard at community gatherings, festivals and cultural performances in Tamil Nadu.', 'குச்சிகளால் இசைக்கப்படும் வட்டத் தோல் இசைக்கருவியான பறையை மையமாகக் கொண்டது பறையிசை. அதன் வலிமையான தாளங்களுடன் உடல் அசைவுகளும் இணைந்து, கலைஞர்களை ஒரே இசையில் ஒருங்கிணைக்கின்றன. தமிழ்நாட்டின் சமூகக் கூடுகைகள், விழாக்கள், பண்பாட்டு நிகழ்ச்சிகளில் இவ்விசை ஒலிக்கிறது.'),
    source: tourismSource
  }
];

export const artForPhoto = id => folkArts.find(art => art.photos.includes(id));

// Publish each identified tradition as a real Practice article with its credited photograph.
export const folkPracticeEntries = folkArts.map(art => ({
  id: art.id,
  category: 'practice',
  sample: false,
  kind: art.kind,
  title: art.name,
  summary: bi(art.brief.en.split('. ')[0] + '.', art.brief.ta.split('. ')[0] + '.'),
  photo: art.photo,
  body: [art.brief],
  source: art.source,
  gallery: art.gallery,
  ...danceArticles[art.id]
}));

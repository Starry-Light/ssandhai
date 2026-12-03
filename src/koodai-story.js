import { bi } from './content.js';

const photoCredit = bi('Photographer not recorded', 'புகைப்படக் கலைஞர் பெயர் பதிவு செய்யப்படவில்லை');
const basketPhoto = (number, en, ta) => ({
  src: `/assets/photos/koodai-${number}.webp`, width: 1600, height: 1200,
  title: bi(en, ta), credit: photoCredit
});

export const koodaiFeature = {
  id: 'koodai', category: 'product', sample: false,
  kind: bi('Craft & everyday objects', 'கைவினையும் அன்றாடப் பொருட்களும்'),
  title: bi('Koodai: a tradition that keeps changing', 'கூடை: மாறிக்கொண்டே தொடரும் மரபு'),
  summary: bi('A wire basket woven for Dr. Nimeshika Venkatesan in 2023 connects a familiar household craft with changing materials and contemporary design.', '2023-இல் முனைவர் நிமேஷிகா வெங்கடேசனுக்காகப் பின்னப்பட்ட வயர் கூடை, அன்றாடக் கைவினையை மாறும் பொருட்களுடனும் இன்றைய வடிவமைப்புடனும் இணைக்கிறது.'),
  cover: basketPhoto(4733, 'The supplied pink and blue wire koodai', 'வழங்கப்பட்ட இளஞ்சிவப்பு மற்றும் நீல நிற வயர் கூடை'),
  gallery: [basketPhoto(4736, 'The woven pattern and long handles', 'பின்னல் வடிவமும் நீண்ட கைப்பிடிகளும்'), basketPhoto(4737, 'Another view of the wire basket', 'வயர் கூடையின் மற்றொரு பார்வை')],
  sections: [
    { heading: bi('Made within our community', 'நம் சமூகத்தின் கைவினை'), paragraphs: [
      bi('This particular koodai was woven in 2023 by the spouse of Shanmugam, an SSN non-teaching staff member, for Dr. Nimeshika Venkatesan. The maker’s name has not been supplied. Its pink and blue weave, long handles and decorative charm show how a practical household object can also carry individual choices of colour and style.', 'இந்தக் கூடை, SSN ஆசிரியரல்லாத பணியாளர் சண்முகத்தின் வாழ்க்கைத் துணையால் 2023-இல் முனைவர் நிமேஷிகா வெங்கடேசனுக்காகப் பின்னப்பட்டது. கைவினைஞரின் பெயர் வழங்கப்படவில்லை. இளஞ்சிவப்பு, நீல நிறப் பின்னல், நீண்ட கைப்பிடிகள், அலங்காரம் ஆகியவை அன்றாடப் பயன்பாட்டுப் பொருளில் தனிப்பட்ட நிறத் தேர்வும் அழகுணர்வும் இணைவதைக் காட்டுகின்றன.')
    ]},
    { heading: bi('Tradition, continually remade', 'புதுப்பிக்கப்பட்டுத் தொடரும் மரபு'), paragraphs: [
      bi('The wire koodai is a product that has reinvented itself for contemporary life. A tradition can continue through changes in material, purpose and appearance, while the knowledge of weaving remains part of its making.', 'வயர் கூடை இன்றைய வாழ்க்கைக்கு ஏற்பத் தன்னைப் புதுப்பித்துக்கொண்ட ஒரு பொருள். பொருள், பயன்பாடு, தோற்றம் ஆகியவை மாறினாலும், பின்னல் அறிவு அதன் உருவாக்கத்தில் தொடர்ந்து இடம்பெறுகிறது.'),
      bi('The two articles linked below offer complementary views of that change. Homegrown traces the koodai’s journey from palm-leaf traditions to newer materials and design revivals. ELLE looks at a familiar childhood bag through its renewed presence in fashion. Read alongside this community-made basket, they invite us to see heritage as something people continue to use, adapt and make their own.', 'கீழே இணைக்கப்பட்டுள்ள இரு கட்டுரைகளும் இந்த மாற்றத்தை வெவ்வேறு கோணங்களில் பார்க்கின்றன. பனை ஓலை மரபிலிருந்து புதிய பொருட்கள், வடிவமைப்பு மறுமலர்ச்சி வரையிலான கூடையின் பயணத்தை Homegrown எடுத்துரைக்கிறது. குழந்தைப் பருவத்தில் பழகிய பை, ஆடை அலங்கார உலகில் மீண்டும் கவனம் பெறுவதை ELLE பார்க்கிறது. நம் சமூகத்தில் உருவாக்கப்பட்ட இந்தக் கூடையுடன் சேர்த்துப் படிக்கும்போது, மக்கள் தொடர்ந்து பயன்படுத்தி, மாற்றி, தமக்குரியதாக்கும் ஒன்றாக மரபைப் பார்க்க இவை உதவுகின்றன.')
    ]}
  ],
  sources: [
    { label: bi('Homegrown: The Past & Present Resurgence of the Koodai', 'Homegrown: கூடையின் கடந்த காலமும் இன்றைய மறுமலர்ச்சியும்'), url: 'https://homegrown.co.in/homegrown-creators/the-past-present-resurgence-of-the-koodai-a-humble-bag-from-tamil-nadu' },
    { label: bi('ELLE: My Childhood Koodai Bag Is Now a High-Fashion Superstar', 'ELLE: குழந்தைப் பருவக் கூடை, இன்றைய ஆடை அலங்காரத்தில்'), url: 'https://elle.in/fashion/my-childhood-koodai-bag-is-now-a-high-fashion-superstar-10784797' }
  ]
};

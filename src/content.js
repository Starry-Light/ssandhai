// All editorial content lives here. Replace sample entries with approved bilingual copy.
export const bi = (en, ta) => ({ en, ta });
export const settings = {
  ssnLogo: '/assets/ssn-logo.svg', // Replace with /assets/ssn-logo.png when the original is available.
  sandhaiLogo: '/assets/sandhai-logo.png', // Approved SSN Sandhai marketplace logo.
  contactEmail: null,
  socialLinks: [],
  showPeople: true,
};
export const categories = [
  { id:'practice', name:bi('Practice','மரபுப் பழக்கங்கள்'), kicker:bi('KNOWLEDGE IN OUR HANDS','கைகளில் வாழும் அறிவு'), description:bi('Everyday rituals. Extraordinary knowledge. Discover the traditions we learn by doing.','அன்றாடச் சடங்குகளிலும் செயல்களிலும் வாழும் அறிவைக் கண்டறிவோம்.'), art:'flowers', color:'sage' },
  { id:'product', name:bi('Products','மரபுப் பொருட்கள்'), kicker:bi('MADE WITH MEMORY','நினைவுகளோடு உருவானவை'), description:bi('Objects with a story, made with care. Explore craft, local ingredients and the hands behind them.','கைவினைகள், உள்ளூர் உணவுப் பொருட்கள், அவற்றை உருவாக்கும் கரங்களின் கதைகள்.'), art:'basket', color:'sand' },
  { id:'perspectives', name:bi('Perspectives','பார்வைகள்'), kicker:bi('STORIES WORTH SHARING','பகிர வேண்டிய கதைகள்'), description:bi('Fresh eyes on familiar traditions. Read stories, reflections and conversations about our heritage.','நம் மரபுகளைப் பற்றிய கதைகள், சிந்தனைகள், உரையாடல்களைப் படியுங்கள்.'), art:'arts', color:'rose' },
];
export const entries = [
  { id:'flower-stringing', category:'practice', kind:bi('Everyday traditions','அன்றாட மரபுகள்'), title:bi('A little thread. A thousand flowers.','ஒரு சிறு நூல். ஆயிரம் மலர்கள்.'), summary:bi('The quiet rhythm of flower stringing, passed from one pair of hands to another.','ஒரு தலைமுறையிலிருந்து அடுத்த தலைமுறைக்குச் செல்லும் பூத்தொடுக்கும் கலை.'), art:'flowers', body:[bi('A strand of jasmine can hold an entire memory: an evening at home, a celebration, a familiar pair of hands. Flower stringing is an invitation to slow down and notice the skill within an everyday act.','ஒரு மல்லிகைச் சரம் வீட்டின் மாலையையும் கொண்டாட்டத்தையும் நினைவூட்டும். அன்றாடச் செயலில் இருக்கும் நுட்பத்தைக் கவனிக்க பூத்தொடுக்கும் கலை அழைக்கிறது.'), bi('This sample feature will become a step-by-step demonstration contributed by the SSN community. The final story can include photographs, a short video and an audio explanation in Tamil and English.','இந்த மாதிரிக் கட்டுரை SSN சமூகத்தின் பங்களிப்புடன் படிப்படியான செயல்விளக்கமாக மாறும். புகைப்படங்கள், குறுங்காணொளி, தமிழ் மற்றும் ஆங்கில ஒலி விளக்கங்களைச் சேர்க்கலாம்.')] },
  { id:'kolam', category:'practice', kind:bi('Art at our doorstep','வாசல் கலை'), title:bi('Where every morning begins with a pattern','கோலத்துடன் தொடங்கும் காலை'), summary:bi('Explore the dots, lines and shared imagination of kolam.','கோலத்தின் புள்ளிகள், கோடுகள், கற்பனைகளை அறிந்துகொள்வோம்.'), art:'kolam', body:[bi('Kolam turns a threshold into a place of welcome. Dots and looping lines offer a way to explore pattern, patience and creativity.','கோலம் வீட்டு வாசலை வரவேற்பின் இடமாக மாற்றுகிறது. புள்ளிகளும் வளைந்த கோடுகளும் பொறுமையையும் படைப்பாற்றலையும் வெளிப்படுத்துகின்றன.'),bi('Replace this sample with a community demonstration, a pattern guide or a student reflection. Credit the creator and explain the local context of the design.','இந்த மாதிரிக்குப் பதிலாக செயல்விளக்கம், கோல வழிகாட்டி அல்லது மாணவர் அனுபவத்தைச் சேர்க்கவும். படைப்பாளரின் பெயரையும் உள்ளூர் பின்னணியையும் குறிப்பிடவும்.')] },
  { id:'traditional-kitchen', category:'practice', kind:bi('From the kitchen','சமையலறையிலிருந்து'), title:bi('Recipes that feel like coming home','வீட்டை நினைவூட்டும் சமையல்'), summary:bi('A place for family recipes, seasonal ingredients and the stories served alongside.','குடும்பச் சமையல் குறிப்புகள், பருவகாலப் பொருட்கள், அவற்றின் கதைகளுக்கான இடம்.'), art:'food', body:[bi('Food carries more than flavour. A family recipe can preserve a memory of a place, a season or a person. This collection will bring together traditional recipes shared by the SSN community.','உணவு சுவையை மட்டுமல்ல, ஓர் இடம், பருவம் அல்லது மனிதரின் நினைவையும் தாங்குகிறது. SSN சமூகத்தினர் பகிரும் பாரம்பரியச் சமையல் குறிப்புகள் இங்கு இடம்பெறும்.'),bi('This is sample editorial copy. Add an approved recipe with ingredients, quantities, preparation steps and contributor credit before publication.','இது மாதிரி உள்ளடக்கம். வெளியிடும் முன் தேவையான பொருட்கள், அளவுகள், செய்முறை மற்றும் பங்களிப்பாளர் பெயருடன் அங்கீகரிக்கப்பட்ட குறிப்பைச் சேர்க்கவும்.')] },
  { id:'koodai', category:'product', kind:bi('Craft & everyday objects','கைவினையும் அன்றாடப் பொருட்களும்'), title:bi('Koodai: woven to be part of life','கூடை: வாழ்வோடு பின்னிய கைவினை'), summary:bi('A familiar basket, a closer look at material, making and everyday use.','பழக்கமான கூடையின் பொருள், உருவாக்கம், பயன்பாடு பற்றிய பார்வை.'), art:'basket', body:[bi('A basket is a meeting of material and skill. This sample product story invites a closer look at the weaving, form and everyday usefulness of a koodai.','ஒரு கூடை இயற்கைப் பொருளும் கைத்திறனும் சந்திக்கும் இடம். அதன் பின்னல், வடிவம், அன்றாடப் பயன்பாட்டை இந்த மாதிரிக் கதை அறிமுகப்படுத்துகிறது.'),bi('Maker and source details will be added after verification. This is a showcase, with no checkout or purchasing enabled.','சரிபார்த்த பிறகு கைவினைஞர் மற்றும் கிடைக்கும் இடம் பற்றிய விவரங்கள் சேர்க்கப்படும். இது அறிமுகக் காட்சி மட்டுமே; இணையவழி விற்பனை இல்லை.')] },
  { id:'nattu-sakkarai', category:'product', kind:bi('Local ingredients','உள்ளூர் உணவுப் பொருட்கள்'), title:bi('Nattu sakkarai, a familiar sweetness','நாட்டுச் சர்க்கரை: பழகிய இனிப்பு'), summary:bi('Discover an ingredient through the kitchens and memories that keep it close.','சமையலும் நினைவுகளும் இணையும் ஒரு பாரம்பரிய உணவுப் பொருள்.'), art:'food', body:[bi('This sample space is reserved for the story of nattu sakkarai: its preparation, culinary uses and the people who produce it.','நாட்டுச் சர்க்கரையின் தயாரிப்பு, சமையல் பயன்பாடு, தயாரிப்பாளர்கள் பற்றிய கதைக்கான மாதிரி இடம் இது.'),bi('Add verified producer details and approved photographs here. No price or supplier claim is implied by this placeholder.','சரிபார்க்கப்பட்ட தயாரிப்பாளர் விவரங்களையும் அங்கீகரிக்கப்பட்ட புகைப்படங்களையும் இங்கே சேர்க்கவும். இந்த மாதிரியில் விலை அல்லது விற்பனையாளர் பற்றிய கூற்று இல்லை.')] },
  { id:'folk-art', category:'perspectives', kind:bi('Art & expression','கலையும் வெளிப்பாடும்'), title:bi('Old rhythms. New expressions.','பழைய தாளங்கள். புதிய வெளிப்பாடுகள்.'), summary:bi('A space for student art, folk inspiration and conversations across generations.','மாணவர் கலை, நாட்டுப்புறத் தாக்கம், தலைமுறைகளுக்கு இடையிலான உரையாடல்கள்.'), art:'arts', body:[bi('What happens when a student encounters a traditional art form? This series will make room for sketches, graphic art, reflections and conversations inspired by folk traditions.','ஒரு மாணவர் பாரம்பரியக் கலை வடிவத்தைச் சந்திக்கும்போது என்ன நிகழ்கிறது? நாட்டுப்புற மரபுகளால் உருவாகும் ஓவியங்கள், வடிவமைப்புகள், சிந்தனைகளுக்கான தொடர் இது.'),bi('This is a sample article, not a report of an actual exhibition. Future contributions should identify the art form, acknowledge its practitioners and credit each student artist.','இது உண்மையான கண்காட்சியின் அறிக்கை அல்ல; மாதிரிக் கட்டுரை. எதிர்காலப் பங்களிப்புகளில் கலை வடிவம், கலைஞர்கள், மாணவர் படைப்பாளர் விவரங்களைக் குறிப்பிட வேண்டும்.')] },
  { id:'shared-stories', category:'perspectives', kind:bi('Oral traditions','வாய்மொழி மரபுகள்'), title:bi('The stories we carry with us','நாம் சுமந்து வரும் கதைகள்'), summary:bi('Songs, proverbs and memories: a growing space for collective knowledge.','பாடல்கள், பழமொழிகள், நினைவுகள்: பகிரப்பட்ட அறிவுக்கான இடம்.'), art:'flowers', body:[bi('A proverb heard at home, a song remembered from childhood, a legend connected to a place. Oral traditions live through the people who share them.','வீட்டில் கேட்ட பழமொழி, சிறுவயதுப் பாடல், ஓர் இடத்தின் கதை—வாய்மொழி மரபுகள் பகிரும் மனிதர்களின் வழியே வாழ்கின்றன.'),bi('This placeholder can be replaced with a credited story, an audio recording or a bilingual transcript, shared with the contributor’s permission.','பங்களிப்பாளரின் அனுமதியுடன் கதை, ஒலிப்பதிவு அல்லது இருமொழி எழுத்துப்பதிவை இங்கு சேர்க்கலாம்.')] },
  { id:'traditional-knowledge', category:'practice', kind:bi('Traditional knowledge','மரபு அறிவு'), title:bi('Knowledge remembered, knowledge shared','நினைவில் வாழும் அறிவு'), summary:bi('Documenting village knowledge, household practices and the context behind them.','கிராமிய அறிவு, வீட்டுப் பழக்கங்கள், அவற்றின் பின்னணியைப் பதிவு செய்தல்.'), art:'flowers', body:[bi('This space is for documenting traditional knowledge as cultural history, including household practices and village remedies. Contributions should explain who shared the knowledge and where it comes from.','வீட்டுப் பழக்கங்கள், கிராமிய வைத்திய மரபுகள் உள்ளிட்ட அறிவை பண்பாட்டு வரலாறாகப் பதிவு செய்யும் இடம் இது. அறிவைப் பகிர்ந்தவர் மற்றும் அதன் பின்னணியைக் குறிப்பிட வேண்டும்.'),bi('No treatment instructions are provided in this sample. Any future health-related material requires suitable expert review and must be clearly distinguished from medical advice.','இந்த மாதிரியில் சிகிச்சை வழிமுறைகள் இல்லை. எதிர்கால உடல்நலம் சார்ந்த உள்ளடக்கம் உரிய நிபுணரால் மதிப்பாய்வு செய்யப்பட வேண்டும்.')] },
];
export const events = [
  {id:'saaral',title:bi('Saaral: a celebration of belonging','சாரல்: ஒன்றிணையும் கொண்டாட்டம்'),type:bi('Coming together','ஒன்றுகூடல்'),date:bi('Date to be announced','தேதி பின்னர் அறிவிக்கப்படும்'),summary:bi('A space reserved for the upcoming Saaral event. Programme, venue and participation details will be added after confirmation.','வரவிருக்கும் சாரல் நிகழ்வுக்கான இடம். நிகழ்ச்சி நிரல், இடம், பங்கேற்பு விவரங்கள் உறுதிசெய்த பிறகு சேர்க்கப்படும்.'),art:'arts'},
  {id:'craft-circle',title:bi('A circle of craft & conversation','கைவினையும் உரையாடலும்'),type:bi('Sample workshop','மாதிரிப் பயிலரங்கு'),date:bi('Illustrative event','மாதிரி நிகழ்வு'),summary:bi('An example of how a hands-on heritage workshop could appear. This is not a scheduled SSN event.','மரபுக் கைவினைப் பயிலரங்கு எவ்வாறு இடம்பெறலாம் என்பதற்கான மாதிரி. இது திட்டமிடப்பட்ட SSN நிகழ்வு அல்ல.'),art:'basket'},
];
export const clubs = [
  { name:bi('Koothu Pattarai','கூத்துப் பட்டறை'),description:bi('A space to feature theatre, performance and heritage practice. Official club details and links will be added here.','நாடகம், நிகழ்த்துக்கலை, மரபுப் பயிற்சிகளை அறிமுகப்படுத்தும் இடம். அதிகாரப்பூர்வ விவரங்களும் இணைப்புகளும் பின்னர் சேர்க்கப்படும்.'),url:null },
  { name:bi('Saaral Mandram','சாரல் மன்றம்'),description:bi('A space to feature language, literature and cultural expression. Official club details and links will be added here.','மொழி, இலக்கியம், பண்பாட்டு வெளிப்பாடுகளை அறிமுகப்படுத்தும் இடம். அதிகாரப்பூர்வ விவரங்களும் இணைப்புகளும் பின்னர் சேர்க்கப்படும்.'),url:null },
];
// Community photographs and credits are maintained in photos.js.
export { photos as gallery } from './photos.js';
export const questions = [
  {prompt:bi('Which traditional art is made with dots and looping lines at a doorstep?','வாசலில் புள்ளிகளையும் வளைந்த கோடுகளையும் கொண்டு உருவாக்கப்படும் கலை எது?'),options:[bi('Kolam','கோலம்'),bi('Weaving','நெசவு'),bi('Pottery','மண்பாண்டம்')],answer:0,explanation:bi('Kolam is a threshold art often created using dots and interlacing lines.','கோலம் என்பது புள்ளிகளையும் பின்னிய கோடுகளையும் பயன்படுத்தும் வாசல் கலை.')},
  {prompt:bi('What does “koodai” refer to in Tamil?','தமிழில் “கூடை” என்பது எதைக் குறிக்கிறது?'),options:[bi('A lamp','விளக்கு'),bi('A basket','கூடை'),bi('A song','பாடல்')],answer:1,explanation:bi('Koodai is the Tamil word for basket.','Koodai என்பது கூடையைக் குறிக்கும் தமிழ்ச் சொல்.')},
  {prompt:bi('Which of these is an example of oral tradition?','இவற்றில் வாய்மொழி மரபுக்கு எடுத்துக்காட்டு எது?'),options:[bi('A woven mat','பின்னிய பாய்'),bi('A clay pot','மண்பானை'),bi('A proverb passed between generations','தலைமுறைகள் பகிரும் பழமொழி')],answer:2,explanation:bi('Songs, proverbs and spoken stories can carry knowledge from one generation to another.','பாடல்கள், பழமொழிகள், கதைகள் தலைமுறைகளுக்கு இடையில் அறிவைக் கொண்டு செல்கின்றன.')},
  {prompt:bi('What is flower stringing?','பூத்தொடுத்தல் என்பது என்ன?'),options:[bi('Joining flowers into a garland','மலர்களைச் சரமாக இணைத்தல்'),bi('Dyeing fabric','துணிக்குச் சாயமிடுதல்'),bi('Carving wood','மரத்தில் செதுக்குதல்')],answer:0,explanation:bi('Flower stringing joins flowers using thread to create a strand or garland.','பூத்தொடுத்தல் என்பது நூலால் மலர்களைச் சரமாக அல்லது மாலையாக இணைப்பது.')},
  {prompt:bi('What is a good way to document a shared family recipe?','குடும்பச் சமையல் குறிப்பைப் பதிவு செய்ய சிறந்த வழி எது?'),options:[bi('Leave out the source','பகிர்ந்தவரைக் குறிப்பிடாமல் விடுதல்'),bi('Record ingredients, steps and the contributor’s story','பொருட்கள், செய்முறை, பங்களிப்பாளரின் கதையைப் பதிவு செய்தல்'),bi('Keep only the dish name','உணவின் பெயரை மட்டும் எழுதுதல்')],answer:1,explanation:bi('The practical steps and the person’s story together help preserve the recipe’s context.','செய்முறையும் பகிர்ந்தவரின் கதையும் சேர்ந்து அதன் பின்னணியைப் பாதுகாக்கின்றன.')},
];


// Approved mission and vision. Keep both languages together for editorial updates.
export const purpose = {
  "vision": {
    "en": "To be a shared heritage space at SSN, where students, staff, and non-teaching staff come together to preserve, celebrate, and carry forward the stories, crafts, and culture around us through a micro archive, so that heritage becomes a source of shared pride, livelihood, and lasting value for generations to come.",
    "ta": "SSN-இல் மாணவர்கள், பணியாளர்கள் மற்றும் ஆசிரியரல்லாத பணியாளர்கள் ஒன்றிணைந்து, நம்மைச் சுற்றியுள்ள கதைகள், கைவினைகள் மற்றும் பண்பாட்டை ஒரு சிறு காப்பகத்தின் வழியாகப் பாதுகாத்து, கொண்டாடி, அடுத்த தலைமுறைகளுக்குக் கொண்டு செல்லும் பகிரப்பட்ட மரபுத் தளமாக விளங்குதல்; இதன் மூலம் மரபு, வருங்காலத் தலைமுறைகளுக்குப் பகிரப்பட்ட பெருமை, வாழ்வாதாரம் மற்றும் நிலையான மதிப்பின் ஆதாரமாகத் திகழச் செய்தல்."
  },
  "mission": [
    {
      "en": "Build an inclusive SSN community that makes heritage accessible to all.",
      "ta": "மரபை அனைவரும் அணுகக்கூடிய வகையில், அனைவரையும் உள்ளடக்கிய SSN சமூகத்தை உருவாக்குதல்."
    },
    {
      "en": "Curate a digitized micro archive of stories, crafts, and culture.",
      "ta": "கதைகள், கைவினைகள் மற்றும் பண்பாட்டைத் தொகுத்து, மின்னாக்கம் செய்யப்பட்ட சிறு காப்பகத்தை உருவாக்கிப் பராமரித்தல்."
    },
    {
      "en": "Nurture sustainability by supporting small heritage-based ventures.",
      "ta": "மரபு சார்ந்த சிறு தொழில் முயற்சிகளை ஆதரிப்பதன் மூலம் நிலைத்தன்மையை வளர்த்தல்."
    },
    {
      "en": "Kindle curiosity and cultural learning through the Sandhai portal.",
      "ta": "சந்தை இணையத் தளத்தின் வழியாக ஆர்வத்தையும் பண்பாட்டுக் கற்றலையும் தூண்டுதல்."
    },
    {
      "en": "Support intangible cultural heritage as a steppingstone for future ventures.",
      "ta": "எதிர்கால முயற்சிகளுக்கான படிக்கல்லாக அருவப் பண்பாட்டு மரபை ஆதரித்தல்."
    },
    {
      "en": "Contribute to a sustainable society through a marketplace that creates and preserves value.",
      "ta": "மதிப்பை உருவாக்கிப் பாதுகாக்கும் சந்தையின் வழியாக நிலையான சமூகத்திற்குப் பங்களித்தல்."
    }
  ]
};

// Introductory brief supplied by the SSN Sandhai team.
export const aboutBrief = [
  {
    "en": "SSNandhai is a campus digital archive that documents cultural heritage surrounding SSN, making them accessible through a curation of stories, material crafts, and cultural practices.",
    "ta": "SSNandhai என்பது SSN-ஐச் சுற்றியுள்ள பண்பாட்டு மரபைப் பதிவு செய்யும் வளாக மின்னணுக் காப்பகம். கதைகள், கைவினைப் பொருட்கள் மற்றும் பண்பாட்டுப் பழக்கங்களைத் தொகுத்து வழங்குவதன் மூலம், அவற்றை அனைவரும் அணுகக்கூடியதாக மாற்றுகிறது."
  },
  {
    "en": "Inspired by the traditional sandhai, the bustling local market where people gather to trade, share stories, and exchange knowledge, it brings students, staff, and non-teaching staff together to discover, document, and celebrate the crafts, culture, and stories around us.",
    "ta": "மக்கள் வணிகம் செய்யவும், கதைகளைப் பகிரவும், அறிவைப் பரிமாறவும் கூடும் பரபரப்பான உள்ளூர் சந்தையின் உணர்வில் உருவான இத்தளம், நம்மைச் சுற்றியுள்ள கைவினைகள், பண்பாடு மற்றும் கதைகளைக் கண்டறிந்து, பதிவு செய்து, கொண்டாட மாணவர்கள், பணியாளர்கள் மற்றும் ஆசிரியரல்லாத பணியாளர்களை ஒன்றிணைக்கிறது."
  },
  {
    "en": "SSNsandhai aims to use the virtual space to educate and inspire the student community about our indigenous handicrafts and culture.",
    "ta": "நம் நாட்டின் மரபுவழிக் கைவினைகள் மற்றும் பண்பாடு பற்றிய அறிவையும் ஊக்கத்தையும் மாணவர் சமூகத்திற்கு வழங்க இணையவெளியைப் பயன்படுத்துவதே SSNsandhai-யின் நோக்கம்."
  }
];

export const weavingFeature = {
  "id": "weaving-demonstration",
  "category": "practice",
  "sample": false,
  "kind": {
    "en": "Weaving · Video collection",
    "ta": "நெசவு · காணொளித் தொகுப்பு"
  },
  "title": {
    "en": "Weaving, one strand at a time",
    "ta": "இழை இழையாக நெசவு"
  },
  "summary": {
    "en": "Explore Paavu, Nool izhutthal, weaving machines and a hand-operated loom through Kayalvizhi’s videos.",
    "ta": "Kayalvizhi வழங்கிய காணொளிகள் வழியே பாவு, நூல் இழுத்தல், நெசவு இயந்திரங்கள் மற்றும் கையால் இயக்கப்படும் கைத்தறியை அறியுங்கள்."
  },
  "art": "basket",
  "contributor": {
    "name": "Kayalvizhi M. V.",
    "photo": "/assets/kayalvizhi.jpg",
    "role": {
      "en": "Second-year Electrical and Electronics Engineering · SSN College of Engineering",
      "ta": "இரண்டாம் ஆண்டு மின் மற்றும் மின்னணுவியல் · SSN பொறியியல் கல்லூரி"
    },
    "storyPath": "perspectives/kayalvizhi-life-journey",
    "credit": {
      "en": "Video courtesy of Kayalvizhi M. V. · Second-year EEE, SSN College of Engineering",
      "ta": "காணொளி உதவி: Kayalvizhi M. V. · இரண்டாம் ஆண்டு EEE, SSN பொறியியல் கல்லூரி"
    }
  },
  "body": [
    {
      "en": "Begin with the Paavu video with voiceover, followed by a second view of Paavu. Continue through Nool izhutthal and the weaving process, then explore the pedal weaving machine, the full machine overview and a hand-operated loom.",
      "ta": "முதலில் குரல் விளக்கத்துடன் கூடிய பாவு காணொளியையும், பின்னர் பாவுவின் மற்றொரு பார்வையையும் காணுங்கள். தொடர்ந்து நூல் இழுத்தல், நெசவுச் செய்முறை, கால்மிதி நெசவு இயந்திரம், இயந்திரத்தின் முழுப் பார்வை மற்றும் கையால் இயக்கப்படும் கைத்தறியை அறியுங்கள்."
    }
  ],
  "media": [
    {
      "type": "video",
      "src": "/assets/videos/paavu-voiceover.mp4",
      "title": {
        "en": "Paavu — with voiceover",
        "ta": "பாவு — குரல் விளக்கத்துடன்"
      },
      "caption": {
        "en": "Video courtesy of Kayalvizhi M. V. · Second-year EEE, SSN College of Engineering",
        "ta": "காணொளி உதவி: Kayalvizhi M. V. · இரண்டாம் ஆண்டு EEE, SSN பொறியியல் கல்லூரி"
      },
      "transcript": {
        "ta": "இன்று நம் அன்றாட வாழ்க்கையில நம்ம கையில கிடைக்கக்கூடிய லுங்கி, சேலை, கைலி இதெல்லாம் நெய்து நம்ம கைக்கு வர்றதுக்கு பல செயல் கட்ட முறைகள் இருக்கு. அதுல முதல் கட்டமா இந்த பாவு நெய்யறது வந்து இருக்கு. இந்த பாவு நெய்ஞ்சு அதுக்கப்புறமா அத தறியில ஏத்துன பிறகுதான் நம்மளால அந்த லுங்கி, சேலை இதெல்லாம் நெய்ய முடியும்.\n\nஇதுதான் வந்து அந்த பாவு நெய்யக்கூடிய ஆலை அப்படின்னு சொல்லுவோம்.\n\nஇது மாதிரி நிறைய பேர் வந்து இந்த நெசவுத் தொழிலை சார்ந்துதான் இருக்காங்க. இந்த பாவு நெய்ஞ்சாதான் அவங்களுக்கு வந்து வருமானம் கிடைக்கும்.",
        "en": "Today, for items like lungis, sarees, and kailis that reach our hands in our everyday lives to be woven and come to us, there are many operational stages/methods. Among them, as the first stage, there is this weaving/preparing of paavu. Only after weaving/preparing this paavu and mounting it onto the loom (thari) can we weave those lungis, sarees, and such.\n\nThis is what we call the workshop/mill (aalai) where that paavu is woven/prepared.\n\nLike this, many people depend on this weaving trade. Only if this paavu is woven/prepared will they get an income."
      },
      "width": 720,
      "height": 1280
    },
    {
      "type": "video",
      "src": "/assets/videos/paavu-3.mp4",
      "title": {
        "en": "Paavu — a closer look",
        "ta": "பாவு — ஒரு நெருக்கமான பார்வை"
      },
      "caption": {
        "en": "Video courtesy of Kayalvizhi M. V. · Second-year EEE, SSN College of Engineering",
        "ta": "காணொளி உதவி: Kayalvizhi M. V. · இரண்டாம் ஆண்டு EEE, SSN பொறியியல் கல்லூரி"
      },
      "width": 720,
      "height": 1280
    },
    {
      "type": "video",
      "src": "/assets/videos/nool-izhaithal.mp4",
      "title": {
        "en": "Nool izhutthal",
        "ta": "நூல் இழுத்தல்"
      },
      "caption": {
        "en": "First 20 seconds · Video courtesy of Kayalvizhi M. V. · Second-year EEE, SSN College of Engineering",
        "ta": "முதல் 20 வினாடிகள் · காணொளி உதவி: Kayalvizhi M. V. · இரண்டாம் ஆண்டு EEE, SSN பொறியியல் கல்லூரி"
      },
      "width": 1080,
      "height": 1920
    },
    {
      "type": "video",
      "src": "/assets/videos/weaving-kayalvizhi-2.mp4",
      "title": {
        "en": "The weaving process",
        "ta": "நெசவுச் செய்முறை"
      },
      "caption": {
        "en": "Video courtesy of Kayalvizhi M. V. · Second-year EEE, SSN College of Engineering",
        "ta": "காணொளி உதவி: Kayalvizhi M. V. · இரண்டாம் ஆண்டு EEE, SSN பொறியியல் கல்லூரி"
      },
      "width": 720,
      "height": 1280
    },
    {
      "type": "video",
      "src": "/assets/videos/pedal-weaving-machine.mp4",
      "title": {
        "en": "Working of a pedal weaving machine",
        "ta": "கால்மிதி நெசவு இயந்திரத்தின் செயல்பாடு"
      },
      "caption": {
        "en": "Video courtesy of Kayalvizhi M. V. · Second-year EEE, SSN College of Engineering",
        "ta": "காணொளி உதவி: Kayalvizhi M. V. · இரண்டாம் ஆண்டு EEE, SSN பொறியியல் கல்லூரி"
      },
      "width": 720,
      "height": 1280
    },
    {
      "type": "video",
      "src": "/assets/videos/weaving-machine-overview.mp4",
      "title": {
        "en": "An overview of the weaving machine",
        "ta": "நெசவு இயந்திரத்தின் முழுப் பார்வை"
      },
      "caption": {
        "en": "Video courtesy of Kayalvizhi M. V. · Second-year EEE, SSN College of Engineering",
        "ta": "காணொளி உதவி: Kayalvizhi M. V. · இரண்டாம் ஆண்டு EEE, SSN பொறியியல் கல்லூரி"
      },
      "width": 720,
      "height": 1280
    },
    {
      "type": "video",
      "src": "/assets/videos/hand-operated-loom.mp4",
      "title": {
        "en": "Handloom — the hand-operated loom",
        "ta": "கைத்தறி — கையால் இயக்கப்படும் தறி"
      },
      "caption": {
        "en": "Video courtesy of Kayalvizhi M. V. · Second-year EEE, SSN College of Engineering",
        "ta": "காணொளி உதவி: Kayalvizhi M. V. · இரண்டாம் ஆண்டு EEE, SSN பொறியியல் கல்லூரி"
      },
      "width": 1280,
      "height": 720
    },
    {
      "type": "video",
      "src": "/assets/videos/weaving.mp4",
      "title": {
        "en": "Weaving — another view",
        "ta": "நெசவு — மற்றொரு பார்வை"
      },
      "caption": {
        "en": "Video courtesy of Kayalvizhi M. V. · Second-year EEE, SSN College of Engineering",
        "ta": "காணொளி உதவி: Kayalvizhi M. V. · இரண்டாம் ஆண்டு EEE, SSN பொறியியல் கல்லூரி"
      },
      "width": 720,
      "height": 1280
    }
  ]
};
export const heritageGames = {
  paramapadam: {url:'https://paramapadam-client.vercel.app/',credit:bi('Game by Sanjana Y','விளையாட்டு உருவாக்கம்: Sanjana Y'),name:bi('Paramapadam','பரமபதம்'), ...{"teaser":{"en":"Also play Paramapadam, a traditional Indian game of snakes and ladders.","ta":"பாம்புகளும் ஏணிகளும் இடம்பெறும் பாரம்பரிய இந்திய விளையாட்டான பரமபதத்தையும் விளையாடுங்கள்."},"brief":{"en":"Paramapadam is a traditional Indian board game known today as Snakes and Ladders. Players take turns rolling dice and moving towards the final square, climbing ladders and sliding down snakes along the way. Traditional versions also conveyed a moral lesson: ladders represented good deeds, while snakes represented bad deeds. It brings chance, anticipation and a piece of our cultural heritage to the board.","ta":"பரமபதம் என்பது இன்று பாம்பு–ஏணி விளையாட்டு என்று அறியப்படும் பாரம்பரிய இந்தியப் பலகை விளையாட்டு. வீரர்கள் மாறி மாறிப் பகடையை உருட்டி, இறுதிக் கட்டத்தை நோக்கி நகர்வார்கள். வழியில் ஏணிகள் மேலே ஏற்றும்; பாம்புகள் கீழே இறக்கும். பாரம்பரிய வடிவங்களில் ஏணிகள் நற்செயல்களையும் பாம்புகள் தீய செயல்களையும் குறிக்கும் அறநெறிப் பாடமும் இருந்தது. வாய்ப்பு, எதிர்பார்ப்பு, நம் பண்பாட்டு மரபு ஆகியவை இந்த விளையாட்டில் ஒன்றிணைகின்றன."},"source":"https://www.indianheritage.gov.sg/en/-/media/parama-pada-sopanam.pdf?la=en"}}
};

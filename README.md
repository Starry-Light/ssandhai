# SSN Sandhai



A responsive English/Tamil heritage website, prepared for deployment on Vercel. Static HTML, CSS and JavaScript modules; no third-party runtime dependencies, database or admin panel.



## Run locally



Use Node.js 20 or later.



```sh

npm run dev

```



Open http://127.0.0.1:5173. Production build and checks:



```sh

npm run build

npm test

```



Tests cover bilingual content, links to local assets, the full Saaral feature, rendering every public route, the language switch, archive filtering and a complete quiz attempt. The interaction tests use a lightweight document stub; they do not replace browser visual testing.



## Deploy to Vercel



Import **Starry-Light/ssandhai** into Vercel. Choose **Other** as the framework, build command **npm run build**, and output directory **dist**. The included vercel.json supplies these settings and supports direct visits to article and other page URLs. No environment variables are required.



## Edit content



- **src/content.js**: categories, sample stories, event announcements, club descriptions, quiz, contact details and logo paths.\n- **src/photos.js**: community photo captions, dimensions, source references and bilingual photographer credits.

- **src/community.js**: team profiles, Kayalvizhi’s contributor profile and her personal account, preserved verbatim in English.\n- **src/saaral-story.js**: the complete supplied Saaral feature, with a Tamil translation. The standalone stray word “canvas” was removed from the supplied copy.

- **styles.css**: colours, layout, typography and responsive rules.

- **assets/**: illustrations, future photographs, logos and media.



Use `bi('English text', 'தமிழ் உரை')` for visitor-facing copy. Add entries in code and redeploy. The site remembers language preference locally; no visitor data is sent to a backend.



The People page is active, with Dr. Nimeshika Venkatesan as Principal Investigator and Irfan Akthar A, Akshayalakshmi S and Sanjana Y as the student team. Student introductions are short learning reflections; no testimonials are invented. The approved mission and vision are in `purpose` in src/content.js; the homepage introduces the vision and the About page presents the full vision and six mission points. Event examples and sample editorial entries are labelled. Saaral's upcoming event has no invented date, venue or registration. Product pages are informational showcases with no checkout.



## Logos



The right header uses the approved SSN Sandhai marketplace logo at assets/sandhai-logo.png. It combines a market canopy, woven basket and the bilingual Sandhai wordmark. The left SSN SVG remains a temporary text approximation; replace it with the official supplied SSN image before public launch:



1. Save the official supplied SSN image as **assets/ssn-logo.png** and change `settings.ssnLogo` in src/content.js.

The Sandhai logo path is configured in `settings.sandhaiLogo` and scales responsively for mobile headers.



The original SSN attachment could not be downloaded from the restricted build environment, so it is not represented as an official image in this source.



## Photos and multimedia



The archive contains 37 distinct community photographs of Saaral, with photographer credits supplied by contributor folders. Four photographs without a named contributor are credited to the SSN Photography Club. Unrelated craft and food examples retain their SVG illustrations. To add a community photo, save a compressed WebP file in assets/photos and add its metadata to src/photos.js, including id, src, width, height, title, alt, group and credit in both languages. Set an article’s `photo` field to the photo ID to display it with its credit. Do not infer a photographer from a similar filename.



Articles accept an optional `media` array:



```js

media: [{

  type: 'video', // or 'audio'

  src: '/assets/interview.mp4',

  poster: '/assets/interview-poster.jpg',

  caption: bi('A conversation about Saaral', 'சாரல் பற்றிய உரையாடல்'),

  transcript: bi('English transcript…', 'தமிழ் எழுத்துப்பதிவு…'),

  tracks: [

    { src: '/assets/interview-en.vtt', lang: 'en', label: 'English' },

    { src: '/assets/interview-ta.vtt', lang: 'ta', label: 'தமிழ்' }

  ]

}]

```



Publish media only with contributor permission. Include captions for video and transcripts for spoken media. Large videos can use an HTTPS media URL.



Set `settings.contactEmail`, `settings.socialLinks`, and each club's `url` when approved official details are available. Until then the site explains that contact information is forthcoming; it has no nonfunctional submission forms.



Google Fonts is an optional external enhancement; system and Tamil font fallbacks keep the site usable when it is unavailable.



## Before launch



Replace the SSN logo placeholder; review Tamil translations with the team; add approved contact details and photographs; replace or approve remaining sample content; check the deployed site visually at desktop and mobile sizes.



## Community photo processing\n\nThe supplied OneDrive_1_11-30-2026 folder contains originals, renamed selections and duplicate copies. Exact SHA-256 duplicates were removed before publication. The 37 distinct photographs were auto-oriented and compressed to WebP quality 82, with a maximum dimension of 1600 pixels and no upscaling. Published copies total 3,777,684 bytes versus 376,687,996 bytes for the distinct originals (99.0% reduction). Original files are unchanged and excluded from Git and the production build. Embedded EXIF data is not copied to the web images.\n\nCredits follow named contributor folders. Exact duplicate content lets renamed selections retain their original photographer. Four unmatched selections have no recorded photographer; no attribution was guessed. See PHOTO_CREDITS.md for the source mapping. Photo captions are descriptive: filenames alone are not treated as proof of a performance type when the image visibly differs.\n

## Weaving video and heritage games



The Practice page includes the weaving demonstration at /practice/weaving-demonstration. Its approximately 20-second original was transcoded to H.264/AAC at 720p (1.2 Mbps video, 96 kbps audio), reducing 49,802,932 bytes to 3,190,244 bytes. The MP4 metadata is placed before the media data for faster startup. The player uses native controls, metadata-only preload and no autoplay. The original file remains unchanged and is excluded from Git. Video contributor information was not supplied and is labelled as unrecorded. Edit weavingFeature in src/content.js to update the caption or add contributor details.



Paramapadam is linked from the homepage, heritage quiz page and footer. The game opens in a new tab; the URL is maintained in heritageGames in src/content.js.


## Kayalvizhi’s weaving collection and personal account

The weaving Practice feature now contains eight videos. The seven contributed recordings are ordered as follows: Paavu with voiceover; Paavu 3; Nool izhutthal; weaving by Kayalvizhi; pedal weaving machine; full machine overview; hand-operated loom. The previous short weaving recording remains at the end. All carry Kayalvizhi M. V.’s name and second-year EEE / SSN College of Engineering attribution. Her photograph and a link to her personal account appear above the collection.

The seven originals total 973,842,480 bytes; the H.264/AAC web copies total 55,945,133 bytes. All recordings remain full length except Nool izhutthal, which now shows the first 20 seconds, with normal frame/audio timing rounding. Voiceover audio remains. Paavu with voiceover now includes a supplied Tamil transcript and English translation in its expandable transcript section, selected by the site language switch. The supplied wording is preserved; weaving terminology has not been independently verified. No timed captions have been added. MP4 metadata is moved to the beginning for faster startup, and all but the first player use preload="none". Root-level original MP4 files are excluded from Git and the build.

“My Life Journey – The Story of a Powerloom Weaver\'s Daughter” is attributed to Kayalvizhi M. V. Its title and all 15 English paragraphs are unchanged. In Tamil mode, the surrounding interface is translated, while the original contribution stays in English with an explanatory note. Handloom and powerloom terminology follows the supplied material; the autobiography is a first-person contribution rather than an editorial rewrite.

Six new videos use 720p at 1.2 Mbps. Nool izhutthal was rebuilt directly from the unchanged original as a first-20-second excerpt at 1080 × 1920, H.264 video targeting 3.4 Mbps and AAC audio at 128 kbps. Its approximately 9.2 MB web copy replaces the previous full-length 540p copy, preserves portrait orientation and the excerpt’s audio, and keeps MP4 metadata before the media data for faster startup. The published caption retains the contributor credit; the “First 20 seconds” label was removed at the team’s request while the clip remains unchanged.


## Performance introductions

`src/folk-arts.js` contains short English/Tamil introductions for Oyilattam, Karagattam, Kavadi Attam, Silambam, Fire Silambam and Parai Isai. Each is a published Practice entry with its own photo, credit and bilingual description page at `/practice/<art-id>`. The Saaral feature links to these entries, and descriptions also appear in the photo viewer for explicitly mapped photos. General stage photos are not assigned an art form. The supplied Saaral feature text remains unchanged. Background references: [Thanjavur Tourism Promotion Council](https://thanjavurtourism.org/folk-arts/) and [Silambam Federation](https://www.silambamfederation.org/rules-and-regulations).

Paramapadam credits Sanjana Y on the homepage, quiz page and footer in both interface languages. The credit is maintained in `heritageGames.paramapadam.credit` in `src/content.js`.


## Team portraits

Dr. Nimeshika Venkatesan’s portrait uses the supplied `IMG_3570.HEIC`; Irfan Akthar A’s uses `Irfan_Pic.jpg`. Browser-compatible WebP copies are in `assets/`. Both appear in black and white through CSS, preserving the original photo files. Nimeshika’s profile is shown on About and People; Irfan’s photo appears on People.


## Consolidated heritage updates

- `src/dance-articles.js` contains the supplied Oyilāṭṭam, Kāvaḍi Āṭṭam, Karakāṭṭam and Cilampāṭṭam articles, with light language corrections, preserved diacritics and credit to Akshayalakshmi S. The supplied English contributions remain in English in Tamil mode, with an explanatory note. Fire Cilampam uses the corresponding paragraph from the same contribution. Source links are attached to each article.
- The requested archive originals are paired with their Practice articles: Oyilattam uses saaral-18 and saaral-19; Kavadi uses saaral-31 and saaral-32; Karagattam uses saaral-25 and saaral-26, plus the supplied Karagam_PC_NV detail photo credited to Dr. Nimeshika Venkatesan.
- `src/koodai-story.js` replaces the sample Product entry with the supplied wire basket, made in 2023 for Dr. Nimeshika Venkatesan by the spouse of SSN non-teaching staff member Shanmugam. Three selected photos from the supplied basket folder are published as WebP. No photographer or maker name beyond the supplied information is inferred. The Homegrown and ELLE articles are linked for comparison. Basket originals and ZIP are ignored and excluded from the build.
- `src/pallanguzhi.js` contains the supplied game writeup and link, credited to Sanjana Y. Pallanguzhi is discoverable from the homepage, quiz page, footer and its own Practice article. Its board illustration is an SVG, not a screenshot of the external game.
- `src/vibrations.js` links the Heritage and campus culture edition of Vibrations, Department of Science and Humanities, SSN, under Perspectives. The Canva edition opens externally.


## Original capture dates

`src/capture-dates.js` records date-only values recovered from original source metadata: 37 Saaral photographs, Dr. Nimeshika’s portrait and three basket photographs use EXIF DateTimeOriginal; eight original weaving recordings use their original MP4 media creation headers. Website upload times, filesystem modification times, ZIP/OneDrive folder names and screenshot filenames are not used as capture dates. Web images still omit embedded EXIF metadata.

`src/documentation.js` validates and formats dates. Published photographs (including archive tiles/viewer, article galleries, covers and portraits, but not team portraits) and videos display “Documented on”. Missing capture dates display “Date not recorded”, with equivalent Tamil copy. Published articles have their own documentation date rather than inheriting a hero photograph’s date. Murugesan’s Saaral interview is explicitly labelled “Interview documented on: Date not recorded”; its date has not been supplied. Kayalvizhi’s personal account is dated 1 December 2026. Set an article’s `documentedOn` to a confirmed YYYY-MM-DD value to update it. Do not substitute the interview portrait date or Word document creation time.

About text uses SSN Sandhai consistently. Mission action words are emphasised in both languages without rewriting the approved mission statements. Game copy awaits future contributions; Nagapandi’s interview remains unpublished until supplied.

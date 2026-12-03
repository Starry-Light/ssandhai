import { bi } from './content.js';

export const pallanguzhiGame = {
  name: bi('Pallanguzhi', 'பல்லாங்குழி'),
  url: 'https://palanguzhi-peach.vercel.app/',
  credit: bi('Game by Sanjana Y', 'விளையாட்டு உருவாக்கம்: Sanjana Y'),
  brief: bi('A traditional game of fourteen pits, shells, counting and strategy, reimagined as a shared digital board.', 'பதினான்கு குழிகள், சிப்பிகள், எண்ணிக்கை, வியூகம் ஆகியவற்றை இணைக்கும் பாரம்பரிய விளையாட்டு, இருவர் இணைந்து விளையாடும் மின்னணு வடிவில்.'),
  articlePath: 'practice/pallanguzhi'
};

const paragraphs = [
  "Pallanguzhi is one of those traditional games where the simplest-looking board can hide a surprising amount of strategy and mathematical puzzlement. Played for generations across South India, particularly in Tamil households, Pallanguzhi uses a board with 14 small pits and counters traditionally made from shells, seeds, or similar small objects. Players pick up the counters from one pit and distribute them one by one across the board. Along the way, they have to count, remember previous moves, anticipate what will happen next, and decide which pit to play from. The game is about more than just winning; it is also about rhythm, counting, concentration, and the experience of physically playing together with your loved ones, especially your grandma who tells thrilling tales to go with the game.",
  "In Sandhai, we wanted to keep that physical character instead of turning Pallanguzhi into a game where the player simply clicks a button and watches the numbers change. The digital board recreates the 14-pit structure, with individual shells represented as 3D objects. When a player selects a pit, the shells are visibly picked up and distributed across the board. The player then manually selects the next pit as the sowing process continues, closely reflecting the sequence of actions in the physical game. This makes the shells, pits, and movement part of the gameplay itself rather than treating them as decorative elements.",
  "At the beginning of a turn, the player chooses one of their pits and picks up all the shells in it. The shells are then sown one at a time into the following pits, moving around the board in sequence. When the sowing reaches a pit that contains shells, the player picks those up and continues the process. This continues until the rules of the game determine that the turn has reached its stopping condition, after which the collected shells are moved into the player's storage area. The gameplay is made all the more interesting with components like Pasu and Paandi.",
  "The digital game is built using React, React Three Fiber, Three.js, Drei, Rapier, and Socket.IO, with a Node.js-based backend maintaining the shared multiplayer game state. The server determines the legal sequence of actions and keeps both players synchronised, while the frontend turns each action into a visible interaction. Individual shells can be animated as they are picked up, moved between pits, collected, and transferred into storage. Socket.IO allows two players to share the same game state in real time, bringing back an important part of what makes traditional Pallanguzhi special: it is a game meant to be played with another person, sitting across the board and responding to each other's moves."
];

export const pallanguzhiArticle = {
  id: 'pallanguzhi', category: 'practice', sample: false,
  art: 'pallanguzhi',
  kind: bi('Traditional games', 'பாரம்பரிய விளையாட்டுகள்'),
  title: pallanguzhiGame.name, summary: pallanguzhiGame.brief,
  credit: pallanguzhiGame.credit,
  bodyLanguage: 'en',
  originalLanguageNote: 'வழங்கப்பட்ட விளையாட்டு அறிமுகம் ஆங்கிலத்தில் கீழே தரப்பட்டுள்ளது.',
  externalUrl: pallanguzhiGame.url,
  externalLabel: bi('Play Pallanguzhi', 'பல்லாங்குழி விளையாடுங்கள்'),
  sections: [
    { paragraphs: [bi(paragraphs[0], paragraphs[0]), bi(paragraphs[1], paragraphs[1])] },
    { heading: bi('Gameplay', 'Gameplay'), paragraphs: [bi(paragraphs[2], paragraphs[2])] },
    { heading: bi('Building a shared digital board', 'Building a shared digital board'), paragraphs: [bi(paragraphs[3], paragraphs[3])] }
  ]
};

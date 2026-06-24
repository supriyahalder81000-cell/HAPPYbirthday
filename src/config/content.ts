/**
 * ───────────────────────────────────────────────────────────────
 *  💙 EDIT EVERYTHING HERE 💙
 *  This is the ONE file you change to make the whole experience yours.
 *  Replace the text and paste your own links. Nothing else needs editing.
 * ───────────────────────────────────────────────────────────────
 */

export const content = {
  /* The birthday boy + you */
  recipientName: 'Ali',
  yourName: 'MIMI' /* REPLACE: sign your name here */,

  /* Where you both are (shown on the rotating Earth) */
  herCity: { name: 'India', label: 'Me 🇮🇳' },
  hisCity: { name: 'Dubai', label: 'Ali 🇦🇪' },

  /* The password to unlock the experience + the romantic riddle shown as the hint */
  password: 'lunali',
  riddle:
  'Two names met and became one. What are we called?' /* answer = the password above */,

  /* 🎵 Your special song — paste a direct .mp3 URL (leave '' to keep the default) */
  songUrl: '' /* REPLACE: link to "our song" */,

  /* 🎤 Your recorded voice that plays AFTER he blows the candle */
  voiceMessageUrl: '' /* REPLACE: your recorded birthday voice note (.mp3) */,
  /* Optional: your voice saying "Make a wish and blow the candle" before the countdown */
  cakeIntroVoiceUrl: '' /* REPLACE (optional) */,

  /* 🎬 Your recorded video message */
  videoUrl: '' /* REPLACE: your video message (.mp4) */,

  /* 💌 The opening love letter (Section 2) */
  loveLetter: [
  'My dearest Ali,',
  "If you're reading this, it means you said the magic words, my love — words I treasure every single time.",
  'I just want to say: FORGIVE ME for the things that made you hurt because of me.',
  "As you're living so far I can't kiss your forehead and say happy birthday, but distance can't take away my love for you.",
  'I made this for you, my love. HAPPY 27th BIRTHDAY — ALWAYS WITH YOU.',
  'You are as special as the moon is to the whole world.'
  ],


  /* 💖 The final hidden letter (Section 11) */
  hiddenLetter:
  'Ali, I never knew what home felt like until it became a person. You are my safest place, my favorite hello, my hardest goodbye, and my forever. Happy Birthday, my love.',

  /* 📸 Photos of you two — paste your own image URLs */
  galleryPhotos: [
  {
    url: 'https://images.unsplash.com/photo-1518133835878-5a93ac3f000c?q=80&w=800&auto=format&fit=crop',
    title: 'Our First Hello'
  },
  {
    url: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?q=80&w=800&auto=format&fit=crop',
    title: 'That Summer'
  },
  {
    url: 'https://images.unsplash.com/photo-1494774157365-9e04c6720e47?q=80&w=800&auto=format&fit=crop',
    title: 'Late Night Calls'
  },
  {
    url: 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?q=80&w=800&auto=format&fit=crop',
    title: 'The Airport Hug'
  }]
  /* REPLACE each url + title with your real moments (add as many as you like) */,

  /* ⏳ Your story timeline (Section 3) */
  story: [
  {
    year: '2021',
    title: 'The First Hello',
    desc: 'Two cities, one beginning.'
  },
  {
    year: '2022',
    title: 'Falling Deeper',
    desc: 'Dubai to India, every single day.'
  },
  {
    year: '2023',
    title: 'A Thousand Miles',
    desc: 'Distance means so little when someone means so much.'
  },
  {
    year: '2024',
    title: 'Forever',
    desc: 'Building our future, one call at a time.'
  }],


  /* 💞 Reasons you love him (Section 6) */
  reasons: [
  'The way you make me laugh even when I am sad.',
  'Your endless patience and understanding.',
  'How you look at me like I am the only person in the world.',
  'Your passion for everything you love.',
  'The way you support every one of my dreams.',
  'Because you, Ali, are my home.'],


  /* ☁️ Dreams for your future (Section 9) */
  dreams: [
  'Wake up next to you',
  'Close the distance for good',
  'Travel the world together',
  'Grow old side by side'],


  /* 🥚 Hidden easter egg message (e.g. revealed by tapping the crystal heart a few times) */
  easterEgg: 'P.S. I loved you before this page even loaded. 💙'
};

export type Content = typeof content;
export const DIFFICULTY_CONFIG = {
  easy: {
    id: 'easy',
    snippetDuration: 22,
    maxListens: Infinity,
    basePoints: 100,
    streakBonus: 20,
    allowHint: true,
    accent: '#22C55E',
  },
  medium: {
    id: 'medium',
    snippetDuration: 14,
    maxListens: 3,
    basePoints: 150,
    streakBonus: 35,
    allowHint: true,
    accent: '#F59E0B',
  },
  hard: {
    id: 'hard',
    snippetDuration: 7,
    maxListens: 2,
    basePoints: 250,
    streakBonus: 60,
    allowHint: false,
    accent: '#EF4444',
  },
};

export const SONGS = [
  // ================= EASY (8 Mega-Hits Across Generations) =================
  {
    id: 'yalla-uchquduq',
    title: 'Uchquduq',
    artist: 'Yalla',
    year: 1982,
    era: 'classic',
    difficulty: 'easy',
    snippetStart: 0,
    audioUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/b4/a4/ee/b4a4eea7-cef9-1dfc-a8d9-9a3010805d70/mzaf_1010583997201430544.plus.aac.p.m4a',
    coverUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music/6c/c1/f7/mzi.rttvbmzr.tif/300x300bb.jpg',
  },
  {
    id: 'tohir-sodiqov-bolalar',
    title: 'Bolalar',
    artist: 'Tohir Sodiqov',
    year: 1996,
    era: 'classic',
    difficulty: 'easy',
    snippetStart: 0,
    audioUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/b0/f1/5b/b0f15b1a-3cee-fa4b-201e-c308366b6661/mzaf_6851762471330499459.plus.aac.p.m4a',
    coverUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/a3/01/93/a3019345-c540-3016-0d6b-7dd81495f01c/cover.jpg/300x300bb.jpg',
  },
  {
    id: 'setora-sen-borsan',
    title: 'Sen Borsan',
    artist: 'Setora',
    year: 2000,
    era: 'golden',
    difficulty: 'easy',
    snippetStart: 0,
    audioUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview112/v4/35/2c/72/352c72c0-05e4-5959-dfb3-a6616bfda5d3/mzaf_16323307935592650530.plus.aac.p.m4a',
    coverUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/81/78/3f/81783f7d-da40-c243-5871-2d65ea95708d/cover.jpg/300x300bb.jpg',
  },
  {
    id: 'sevara-ulugimsan-vatanim',
    title: 'Ulugimsan Vatanim',
    artist: 'Sevara Nazarkhan',
    year: 2000,
    era: 'classic',
    difficulty: 'easy',
    snippetStart: 0,
    audioUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/77/c2/3a/77c23a28-f229-0704-bea1-d710442ad3d2/mzaf_16847025875182634846.plus.aac.p.m4a',
    coverUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/3d/e6/20/3de62009-2acf-7c82-a78e-a6fe34690210/859798459855_cover.jpg/300x300bb.jpg',
  },
  {
    id: 'ulugbek-bemor',
    title: 'Bemor',
    artist: "Ulug'bek Rahmatullaev",
    year: 2012,
    era: 'golden',
    difficulty: 'easy',
    snippetStart: 0,
    audioUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/d2/fb/b5/d2fbb57f-7523-158f-64c4-df54ae763353/mzaf_12002360434462546109.plus.aac.p.m4a',
    coverUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/2f/31/27/2f3127a9-c0c6-c0a0-b279-6e72e778b817/artwork.jpg/300x300bb.jpg',
  },
  {
    id: 'xamdam-maktabimda',
    title: 'Maktabimda',
    artist: 'Xamdam Sobirov',
    year: 2021,
    era: 'modern',
    difficulty: 'easy',
    snippetStart: 0,
    audioUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/31/a7/de/31a7de8e-c2fb-039f-55f6-fbe731467c63/mzaf_618920908434187839.plus.aac.p.m4a',
    coverUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/b4/9b/9b/b49b9b62-ff91-d631-c67c-ab6e48d8e9e7/8720205899866.jpg/300x300bb.jpg',
  },
  {
    id: 'jaloliddin-yor-bizdan-ketdi',
    title: 'Yor Bizdan Ketdi',
    artist: 'Jaloliddin Ahmadaliyev',
    year: 2021,
    era: 'modern',
    difficulty: 'easy',
    snippetStart: 0,
    audioUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/49/b6/45/49b64514-11c5-f930-0c8c-4729012737c8/mzaf_14938650203726403215.plus.aac.p.m4a',
    coverUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/31/b7/bc/31b7bc66-7790-3235-9523-96142f013f0d/cover.jpg/300x300bb.jpg',
  },
  {
    id: 'konsta-odamlar-nima-deydi',
    title: 'Odamlar Nima Deydi?!',
    artist: 'Konsta & Timur Alixonov',
    year: 2022,
    era: 'modern',
    difficulty: 'easy',
    snippetStart: 0,
    audioUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/ef/02/40/ef024020-2d06-a653-060f-fba3729c75a0/mzaf_6165439345482892743.plus.aac.p.m4a',
    coverUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/24/98/bf/2498bf92-3100-95b2-1a00-137b3173b411/cover.jpg/300x300bb.jpg',
  },

  // ================= MEDIUM (8 Beloved Hits Across Eras) =================
  {
    id: 'yulduz-onamga-aytmang',
    title: 'Onamga aytmang',
    artist: 'Yulduz Usmonova',
    year: 2025,
    era: 'classic',
    difficulty: 'medium',
    snippetStart: 4,
    audioUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/fd/1a/79/fd1a797b-7905-6b9e-daa9-dd8c5939e828/mzaf_14326219317630365068.plus.aac.p.m4a',
    coverUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/7f/bd/12/7fbd1253-c61d-7ac5-ef32-0ba1a14f3211/8721416701948.jpg/300x300bb.jpg',
  },
  {
    id: 'shakhzoda-hayot-ayt',
    title: 'Hayot Ayt',
    artist: 'Shakhzoda',
    year: 2005,
    era: 'golden',
    difficulty: 'medium',
    snippetStart: 4,
    audioUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/16/15/5b/16155b47-7890-6775-2985-5ba82cbb4af4/mzaf_15772643636812599704.plus.aac.p.m4a',
    coverUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/5f/e2/fd/5fe2fda0-7278-a3a5-76fb-3400ca342112/cover.jpg/300x300bb.jpg',
  },
  {
    id: 'shohruhxon-lola-yiglar-osmon',
    title: "Yig'lar Osmon",
    artist: 'Shohruhxon & Lola Yuldasheva',
    year: 2011,
    era: 'golden',
    difficulty: 'medium',
    snippetStart: 4,
    audioUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/7d/f1/16/7df116ca-19d7-e5c9-28a4-17a7daf96b43/mzaf_4016682346480229326.plus.aac.p.m4a',
    coverUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/04/db/90/04db9074-de89-1f41-05f4-d1701164c972/cover.jpg/300x300bb.jpg',
  },
  {
    id: 'shohruhxon-yulduzlar',
    title: 'Yulduzlar',
    artist: 'Shohruhxon',
    year: 2015,
    era: 'golden',
    difficulty: 'medium',
    snippetStart: 4,
    audioUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/e7/d3/3c/e7d33c60-2d5c-69c0-eeb3-5f7062e1e7e1/mzaf_931773384653341597.plus.aac.p.m4a',
    coverUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/d8/38/2b/d8382b06-1d12-87ae-f21c-19d5b3caf5cf/cover.jpg/300x300bb.jpg',
  },
  {
    id: 'ummon-xiyonat',
    title: 'Xiyonat',
    artist: 'Ummon',
    year: 2011,
    era: 'golden',
    difficulty: 'medium',
    snippetStart: 4,
    audioUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/76/a4/c9/76a4c900-6c7a-9f4b-b3c5-7aab315099ff/mzaf_12211812934713169213.plus.aac.p.m4a',
    coverUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/f2/76/fc/f276fcf0-1c79-01fa-2ee0-8eab600efcd6/cover.jpg/300x300bb.jpg',
  },
  {
    id: 'rayhon-tomchi',
    title: 'Tomchi',
    artist: 'Rayhon',
    year: 2018,
    era: 'golden',
    difficulty: 'medium',
    snippetStart: 4,
    audioUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/14/9c/9f/149c9f0e-f03f-0987-0078-fb76da027217/mzaf_8067640108722058861.plus.aac.p.m4a',
    coverUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/8f/35/28/8f3528ad-8758-dbea-4a4c-c5ef836283c4/cover.jpg/300x300bb.jpg',
  },
  {
    id: 'munisa-konsta-oylamading',
    title: "O'ylamading",
    artist: 'Munisa Rizayeva & Konsta',
    year: 2023,
    era: 'modern',
    difficulty: 'medium',
    snippetStart: 4,
    audioUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview126/v4/0a/b0/4a/0ab04a75-05a0-971a-043a-a27263277faa/mzaf_9105228133848752098.plus.aac.p.m4a',
    coverUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/6d/aa/89/6daa8927-612c-9bd5-c9e0-d9ff7bf4e86c/cover.jpg/300x300bb.jpg',
  },
  {
    id: 'doston-kozmunchogim',
    title: "Ko'zmunchog'im",
    artist: 'Doston Ergashev',
    year: 2022,
    era: 'modern',
    difficulty: 'medium',
    snippetStart: 4,
    audioUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview126/v4/9b/7b/9a/9b7b9a64-7204-9cbf-8ac1-ffd12f8b05f1/mzaf_16575056135236366401.plus.aac.p.m4a',
    coverUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/b1/9e/59/b19e59e8-ae90-17fb-7360-1b7d9bf6c363/cover.jpg/300x300bb.jpg',
  },

  // ================= HARD (8 Classic Gems & Deep Cuts) =================
  {
    id: 'yalla-shahrisabz',
    title: 'Shahrisabz',
    artist: 'Yalla',
    year: 1995,
    era: 'classic',
    difficulty: 'hard',
    snippetStart: 8,
    audioUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/1c/99/7e/1c997e6c-1daa-12f3-e019-3130ccc84c86/mzaf_13942831893105484344.plus.aac.p.m4a',
    coverUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/f3/24/16/f32416a5-c95a-4060-d1b3-20e63a8994a7/mzi.ftfblrte.tif/300x300bb.jpg',
  },
  {
    id: 'sherali-birinchi-muhabbatim',
    title: 'Birinchi Muhabbatim',
    artist: "Sherali Jo'rayev",
    year: 1986,
    era: 'classic',
    difficulty: 'hard',
    snippetStart: 8,
    audioUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/4a/eb/99/4aeb99b0-8da0-5c35-ee93-9a7dc4aae7b8/mzaf_13424002170758426101.plus.aac.p.m4a',
    coverUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/e0/de/de/e0dede07-9084-7fc3-f07c-b9464b42dbd1/cover.jpg/300x300bb.jpg',
  },
  {
    id: 'nasiba-barigal',
    title: 'Barigal',
    artist: 'Nasiba Abdullayeva',
    year: 2005,
    era: 'classic',
    difficulty: 'hard',
    snippetStart: 8,
    audioUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/33/d1/64/33d16459-a8fa-0ef1-3e9f-23b17fa6ce15/mzaf_259097518521824570.plus.aac.p.m4a',
    coverUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/a7/a4/d4/a7a4d4e9-4591-627c-4a28-eba7234b0f01/cover.jpg/300x300bb.jpg',
  },
  {
    id: 'botir-zokirov-rano',
    title: "Ra'no (Remix)",
    artist: 'Botir Zokirov',
    year: 2022,
    era: 'classic',
    difficulty: 'hard',
    snippetStart: 8,
    audioUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview112/v4/b7/e2/3b/b7e23bf1-8a84-6d64-f482-e99f344dce32/mzaf_697894183113598509.plus.aac.p.m4a',
    coverUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/38/87/64/3887646e-474b-da86-51fa-921eccad0dce/0.jpg/300x300bb.jpg',
  },
  {
    id: 'ozodbek-kelgin-gulim',
    title: 'Kelgin Gulim',
    artist: 'Ozodbek Nazarbekov',
    year: 2012,
    era: 'golden',
    difficulty: 'hard',
    snippetStart: 8,
    audioUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/5a/06/af/5a06af0f-944f-df09-acfa-1c22d4f59a59/mzaf_879621363119744040.plus.aac.p.m4a',
    coverUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/fa/b4/f9/fab4f95e-0370-b261-1152-93fe0b82d849/cover.jpg/300x300bb.jpg',
  },
  {
    id: 'shoxrux-hato',
    title: 'Hato',
    artist: 'Shoxrux',
    year: 2009,
    era: 'golden',
    difficulty: 'hard',
    snippetStart: 8,
    audioUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/58/f4/16/58f416e2-9db4-8b07-ca12-a7d7abd3e0e9/mzaf_6005857317611366814.plus.aac.p.m4a',
    coverUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music113/v4/70/ec/9e/70ec9e6e-f219-5a6b-04a2-88fad9fe6e07/5059580691790_cover.jpg/300x300bb.jpg',
  },
  {
    id: 'bojalar-jamila',
    title: 'Jamila',
    artist: 'Bojalar',
    year: 2016,
    era: 'golden',
    difficulty: 'hard',
    snippetStart: 8,
    audioUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview126/v4/b3/2b/e8/b32be88d-9e05-872f-052a-9c15ca3c7abf/mzaf_2384536589388644012.plus.aac.p.m4a',
    coverUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/3f/71/a4/3f71a4bd-3ffe-19d8-a891-a8679af57001/cover.jpg/300x300bb.jpg',
  },
  {
    id: 'gaybulla-janona',
    title: 'Janona',
    artist: "G'aybulla Tursunov",
    year: 2024,
    era: 'modern',
    difficulty: 'hard',
    snippetStart: 8,
    audioUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/44/b7/2e/44b72e35-eb62-c2df-23f0-6d80484c539a/mzaf_15211792408922471797.plus.aac.p.m4a',
    coverUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/40/54/12/405412ff-6af8-1f1e-c3f6-6a142c59b746/4660275024369.png/300x300bb.jpg',
  },
];

export function shuffleArray(items) {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * Build a randomized quiz session for a chosen difficulty.
 * Guarantees no repeated songs in a single session and 4 unique answer options per question.
 */
export function buildQuizQuestions(difficulty) {
  const pool = SONGS.filter((song) => song.difficulty === difficulty);
  const shuffledSongs = shuffleArray(pool);

  return shuffledSongs.map((correctSong) => {
    const sameEraDistractors = shuffleArray(
      SONGS.filter((s) => s.id !== correctSong.id && s.era === correctSong.era)
    );
    const otherDistractors = shuffleArray(
      SONGS.filter((s) => s.id !== correctSong.id && s.era !== correctSong.era)
    );

    const distractors = [...sameEraDistractors, ...otherDistractors].slice(0, 3);
    const options = shuffleArray([correctSong, ...distractors]);

    return {
      song: correctSong,
      options,
    };
  });
}

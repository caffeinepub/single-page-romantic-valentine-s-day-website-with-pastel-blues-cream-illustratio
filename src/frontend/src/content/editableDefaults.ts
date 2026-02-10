// Default content for editable sections
export interface GalleryItem {
  src: string;
  caption: string;
}

export interface LoveReason {
  title: string;
  text: string;
}

export const defaultGallery: GalleryItem[] = [
  { src: '/assets/generated/wildflowers-cluster.dim_1200x600.png', caption: 'Our beautiful moments' },
  { src: '/assets/generated/daisy-icon.dim_256x256.png', caption: 'Sweet memories' },
  { src: '/assets/generated/hearts-set.dim_512x512.png', caption: 'Love and laughter' },
  { src: '/assets/generated/floral-divider.dim_1600x200.png', caption: 'Together forever' },
];

export const defaultLoveReasons: LoveReason[] = [
  {
    title: 'Your Beautiful Smile',
    text: 'Your smile lights up my entire world and makes every day brighter.',
  },
  {
    title: 'Your Kind Heart',
    text: 'The way you care for others and show compassion inspires me every day.',
  },
  {
    title: 'Your Laughter',
    text: 'Your laugh is my favorite sound, and I love making you giggle.',
  },
  {
    title: 'Your Everything',
    text: 'Every little thing about you makes me fall more in love with you.',
  },
];

export const defaultLoveLetter: string[] = [
  'My Dearest Gullooo,',
  'From the moment you came into my life, everything changed. You brought color to my world, joy to my heart, and meaning to my days. Every moment with you is a treasure I hold close to my heart.',
  'You are my best friend, my confidant, my partner in all adventures. Your presence makes the ordinary extraordinary, and your love makes me want to be a better person every single day.',
  'Thank you for being you—for your kindness, your laughter, your patience, and your endless love. I am so grateful for every moment we share together.',
  'Happy Valentine\'s Day, my love. Here\'s to many more beautiful memories together.',
  'Forever yours,',
  'Your Favorite Person ❤️',
];

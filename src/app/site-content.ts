/**
 * Allt innehåll på sidan ligger här. Byt platshållarna mot riktigt material.
 *
 * - Bakgrundsvideo: lägg filen i public/media/ och skriv t.ex. 'media/bakgrund.mp4'.
 * - Skivomslag: lägg bilderna i public/media/ (kvadratiska, 1000 × 1000 px).
 * - soundcloudUrl: den vanliga adressen till spåret på soundcloud.com.
 */

import { IconName } from './icons';

export interface Release {
  title: string;
  cover: string;
  soundcloudUrl: string;
}

export interface SocialLink {
  label: string;
  icon: IconName;
  url: string;
}

export const ARTIST_NAME = 'Dia Lemma';

// Den stora texten mitt på sidan, uppställd som en affisch i tre rader.
export const HERO = {
  // Rad 1: första ordet i tyngsta vikten, resten i normal vikt.
  heavy: 'Bad',
  light: 'intentions?',
  // Rad 2: bara kontur.
  outline: 'Yes I have',
  // Rad 3: fyllt ord till vänster, uppmaningen i den röda plattan till höger.
  solid: 'them.',
  action: 'Click to listen',
  // Hela texten är en länk hit: Bad Intentions på SoundCloud.
  url: 'https://on.soundcloud.com/1DqctiDhLBclkkpKHE',
};

// Bakgrundsvideon.
export const BACKGROUND_VIDEO = 'media/bg-vertical.mp4';

// Bilden på Dia Lemma som visas som rund ikon bredvid knapparna för sociala medier.
export const PROFILE_IMAGE = 'media/dia-lemma-profile.webp';

export const RELEASES: Release[] = [
  {
    title: 'Bad Intentions',
    cover: 'media/cover-nagelfil.webp',
    soundcloudUrl: 'https://on.soundcloud.com/1DqctiDhLBclkkpKHE',
  },
  {
    title: 'Good Behavior',
    cover: 'media/cover-punkkollage.webp',
    soundcloudUrl: 'https://on.soundcloud.com/eZozMqyzzfoEcnYow3',
  },
  {
    title: 'Good Behavior',
    cover: 'media/cover-angel-och-djavul.webp',
    soundcloudUrl: 'https://on.soundcloud.com/qIfDkOi87GuwqiMQ2I',
  },
  {
    title: 'Altar',
    cover: 'media/cover-vagor-och-skum.webp',
    soundcloudUrl: 'https://on.soundcloud.com/B08qQxlrR3vAQVIHlt',
  },
];

export const SOCIAL_LINKS: SocialLink[] = [
  { label: 'YouTube', icon: 'youtube', url: 'https://www.youtube.com/@Dia_Lemma' },
  { label: 'Instagram', icon: 'instagram', url: 'https://www.instagram.com/dia.lemma' },
  { label: 'X', icon: 'x', url: 'https://x.com/dia_lemma' },
];

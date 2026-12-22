import { LINKS } from './01-links.mjs';
import { PAGE_LINKS } from './02-page-links.mjs';
import { IMAGES } from './03-images.mjs';
import { AUDIO_VIDEO_MAPS } from './04-audio-video-maps.mjs';

// The practice editor's page lives in the web app's public/content/html-course/,
// so these lessons may use: index.html, about.html (with id="hobby"),
// contact.html, images/{angkor-wat.jpg,num-banh-chok.jpg,school.jpg,logo.svg}
// and media/{melody.mp3,sunrise.mp4,sunrise-poster.jpg}. Scripts never run
// there, so embeds that need them (YouTube, maps) are shown with `code`.
export const MODULE_03 = {
  title: 'ជំពូកទី៣៖ តំណ និងរូបភាព',
  description:
    'ភ្ជាប់ទំព័រទៅគ្នា ទៅគេហទំព័រផ្សេង និងទៅអ៊ីមែល ហើយដាក់រូបភាព សំឡេង វីដេអូ និងផែនទីលើទំព័រ។',
  lessons: [LINKS, PAGE_LINKS, IMAGES, AUDIO_VIDEO_MAPS],
};

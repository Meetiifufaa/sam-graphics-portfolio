import blobAssets from './blob-assets.json';
const asset = (file) => blobAssets[file] || `/portfolio/${file}`;
export const portfolio = {
  name: 'Samuel Ayele',
  brand: 'SAM GRAPHICS',
  experience: '5+ years',
  phone: '0902777681',
  telegram: 'Samgraphics5',
  email: 'ayelesami50@gmail.com',
  cover: asset('page-01.jpg'),
  skillsImage: asset('page-11.jpg'),
  categories: [
    { id: 'app-launch', title: 'App Launch Posters', count: '08 designs', image: asset('page-02.jpg'), description: 'Digital campaign visuals and launch creatives for mobile applications.' },
    { id: 'real-estate', title: 'Real Estate Posters', count: '08 designs', image: asset('page-03.jpg'), description: 'Property promotions, building campaigns and real estate advertisements.' },
    { id: 'tiktok', title: 'TikTok Thumbnails', count: '04 designs', image: asset('page-04.jpg'), description: 'Bold vertical covers designed to make social content stand out.' },
    { id: 'youtube', title: 'YouTube Thumbnails', count: '04 designs', image: asset('page-05.jpg'), description: 'Expressive video thumbnails with strong imagery and clear hierarchy.' },
    { id: 'football', title: 'Football Tournament', count: '03 designs', image: asset('page-06.jpg'), description: 'Match announcements and tournament promotional artwork.' },
    { id: 'posters', title: 'General Posters', count: '08 designs', image: asset('page-07.jpg'), description: 'Event, campaign, health and community poster designs.' },
    { id: 'product', title: 'Product Promotion', count: '08 designs', image: asset('page-08.jpg'), description: 'Product-focused advertising and lifestyle promotional graphics.' },
    { id: 'logo', title: 'Logo Mockups', count: '06 mockups', image: asset('page-09.jpg'), description: 'Brand identity applications and realistic logo mockups.' },
    { id: 'tshirt', title: 'T-shirt Designs', count: 'Collection', image: asset('page-10.jpg'), description: 'Wearable graphic concepts and apparel branding.' }
  ]
};

export const personalInfo = {
  name: "bauvdel",
  age: 34,
  location: "PA, USA",
  email: "[email protected]",
  tagline: "Streamer, Developer (WIP) & Map Creator",
  bio: "Creating content, building projects, and supporting St. Jude Children's Research Hospital.",

  social: {
    github: "https://github.com/bauvdel",
    twitch: "https://twitch.tv/bauvdel",
    twitter: "https://twitter.com/bauvdel",
    youtube: "https://youtube.com/@bauvdel",
    discord: "https://discord.gg/xqBteDPEV",
    kofi: "https://ko-fi.com/bauvdel",
  },

  stats: {
    followers: 69,
    subscribers: 0,
    pizza: 3.14,
  },

  // API configurations (add your keys in .env.local file)
  api: {
    twitchClientId: import.meta.env.VITE_TWITCH_CLIENT_ID || '',
    twitchAccessToken: import.meta.env.VITE_TWITCH_ACCESS_TOKEN || '',
    youtubeApiKey: import.meta.env.VITE_YOUTUBE_API_KEY || '',
    youtubeChannelId: import.meta.env.VITE_YOUTUBE_CHANNEL_ID || '',
    tiltifyCampaignId: import.meta.env.VITE_TILTIFY_CAMPAIGN_ID || '',
  },

  affiliations: [
    { name: "Appalachia: A DayZ Map", url: "https://appdayz.com" },
    { name: "Wingnutz: Laurel Highlands Food Truck", url: "https://wingnutzpa.com" },
  ],

  charity: {
    organization: "St. Jude Children's Research Hospital",
    role: "Ambassador",
    donationUrl: "https://donate.appdayz.com",
    kofiUrl: "https://ko-fi.com/bauvdel",
    mission: "For the Kids! Fuck Cancer!",
    totalRaised: 2050,
  },

  featuredProject: {
    name: "Appalachia: A DayZ Map",
    tagline: "In the hills of Appalachia, every trail holds a tale...",
    description: "A custom DayZ map: a 10.24 km terrain of ridge and river valley set in Cambray County, an invented county in the Pennsylvania coal and steel country, in October 1983.",
    features: [
      "10.24 km of ridge and river valley",
      "Pennsylvania coal and steel country",
      "Set in October 1983",
      "Companion road atlas drawn from the game's own terrain",
    ],
    links: {
      website: "https://appdayz.com",
      donate: "https://donate.appdayz.com",
      discord: "https://discord.appdayz.com",
    },
    screenshots: [
      { src: "/appalachia/gorge.webp", alt: "A dam and reservoir in a forested river gorge in autumn" },
      { src: "/appalachia/tipple.webp", alt: "A coal tipple and spoil piles below an autumn ridge" },
      { src: "/appalachia/mills.webp", alt: "A mill town along the river with smokestacks beyond" },
    ],
  },
};

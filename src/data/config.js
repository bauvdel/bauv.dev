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
    donationUrl: "https://tiltify.com/bauvdel",
    kofiUrl: "https://ko-fi.com/bauvdel",
    mission: "For the Kids! Fuck Cancer!",
    totalRaised: 2040,
  },

  featuredProject: {
    name: "Appalachia: A DayZ Map",
    tagline: "In the hills of Appalachia, every trail holds a tale...",
    description: "A custom DayZ map set in the Appalachian mountains featuring dense forests, abandoned towns, and hidden secrets.",
    features: [
      "Mountain-based survival setting",
      "Abandoned mining communities",
      "Dense forests and hidden secrets",
      "Environmental storytelling",
    ],
    links: {
      website: "https://appdayz.com",
      github: "https://github.com/bauvdel/appdayz",
      steam: "#",
      discord: "https://discord.gg/xqBteDPEV",
    },
    screenshots: [
      "/appalachia/screenshot1.jpg",
      "/appalachia/screenshot2.jpg",
      "/appalachia/screenshot3.jpg",
    ],
  },
};

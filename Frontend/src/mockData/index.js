import { Paths } from "../utilities/path";

export const interestTags = [
  {
    id: 1,
    category: "Creative art/entertainment",
    tags: [
      {
        id: 1,
        tag: "Digital art and illustration",
      },
      {
        id: 2,
        tag: "Music production and sound design",
      },
      {
        id: 3,
        tag: "Films and animation",
      },
      {
        id: 4,
        tag: "Graphics design",
      },
      {
        id: 5,
        tag: "Creativity writing and story telling",
      },
      {
        id: 6,
        tag: "Photography",
      },
    ],
  },
  {
    id: 2,
    category: "Tech and innovation",
    tags: [
      {
        id: 1,
        tag: "Blockchain and cryptography",
      },
      {
        id: 2,
        tag: "Artificial intelligence and machine learning",
      },
      {
        id: 3,
        tag: "Software development and programming",
      },

      {
        id: 4,
        tag: "Cybersecurity",
      },
      {
        id: 5,
        tag: "Gaming and VR/AR",
      },
      {
        id: 6,
        tag: "Emerging technologies",
      },
    ],
  },
  {
    id: 3,
    category: "Business and entrepeneur",
    tags: [
      {
        id: 1,
        tag: "Startups and innovation",
      },
      {
        id: 2,
        tag: "E-commerce and digital marketing",
      },
      {
        id: 3,
        tag: "Finance and investment",
      },
      {
        id: 4,
        tag: "Networking and leadership",
      },
      {
        id: 5,
        tag: "Social entrepreneurship",
      },
      {
        id: 6,
        tag: "Business Strategy",
      },
    ],
  },
  {
    id: 4,
    category: "Education and learning",
    tags: [
      {
        id: 1,
        tag: "Online courses and E-learning",
      },
      {
        id: 2,
        tag: "Coding and data science",
      },
      {
        id: 3,
        tag: "Language learning",
      },
      {
        id: 4,
        tag: "Mentorship and development",
      },
      {
        id: 5,
        tag: "Research and academic  innovation",
      },
      {
        id: 6,
        tag: "Professional development",
      },
    ],
  },
  {
    id: 5,
    category: "Wellness and lifestyle",
    tags: [
      {
        id: 1,
        tag: "Fitness and nutrition",
      },
      {
        id: 2,
        tag: "Mindfulness and meditation",
      },
      {
        id: 3,
        tag: "Mental health and wellness",
      },
      {
        id: 4,
        tag: "Holistic health",
      },
      {
        id: 5,
        tag: "Travel and adventure",
      },
      {
        id: 6,
        tag: "Lifestyle coaching",
      },
    ],
  },
  {
    id: 6,
    category: "Marketplace",
    tags: [
      {
        id: 1,
        tag: "Digital and physical goods trading",
      },
      {
        id: 2,
        tag: "Crafts and DIY project",
      },
      {
        id: 3,
        tag: "Sustainable and eco-friendly products",
      },
      {
        id: 4,
        tag: "Service exchange and freelance",
      },
      {
        id: 5,
        tag: "Product design and innovation",
      },
      {
        id: 6,
        tag: "Local business promotion",
      },
    ],
  },
  {
    id: 7,
    category: "Spirituality",
    tags: [
      {
        id: 1,
        tag: "Meditation and mindfulness",
      },
      {
        id: 2,
        tag: "Personal growth and self discovery",
      },
      {
        id: 3,
        tag: "Conscious living",
      },
      {
        id: 4,
        tag: "Spiritual guidance",
      },
      {
        id: 5,
        tag: "Holistic wellness",
      },
    ],
  },
];


export const profileData =
{
  name: 'Rapheal',
  // tag_1: '#art',
  // tag_2: '#tech',
  // tag_3: '#gaming',
  // tag_4: '#music',
  // tag_5: '#photography',
  followers: '0 followers',
  following: '0 following',
  likes: '0 likes',
  //quote: 'Belief in the universe where the elements are in alignment with your favour and watch yourself living your dream',
  education: 'Update your Profile',
  workspace: 'Update your Profile',
  relationship: 'Update your Profile',
  contact: 'raphealstone@gmail.com',
  country: 'Nigeria',
  profilePhoto: '/profile-picture',
  createdCommunities:[
    { heading: 'Gamings',
      title: 'Lets Game', 
      desc: 'Community for those where you want to learn more about the NFT world.',
      image:'/lets-game.jpg' 
    },
    { heading: 'Gamings',
      title: 'Meta Discuss', 
      desc: 'Discuss your plans and ideas with the metaverse crowd.',
      image:'/microsoft-skill.png'
    },
    {
      heading: 'Gamings',
      title: "Meta Discuss",
      desc: "Discuss your plans and ideas with the metaverse crowd.",
      image:'/life-soul.jpg'
    },
    {
      heading: 'Gamings',
      title: "DAO Builders",
      desc: "A group focused on building decentralized autonomous organizations.",
      image: "code-fun.jpg",
    },
    {
      heading: 'Gamings',
      title: "DAO Builders",
      desc: "A group focused on building decentralized autonomous organizations.",
      image: "code-fun.jpg",
    },
    { 
      heading: 'Gamings',
      title: 'Meta Discuss', 
      desc: 'Discuss your plans and ideas with the metaverse crowd.',
      image:'/microsoft-skill.png'
    },
  ],
  followedCommunities:[
    { heading: 'Gamings',
      title: 'Lets Game', 
      desc: 'Community for those where you want to learn more about the NFT world.',
      image:'/life-soul.jpg'
    },
    { heading: 'Gamings',
      title: 'Meta Discuss', 
      desc: 'Discuss your plans and ideas with the metaverse crowd.',
      image:'/microsoft-skill.png' 
    },
    {
      heading: 'Gamings',
      title: 'DAO Builders',
      desc: 'A group focused on building decentralized autonomous organizations.',
      image: "code-fun.jpg"
    },
  ],
  followersList: [
    { name: 'You', avatar: '/profile-picture.png', isFollowingBack: true },
    { name: 'Juanita Co.', avatar: '/wolf-pic.png', isFollowingBack: true },
    { name: 'yjugdu', avatar: '/Bryan-pic.jpg' },
    { name: 'You', avatar: '/profile-picture.png', isFollowingBack: true },
    { name: 'Juanita Co.', avatar: '/wolf-pic.png', isFollowingBack: true },
    { name: 'yjugdu', avatar: '/Bryan-pic.jpg' },
    { name: 'You', avatar: '/profile-picture.png', isFollowingBack: true },
    { name: 'Juanita Co.', avatar: '/wolf-pic.png', isFollowingBack: true },
    { name: 'yjugdu', avatar: '/Bryan-pic.jpg' },
    { name: 'You', avatar: '/profile-picture.png', isFollowingBack: true },
    { name: 'Juanita Co.', avatar: '/wolf-pic.png', isFollowingBack: true },
    { name: 'yjugdu', avatar: '/Bryan-pic.jpg' },
  ],
  followingList: [
    { name: 'You', avatar: '/profile-picture.png', isFollowingBack: true },
    { name: 'Juanita Co.', avatar: '/wolf-pic.png', isFollowingBack: true },
    { name: 'yjugdu', avatar: '/Bryan-pic.jpg' },
    { name: 'You', avatar: '/profile-picture.png', isFollowingBack: true },
    { name: 'Juanita Co.', avatar: '/wolf-pic.png', isFollowingBack: true },
    { name: 'yjugdu', avatar: '/Bryan-pic.jpg' },
    { name: 'You', avatar: '/profile-picture.png', isFollowingBack: true },
    { name: 'Juanita Co.', avatar: '/wolf-pic.png', isFollowingBack: true },
    { name: 'yjugdu', avatar: '/Bryan-pic.jpg' },
    { name: 'You', avatar: '/profile-picture.png', isFollowingBack: true },
    { name: 'Juanita Co.', avatar: '/wolf-pic.png', isFollowingBack: true },
    { name: 'yjugdu', avatar: '/Bryan-pic.jpg' },
  ],
  portfolioLinks: [
    {url_1: 'errttyuuillm'},
    {url_2: 'dfghjklzxcvb'},
  ],
};

export const leaderboardData = [
  // {
  //   id: 1,
  //   name: "Bryan Wolf",
  //   points: 98,
  //   avatar: "/Bryan-pic.jpg",
  // },
  // {
  //   id: 2,
  //   name: "Rapheal Stone",
  //   points: 85,
  //   avatar: "/profile-picture.png",
  // },
  {
    id: 3,
    name: "Alex Turner",
    points: 82,
    avatar: "/wolf-pic.png",
  },
  {
    id: 4,
    name: "You",
    points: 80,
    avatar: "/profile-picture.png",
  },
  {
    id: 5,
    name: "Juanita Cormier",
    points: 36,
    avatar: "/juanita-pic.png",
  },
];

export const menuItems = [
  {
    id: 1,
    name: "Home",
    icon: "/home-icon.png",
    link: "/home",
  },
  {
    id: 2,
    name: "Chat",
    icon: "/chat-icon.png",
    link: Paths.CHAT_ROUTE,
  },
  {
    id: 3,
    name: "Community",
    icon: "/community-icon.png",
    link: "/scan-chat/community",
  },
  // {
  //   id: 4,
  //   name: "NaiWallet",
  //   icon: "/wallet-icon.png",
  //   icon: "#",
  // },
  {
    id: 5,
    name: "Profile",
    icon: "/profile-icon.png",
    link: "/profile",
  },
  // {
  //   id: 6,
  //   name: "Settings",
  //   icon: "/settings-icon.png",
  //   link: "/settings",
  // },
  // {
  //   id: 7,
  //   name: "Support",
  //   icon: "/support-icon.png",
  //   link: "#",
  // },
  {
    id: 8,
    name: "Logout",
    icon: "/logout-icon.png",
    link: `${Paths.AUTH_ROUTE}/${Paths.LOGIN_ROUTE}`,
  },
];

export const suggestedGroups = [
  // {
  //   id: 1,
  //   name: "Creative Designers",
  //   members: 16000,
  //   image: "/recommendation1.png",
  // },
  // {
  //   id: 2,
  //   name: "Creative Designers",
  //   members: 16000,
  //   image: "/recommendation2.png",
  // },
  // {
  //   id: 3,
  //   name: "Creative Designers",
  //   members: 16000,
  //   image: "/recommendation3.png",
  // },
  // {
  //   id: 4,
  //   name: "Creative Designers",
  //   members: 16000,
  //   image: "/recommendation4.png",
  // },
  // {
  //   id: 5,
  //   name: "Creative Designers",
  //   members: 16000,
  //   image: "/recommendation1.png",
  // },
  //{
    // id: 6,
    // name: "Creative Designers",
    // members: 16000,
    // image: "/recommendation2.png",
  //},
  // {
  //   id: 7,
  //   name: "Creative Designers",
  //   members: 16000,
  //   image: "/recommendation3.png",
  // },
];

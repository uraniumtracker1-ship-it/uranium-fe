// SEO Configuration for all pages
// Ensures consistent title lengths (50-60 chars) and descriptions (120-160 chars)

// Validation helpers
export const validateTitle = (title) => {
  const length = title.length;
  if (length < 50 || length > 60) {
    console.warn(`SEO Warning: Title "${title}" is ${length} characters. Should be 50-60 characters.`);
  }
  return title;
};

export const validateDescription = (description) => {
  const length = description.length;
  if (length < 120 || length > 160) {
    console.warn(`SEO Warning: Description is ${length} characters. Should be 120-160 characters.`);
  }
  return description;
};

// SEO Configuration Object
export const seoConfig = {
  home: {
    title: validateTitle("Uranium Tracker | Real-time Market Analysis"),
    description: validateDescription("Track uranium prices, stocks, and nuclear energy investments with real-time data and expert analysis. Stay ahead in uranium markets."),
    keywords: "uranium, uranium stocks, nuclear energy, uranium price, uranium market, nuclear investments",
    path: "/",
    h1: "Real-time Uranium Market Analysis Platform",
    contentType: "website"
  },
  
  news: {
    title: validateTitle("Uranium News | Latest Market Updates & Analysis"),
    description: validateDescription("Get the latest uranium market news, stock updates, and nuclear energy developments. Stay informed with expert uranium industry insights."),
    keywords: "uranium news, uranium stocks, nuclear energy news, uranium market updates, nuclear industry",
    path: "/news",
    h1: "Latest Uranium Market News",
    contentType: "website"
  },
  
  data: {
    title: validateTitle("Uranium Data | Charts, Prices & Market Analytics"),
    description: validateDescription("Comprehensive uranium market data, charts, and analytics. Track spot prices, reactor data, and nuclear energy statistics worldwide."),
    keywords: "uranium data, uranium charts, uranium spot price, nuclear reactor data, uranium analytics",
    path: "/data",
    h1: "Uranium Market Data & Analytics",
    contentType: "website"
  },
  
  investments: {
    title: validateTitle("Uranium Investments | Stocks, ETFs & Analysis"),
    description: validateDescription("Discover uranium investment opportunities with stock analysis, ETF tracking, and insider transactions. Make informed nuclear energy investments."),
    keywords: "uranium investments, uranium stocks, uranium ETFs, nuclear energy stocks, uranium portfolio",
    path: "/investments",
    h1: "Uranium Investment Opportunities",
    contentType: "website"
  },
  
  essentials: {
    title: validateTitle("Uranium 101 | Nuclear Energy Investment Guide"),
    description: validateDescription("Learn uranium investing basics, nuclear energy fundamentals, and market dynamics. Complete guide for uranium investment beginners."),
    keywords: "uranium 101, uranium investing guide, nuclear energy basics, uranium education, uranium fundamentals",
    path: "/essentials",
    h1: "Uranium Investment Essentials",
    contentType: "website"
  },
  
  videos: {
    title: validateTitle("Uranium Videos | Market Analysis & Education"),
    description: validateDescription("Watch uranium market analysis videos, educational content, and expert interviews. Stay updated with visual uranium market insights."),
    keywords: "uranium videos, uranium market analysis, nuclear energy videos, uranium education videos",
    path: "/videos",
    h1: "Uranium Market Videos",
    contentType: "website"
  },
  
  forum: {
    title: validateTitle("Uranium Community | Discussion & Insights"),
    description: validateDescription("Join the uranium investment community. Discuss market trends, share insights, and connect with fellow uranium investors and experts."),
    keywords: "uranium community, uranium forum, uranium discussion, nuclear energy community",
    path: "/forum",
    h1: "Uranium Investment Community",
    contentType: "website"
  },
  
  // Sub-pages
  uraniumSpotPrice: {
    title: validateTitle("Uranium Spot Price | Real-time U3O8 Price Chart"),
    description: validateDescription("Track real-time uranium spot prices with interactive charts. Monitor U3O8 price trends and historical uranium market data."),
    keywords: "uranium spot price, U3O8 price, uranium price chart, uranium market price",
    path: "/uranium-spot-price",
    h1: "Uranium Spot Price Analysis",
    contentType: "website"
  },
  
  login: {
    title: validateTitle("Login | Uranium Tracker Account Access"),
    description: validateDescription("Access your Uranium Tracker account to manage your portfolio, track investments, and get personalized uranium market insights."),
    keywords: "uranium tracker login, account access, uranium portfolio login",
    path: "/login",
    h1: "Login to Your Account",
    contentType: "website"
  },
  
  signup: {
    title: validateTitle("Sign Up | Join Uranium Tracker Community"),
    description: validateDescription("Create your free Uranium Tracker account to access premium features, track investments, and join the uranium investment community."),
    keywords: "uranium tracker signup, create account, join uranium community",
    path: "/signup",
    h1: "Create Your Account",
    contentType: "website"
  }
};

// Helper function to get SEO config by path
export const getSEOConfig = (path) => {
  const configKey = Object.keys(seoConfig).find(key => seoConfig[key].path === path);
  return configKey ? seoConfig[configKey] : seoConfig.home;
};

// Export individual configs for easy import
export const {
  home: homeSEO,
  news: newsSEO,
  data: dataSEO,
  investments: investmentsSEO,
  essentials: essentialsSEO,
  videos: videosSEO,
  forum: forumSEO,
  uraniumSpotPrice: uraniumSpotPriceSEO,
  login: loginSEO,
  signup: signupSEO
} = seoConfig;
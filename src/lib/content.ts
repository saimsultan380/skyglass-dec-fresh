/**
 * Complete verbatim content from content.md.
 * Zero lines shortened, summarized, or rewritten.
 */

export const SEO_CONTENT = {
  title: "Sky Glass IPTV: #1 IPTV UK - Buy Sky Glass IPTV at 81% Off",
  description:
    "Get premium Sky Glass IPTV in the UK. We provide best IPTV UK plans. Enjoy a free trial & choose Sky Glass IPTV subscription. Become Skyglass IPTV Reseller",
} as const;

export const HERO_CONTENT = {
  heading:
    "Sky Glass IPTV: Buy #1 UK IPTV Subscription from Official Sky Glass IPTV",
  subheading:
    "Buy Premium Sky Glass IPTV in the UK - Get 1 Year Plan at £3.75 per Month",
  paragraphs: [
    "Enjoy live TV, sports, movies, news and on-demand entertainment with premium Sky Glass IPTV. Explore a wide range of IPTV UK & international channels such as BBC, ITV, Channel 4, Sky Sports, TNT Sports, and more.",
    "Choose a flexible Sky Glass IPTV subscription with packages to suit your viewing needs. Our Skyglass IPTV service supports compatible devices, including Firestick, Smart TVs, Android, iOS and MAG boxes. Looking for an IPTV subscription UK viewers can explore before buying?",
    "Request your 24-hour IPTV UK free trial, compare plans and find the right option.",
    "We also welcome aspiring IPTV reseller partners across the UK.",
  ],
  primaryCta: "Buy IPTV Subscription Plans",
  secondaryCta: "Get IPTV Sky Glass Free Trial",
} as const;

export const OVERVIEW_CONTENT = {
  index: "01",
  sectionLabel: "Overview",
  heading:
    "Understanding Sky Glass IPTV: Your Sky Glass IPTV Player Provider in the UK",
  intro:
    "Sky Glass IPTV provides access to live TV, sports, movies, series and on-demand entertainment through compatible internet-connected devices. Our IPTV Sky Glass service offers flexible subscription options, device support and setup guidance to help you get started.",
  listHeading: "What to expect from our Skyglass IPTV service:",
  expectations: [
    "Live UK and international TV channels",
    "Sports, movies, series and entertainment",
    "HD, Full HD and 4K content where available",
    "Electronic Programme Guide (EPG) support",
    "Flexible Sky Glass IPTV subscription plans",
    "Compatible IPTV players and installation guidance",
    "Firestick, Smart TV, Android, iOS and MAG device support",
    "24-hour free trial to explore the service",
    "Subscription assistance and customer support",
  ],
  closing:
    "Explore our IPTV subscription UK options, check device compatibility and choose a package that matches your viewing preferences.",
  primaryCta: "Contact Us",
  secondaryCta: "Get Help from Support",
} as const;

export type PricingTier = "standard" | "premium";

export interface PricingPlan {
  duration: string;
  durationSublabel: string;
  totalPrice: string;
  monthlyEquivalent: string;
  bestFor: string;
  features: string[];
  featured?: boolean;
}

const SHARED_CATALOGUE_FEATURES = [
  "27,000+ live channel entries",
  "120,000+ film and series entries",
  "Sports programming where included.",
  "Electronic Programme Guide where supported.",
  "One simultaneous connection",
  "Login details and setup assistance",
];

export const PRICING_CONTENT = {
  index: "03",
  sectionLabel: "Plans & Pricing",
  heading: "Discounted Sky Glass IPTV Subscription Plans & Packages",
  intros: [
    "Choose a Skyglass IPTV subscription that matches your budget and viewing needs.",
    "Whether you want short-term access or long-term entertainment, our IPTV subscription UK packages offer flexible 1, 3, 6 and 12-month options.",
    "Compare the total prices, monthly equivalents and benefits below to find the right plan.",
  ],
  tierLabels: {
    standard: {
      name: "Standard",
      heading: "Standard plans",
      note: "Full amount payable for the selected terms.",
    },
    premium: {
      name: "Premium",
      heading: "Premium plans",
      note: "Full amount payable for the selected term.",
    },
  },
  tableTitle: "Compare Our IPTV Subscription Packages",
  tableHeaders: [
    "Subscription duration",
    "Total price",
    "Monthly equivalent",
    "Best for",
  ] as const,
  plansByTier: {
    standard: [
      {
        duration: "1 Month",
        durationSublabel: "Duration: One month",
        totalPrice: "£12",
        monthlyEquivalent: "£12/month",
        bestFor: "Short-term viewing",
        features: SHARED_CATALOGUE_FEATURES,
      },
      {
        duration: "3 Months",
        durationSublabel: "Duration: Three months",
        totalPrice: "£20",
        monthlyEquivalent: "£6.67/month",
        bestFor: "Flexible entertainment",
        features: SHARED_CATALOGUE_FEATURES,
      },
      {
        duration: "6 Months",
        durationSublabel: "Duration: Six months",
        totalPrice: "£30",
        monthlyEquivalent: "£5/month",
        bestFor: "Regular viewers",
        features: SHARED_CATALOGUE_FEATURES,
      },
      {
        duration: "12 Months",
        durationSublabel: "Duration: Twelve months",
        totalPrice: "£45",
        monthlyEquivalent: "£3.75/month",
        bestFor: "Maximum savings",
        features: SHARED_CATALOGUE_FEATURES,
        featured: true,
      },
    ] satisfies PricingPlan[],
    premium: [
      {
        duration: "1 Month",
        durationSublabel: "Duration: One month",
        totalPrice: "£15",
        monthlyEquivalent: "£15/month",
        bestFor: "Short-term viewing",
        features: SHARED_CATALOGUE_FEATURES,
      },
      {
        duration: "3 Months",
        durationSublabel: "Duration: Three months",
        totalPrice: "£25",
        monthlyEquivalent: "£8.33/month",
        bestFor: "Flexible entertainment",
        features: SHARED_CATALOGUE_FEATURES,
      },
      {
        duration: "6 Months",
        durationSublabel: "Duration: Six months",
        totalPrice: "£40",
        monthlyEquivalent: "£6.67/month",
        bestFor: "Regular viewers",
        features: SHARED_CATALOGUE_FEATURES,
      },
      {
        duration: "12 Months",
        durationSublabel: "Duration: Twelve months",
        totalPrice: "£60",
        monthlyEquivalent: "£5/month",
        bestFor: "Maximum savings",
        features: SHARED_CATALOGUE_FEATURES,
        featured: true,
      },
    ] satisfies PricingPlan[],
  },
  featuredCallout: {
    heading: "Choose Our 12-Month Sky Glass IPTV Plan",
    body: "Want the best value from your IPTV subscription? Choose our 12-month plan for just £45, equivalent to only £3.75 per month. It offers the lowest monthly cost across all four packages, making it an excellent choice for viewers who want long-term entertainment without renewing every few weeks.",
    closing:
      "Get more value with a full year of Sky Glass IPTV. Choose the 12-month package today!",
  },
  primaryCta: "View Subscription Plans",
  secondaryCta: "WhatsApp Us",
} as const;

export interface EntertainmentCategory {
  title: string;
  items: string;
  span: "wide" | "medium" | "standard";
}

export const CHANNELS_CONTENT = {
  index: "02",
  sectionLabel: "Entertainment",
  heading:
    "Explore Live Sports, TV Channels, Movies & On-Demand Entertainment on Sky Glass",
  intro:
    "Enjoy a wide range of entertainment with Sky Glass IPTV UK. Explore live sports, British television, blockbuster movies, popular series, international channels and family entertainment, all through compatible IPTV players.",
  categories: [
    {
      title: "Live Sports",
      items:
        "Football, Premier League, Champions League, Cricket, Boxing, UFC, Formula 1, MotoGP, Rugby, Tennis, Basketball, Golf, Darts and Snooker.",
      span: "wide",
    },
    {
      title: "UK Live TV Channels",
      items:
        "BBC One, BBC Two, ITV, ITV2, Channel 4, Channel 5, Sky Atlantic, Sky Max, E4 and More4.",
      span: "medium",
    },
    {
      title: "Movies & Cinema",
      items:
        "Action, Comedy, Drama, Horror, Thriller, Romance, Science Fiction, Documentaries and Sky Cinema.",
      span: "standard",
    },
    {
      title: "On-Demand Entertainment",
      items:
        "Latest Movies, TV Series, Complete Seasons, Box Sets, Classic Films and Popular Shows.",
      span: "standard",
    },
    {
      title: "News & Current Affairs",
      items:
        "BBC News, Sky News, GB News, ITV News, CNN, Al Jazeera and CNBC.",
      span: "standard",
    },
    {
      title: "Kids & Family",
      items:
        "CBeebies, CBBC, Cartoon Network, Nickelodeon, Nick Jr, Disney Channel and Cartoonito.",
      span: "medium",
    },
    {
      title: "International Channels",
      items:
        "European, Asian, Arabic, South Asian, African and international news and entertainment channels.",
      span: "wide",
    },
  ] satisfies EntertainmentCategory[],
} as const;

export interface ReasonItem {
  title: string;
  description: string;
}

export const WHY_CHOOSE_CONTENT = {
  index: "06",
  sectionLabel: "Why Sky Glass",
  heading: "Why Choose Our Sky Glass IPTV Subscription in the UK?",
  intro:
    "Enjoy flexible entertainment, convenient setup and subscription options designed around your viewing preferences. Here are six reasons to choose our Sky Glass IPTV service.",
  reasons: [
    {
      title: "Extensive Entertainment Selection",
      description:
        "Explore available UK and international TV channels, live sports, movies, series and on-demand entertainment.",
    },
    {
      title: "Flexible IPTV Subscription Plans",
      description:
        "Choose 1, 3, 6 or 12-month Sky Glass IPTV subscription packages to match your budget and viewing needs.",
    },
    {
      title: "Wide Device Compatibility",
      description:
        "Set up your IPTV subscription on Firestick, Smart TVs, Android, iOS, Apple TV, Windows, MAG and more.",
    },
    {
      title: "24-Hour Free IPTV Trial",
      description:
        "Request a free trial to explore the available channels, test compatibility and experience the service before purchasing.",
    },
    {
      title: "Installation & Technical Assistance",
      description:
        "Get guidance with IPTV player selection, app installation, playlist configuration and common streaming issues.",
    },
    {
      title: "IPTV Reseller Opportunities",
      description:
        "Interested in starting an IPTV business? Explore our IPTV reseller panel and partnership options for UK-based resellers.",
    },
  ] satisfies ReasonItem[],
} as const;

export interface BuyStep {
  title: string;
  description: string;
  screenLabel: string;
  screenCode: string;
  screenDetail: string;
}

export const HOW_TO_BUY_CONTENT = {
  index: "05",
  sectionLabel: "How to Buy",
  heading: "How to Buy Sky Glass IPTV in 4 Simple Steps",
  intro:
    "Getting your Sky Glass IPTV subscription is easy. Follow these four steps to choose your package, receive your account details and start enjoying available entertainment.",
  steps: [
    {
      title: "Choose Your Subscription Plan",
      description:
        "Compare our 1, 3, 6 and 12-month IPTV subscription UK packages and select the option that suits your budget.",
      screenLabel: "Step 01 · Plan Selection",
      screenCode: "1M · 3M · 6M · 12M",
      screenDetail: "£12 / £20 / £30 / £45",
    },
    {
      title: "Contact Our Subscription Team",
      description:
        "Get in touch through WhatsApp or our contact channel to confirm your selected package and request ordering assistance.",
      screenLabel: "Step 02 · Order Confirmation",
      screenCode: "WhatsApp / Support",
      screenDetail: "Confirm package & device",
    },
    {
      title: "Receive Your IPTV Login Details",
      description:
        "Once your order is confirmed, receive your subscription credentials and the necessary setup instructions.",
      screenLabel: "Step 03 · Credentials Issued",
      screenCode: "Xtream / M3U / Portal",
      screenDetail: "Login & setup guide ready",
    },
    {
      title: "Install, Connect and Start Watching",
      description:
        "Set up a compatible IPTV player on your preferred device, enter your account details and explore available channels and entertainment.",
      screenLabel: "Step 04 · Live Playback",
      screenCode: "EPG · Live TV · VOD",
      screenDetail: "Connected & streaming",
    },
  ] satisfies BuyStep[],
  closingPrompt: "Ready to buy Sky Glass IPTV?",
  closingSubline:
    "Choose your preferred subscription package and contact our team to get started.",
  cta: "Buy IPTV Subscription on WhatsApp",
} as const;

export const RESELLER_CONTENT = {
  index: "09",
  sectionLabel: "Reseller",
  heading: "Start Your IPTV Reseller Business in the UK",
  intro:
    "Looking to become an IPTV reseller in the UK? Explore our Sky Glass IPTV reseller opportunities and grow your own customer base with flexible reseller options. Our IPTV reseller panel helps you manage customer subscriptions, allocate credits and handle account activations from one convenient dashboard.",
  subheading: "Why Become an IPTV Reseller?",
  bullets: [
    "Access to an IPTV reseller panel.",
    "Manage and activate customer accounts.",
    "Flexible reseller credit options.",
    "Build and manage your own customer base.",
    "Subscription management assistance.",
    "Support for UK-based IPTV resellers.",
  ],
  closing:
    "Whether you are starting a new business or expanding an existing service, explore our IPTV reseller UK options and contact our team to learn more.",
  prompt: "Ready to become a reseller?",
  cta: "Enquire About Our Reseller Panel",
} as const;

export const TRIAL_CONTENT = {
  index: "08",
  sectionLabel: "Free Trial",
  heading: "Try Sky Glass IPTV Free for 24 Hours Before You Subscribe",
  body: "Want to try before you buy? Request your 24-hour IPTV free trial UK and explore available live TV, sports, movies and on-demand entertainment. Test your device compatibility and streaming experience before choosing a subscription.",
  subline:
    "Get your IPTV instant free trial today and discover what our Sky Glass IPTV service offers.",
  cta: "Request Your Free IPTV Trial",
} as const;

export interface DeviceGuide {
  number: number;
  shortName: string;
  category: "Streaming Sticks" | "Smart TVs" | "Mobile & Apple" | "Computers" | "Set-Top Boxes";
  title: string;
  sublabel?: string;
  intro: string;
  steps: string[];
  importantNote?: string;
  closingNote?: string;
}

export const SETUP_CONTENT = {
  index: "07",
  sectionLabel: "Device Setup",
  heading: "Download Sky Glass IPTV on Any Compatible Device",
  intros: [
    "Getting started with Sky Glass IPTV is easy and simple. You can download a compatible IPTV player, install it on your preferred device and add the subscription details provided by our support team. Whether you use an Amazon Firestick, Smart TV, Android phone, iPhone, Windows PC or MAG Box, follow the relevant setup instructions below.",
    "Our Sky Glass IPTV download guidance covers popular IPTV players, installation methods and playlist configuration. Choose your device to find the appropriate Sky Glass app download instructions and start watching supported live TV, sports, movies and on-demand content.",
  ],
  firestickCode: "9557305",
  guides: [
    {
      number: 1,
      shortName: "Amazon Firestick",
      category: "Streaming Sticks",
      title: "1. Amazon Firestick: How to Download Sky Glass IPTV",
      sublabel: "Sky Glass Downloader code for Firestick",
      intro:
        "Install your Sky Glass IPTV application on Amazon Firestick using the Downloader app. Enter the Sky Glass Downloader code 9557305 to access the supplied installation file and follow these steps to complete your setup.",
      steps: [
        "Install Downloader: Open the Amazon Appstore, search for Downloader by AFTVnews and install it.",
        "Allow installation permissions: Open Firestick Settings and enable installation permissions for Downloader if required.",
        "Enter the Downloader code: Launch Downloader and enter 9557305 in the URL or code field.",
        "Download the application: Follow the on-screen instructions to access and download the supplied IPTV player.",
        "Install and open: Complete the installation and launch the application on your Firestick.",
        "Add your subscription: Select Add Playlist or the Xtream Codes API login option.",
        "Enter your account details: Add the username, password and server URL or M3U playlist supplied by support.",
        "Start streaming: Save your settings, allow the channels and categories to load, and test playback.",
      ],
      importantNote:
        "Important: The Downloader code 9557305 is for accessing the application download. It is not your IPTV username, password or subscription activation code.",
      closingNote:
        "Need a Sky Glass Downloader code? Contact support to obtain the correct download instructions for your subscription.",
    },
    {
      number: 2,
      shortName: "Fire TV Cube",
      category: "Streaming Sticks",
      title: "2. Fire TV Cube: Install Your IPTV Player",
      intro:
        "The Amazon Fire TV Cube supports compatible Fire TV applications, making installation similar to a Firestick.",
      steps: [
        "Open the Amazon Appstore and search for your preferred IPTV player.",
        "Install the application if it is available for your device.",
        "If using Downloader, obtain the verified application link or code from support.",
        "Open the installed player and select Add Playlist.",
        "Enter your subscription credentials and save the configuration.",
        "Allow the application to load its channels and test playback.",
      ],
      closingNote:
        "You can use this method to configure your Sky Glass IPTV subscription on a compatible Fire TV Cube.",
    },
    {
      number: 3,
      shortName: "Android TV",
      category: "Smart TVs",
      title: "3. Android TV: Sky Glass IPTV App Download and Setup",
      intro:
        "Android TV users can install compatible IPTV applications directly through Google Play or another trusted distribution source.",
      steps: [
        "Open Google Play Store on your Android TV.",
        "Search for an IPTV player such as TiviMate, IPTV Smarters or XCIPTV.",
        "Select a compatible application and install it.",
        "Launch the player and choose the login method provided by your service.",
        "Enter your username, password and server URL, or add your M3U playlist.",
        "Save the details and wait for the channel list to load.",
      ],
      closingNote:
        "If you cannot find the required application in Google Play, contact support for an alternative installation method.",
    },
    {
      number: 4,
      shortName: "Google TV",
      category: "Smart TVs",
      title: "4. Google TV: Set Up Sky Glass IPTV",
      intro:
        "Google TV supports several IPTV applications through its app marketplace. You can configure your IPTV subscription without using a separate streaming device.",
      steps: [
        "Open the Apps section on your Google TV.",
        "Search for TiviMate, IPTV Smarters or another compatible IPTV player.",
        "Download and install your preferred application.",
        "Open the player and select Add User or Add Playlist.",
        "Enter the subscription information supplied by support.",
        "Refresh the playlist and check whether live channels and VOD categories appear.",
      ],
      closingNote:
        "Use a compatible remote or connected keyboard to make entering longer account details easier.",
    },
    {
      number: 5,
      shortName: "Samsung Smart TV",
      category: "Smart TVs",
      title: "5. Samsung Smart TV: Download and Configure an IPTV Player",
      intro:
        "To set up Sky Glass IPTV on a Samsung Smart TV, first check which IPTV applications are available in your television's Apps section.",
      steps: [
        "Press the Home button on your Samsung TV remote.",
        "Open Apps and use the search function to find a compatible player.",
        "Consider applications such as IBO Player, SmartOne IPTV or SET IPTV where available.",
        "Install and launch your selected player.",
        "Note the device information or playlist setup details displayed by the application.",
        "Follow the player's official playlist upload or account configuration instructions.",
        "Add your subscription information and refresh the application.",
      ],
      closingNote:
        "Samsung televisions use different operating systems and models, so not every IPTV player will be available on every TV.",
    },
    {
      number: 6,
      shortName: "LG Smart TV",
      category: "Smart TVs",
      title: "6. LG Smart TV: Sky Glass IPTV Installation Guide",
      intro:
        "LG Smart TVs running webOS can support compatible IPTV players through the LG Content Store, depending on the model and region.",
      steps: [
        "Switch on your LG Smart TV and connect it to the internet.",
        "Open the LG Content Store or Apps section.",
        "Search for IBO Player, SmartOne IPTV, SET IPTV or another supported application.",
        "Install an available player and open it.",
        "Follow the application's instructions to obtain its device or playlist information.",
        "Add your M3U playlist or supported account credentials through the approved configuration method.",
        "Refresh the application and test a channel.",
      ],
      closingNote:
        "If your preferred player does not appear in the LG app store, check its compatibility with your TV's webOS version before choosing an alternative.",
    },
    {
      number: 7,
      shortName: "Sony Smart TV",
      category: "Smart TVs",
      title: "7. Sony Smart TV: Set Up IPTV on Your Television",
      intro:
        "Many Sony Android TV and Google TV models support IPTV applications through Google Play.",
      steps: [
        "Open the Google Play Store on your Sony television.",
        "Search for IPTV Smarters, TiviMate or another compatible player.",
        "Download and install the application.",
        "Launch it and select the appropriate account or playlist option.",
        "Enter the subscription details supplied by support.",
        "Save your settings and allow the application to load its content.",
      ],
      closingNote:
        "For older Sony Smart TVs that do not use Android TV or Google TV, check the available applications for your specific model.",
    },
    {
      number: 8,
      shortName: "Hisense & TCL Smart TVs",
      category: "Smart TVs",
      title: "8. Hisense and TCL Smart TVs: IPTV Setup Instructions",
      intro:
        "Hisense and TCL televisions use different operating systems, including Google TV, Android TV, VIDAA and Roku TV.",
      steps: [
        "Open your television's application store.",
        "Identify the operating system and search for compatible IPTV players.",
        "Install an available player, such as a supported version of IPTV Smarters or another compatible application.",
        "Open the application and choose its playlist configuration option.",
        "Enter your supplied subscription details.",
        "Save the playlist and refresh the channel list.",
      ],
      closingNote:
        "If your television does not support your preferred player, you can consider using a compatible Firestick or Android TV device connected through HDMI.",
    },
    {
      number: 9,
      shortName: "Android Phones & Tablets",
      category: "Mobile & Apple",
      title: "9. Android Phones and Tablets: Download Sky Glass IPTV",
      intro:
        "Android smartphones and tablets offer several ways to access IPTV services through compatible applications.",
      steps: [
        "Open Google Play Store on your Android device.",
        "Search for IPTV Smarters, XCIPTV or another supported IPTV player.",
        "Install your preferred application.",
        "Open it and select the Xtream Codes API or M3U login option, depending on your subscription.",
        "Enter the username, password and server details provided by support.",
        "Save the account and wait for the playlist to load.",
      ],
      closingNote:
        "You can then browse available channels, movies and series directly from your Android device.",
    },
    {
      number: 10,
      shortName: "iPhone & iPad",
      category: "Mobile & Apple",
      title: "10. iPhone and iPad: Install an IPTV Player on iOS",
      intro:
        "For Apple mobile devices, you can download compatible IPTV players from the Apple App Store.",
      steps: [
        "Open the App Store on your iPhone or iPad.",
        "Search for Smarters Player Lite, IPTVX, UHF IPTV or IPlayTV.",
        "Install an application compatible with your iOS version.",
        "Launch the player and choose its playlist or account setup option.",
        "Enter your supplied M3U URL or supported login information.",
        "Save the configuration and refresh the playlist.",
      ],
      closingNote:
        "The availability of individual players and their supported login methods may vary. Check the app's current requirements before installing.",
    },
    {
      number: 11,
      shortName: "Apple TV",
      category: "Mobile & Apple",
      title: "11. Apple TV: Configure Your IPTV Subscription",
      intro:
        "Apple TV users can access compatible IPTV applications through the tvOS App Store.",
      steps: [
        "Open the App Store on your Apple TV.",
        "Search for IPTVX, UHF IPTV, IPlayTV or another supported player.",
        "Download and open the application.",
        "Select the option to add a playlist or account.",
        "Enter your subscription information using the available setup method.",
        "Save your settings and wait for the channel categories to appear.",
      ],
      closingNote:
        "Some applications also support playlist configuration through a companion website. Follow the application's official instructions when using this method.",
    },
    {
      number: 12,
      shortName: "Windows PC & Laptop",
      category: "Computers",
      title: "12. Windows PC and Laptop: Watch IPTV on Windows",
      intro:
        "You can use a compatible IPTV player on a Windows 10 or Windows 11 computer.",
      steps: [
        "Download VLC Media Player or another compatible IPTV application from its official website.",
        "Install and launch the software.",
        "For an M3U playlist, open the network stream option in VLC.",
        "Paste your supplied M3U playlist URL.",
        "Select Play and wait for the available stream to load.",
        "Alternatively, use a compatible IPTV application that supports Xtream Codes API login to access channel categories and VOD menus.",
      ],
    },
    {
      number: 13,
      shortName: "Mac",
      category: "Computers",
      title: "13. Mac: Set Up Sky Glass IPTV on macOS",
      intro:
        "Mac users can access IPTV through compatible macOS applications.",
      steps: [
        "Open the Mac App Store or the official website of your chosen IPTV player.",
        "Download a compatible application, such as VLC Media Player or another supported player.",
        "Install and launch the application.",
        "Select the network stream or playlist option.",
        "Enter the M3U URL supplied with your subscription.",
        "Save the playlist and test playback.",
      ],
      closingNote:
        "Check the application's macOS compatibility before downloading it.",
    },
    {
      number: 14,
      shortName: "MAG Box",
      category: "Set-Top Boxes",
      title: "14. MAG Box: Configure Your IPTV Portal",
      intro:
        "MAG devices use a different setup method from Android and Fire TV applications. They commonly connect through a portal address.",
      steps: [
        "Connect your MAG Box to your television and internet connection.",
        "Open the device settings and navigate to System Settings.",
        "Find the Servers or Portals section.",
        "Enter the portal URL provided by your IPTV service provider.",
        "Save the configuration and restart the device if required.",
        "Allow the portal to connect and load its available channels.",
      ],
      closingNote:
        "Your device may also require its MAC address to be registered with the provider. Contact support for the correct portal configuration.",
    },
    {
      number: 15,
      shortName: "Enigma2",
      category: "Set-Top Boxes",
      title: "15. Enigma2: Install and Configure an IPTV Playlist",
      intro:
        "Enigma2 receivers support different IPTV installation methods depending on their firmware and installed plugins.",
      steps: [
        "Connect your Enigma2 receiver to the internet.",
        "Check which IPTV plugins or playlist tools your receiver supports.",
        "Use a compatible installation method recommended for your receiver's firmware.",
        "Add the M3U playlist or supported account information supplied by your provider.",
        "Save the configuration and refresh the channel list.",
        "Test playback through the receiver's media interface.",
      ],
      closingNote:
        "Installation methods vary between Enigma2 models, so confirm the correct procedure before installing additional plugins.",
    },
    {
      number: 16,
      shortName: "Formuler Box",
      category: "Set-Top Boxes",
      title: "16. Formuler Box: Configure IPTV Using MyTVOnline",
      intro:
        "Formuler devices offer dedicated MyTVOnline applications, with supported versions depending on the model.",
      steps: [
        "Connect your Formuler Box to your television and internet.",
        "Open MyTVOnline 2 or MyTVOnline 3, depending on your device.",
        "Select the option to add a portal or playlist.",
        "Enter the portal URL or account details provided by your service.",
        "Save the configuration and allow the application to connect.",
        "Browse the loaded channels and test a stream.",
      ],
      closingNote:
        "Use the version supported by your particular Formuler model.",
    },
    {
      number: 17,
      shortName: "Roku",
      category: "Streaming Sticks",
      title: "17. Roku: Check IPTV Application Compatibility",
      intro:
        "Roku has a more restricted application ecosystem than Fire TV and Android TV. Its supported IPTV options can also vary by region.",
      steps: [
        "Open the Roku Channel Store.",
        "Search for available IPTV-compatible applications.",
        "Check the application's supported playlist formats and installation requirements.",
        "Install a suitable application if one is available.",
        "Follow its official instructions to add your playlist, where supported.",
      ],
    },
  ] satisfies DeviceGuide[],
  compatibilityTitle: "Compatible Devices and Recommended IPTV Players",
  compatibilityHeaders: [
    "Compatible device",
    "IPTV players to consider",
  ] as const,
  compatibilityRows: [
    {
      device: "Amazon Firestick",
      players: "IPTV Smarters, TiviMate, XCIPTV, OTT Navigator",
    },
    {
      device: "Fire TV Cube",
      players: "IPTV Smarters, TiviMate, XCIPTV",
    },
    {
      device: "Android TV",
      players: "TiviMate, IPTV Smarters, OTT Navigator, XCIPTV",
    },
    {
      device: "Google TV",
      players: "TiviMate, IPTV Smarters, OTT Navigator",
    },
    {
      device: "Samsung Smart TV",
      players: "IBO Player, SmartOne IPTV, SET IPTV, Smart IPTV",
    },
    {
      device: "LG Smart TV",
      players: "IBO Player, SmartOne IPTV, SET IPTV, SS IPTV",
    },
    {
      device: "Sony Smart TV",
      players: "IPTV Smarters, TiviMate, compatible Android TV players",
    },
    {
      device: "Hisense and TCL TV",
      players: "Compatible players available through the TV's app store",
    },
    {
      device: "Android Phones and Tablets",
      players: "IPTV Smarters, TiviMate, XCIPTV",
    },
    {
      device: "iPhone and iPad",
      players: "Smarters Player Lite, IPTVX, UHF IPTV, IPlayTV",
    },
    {
      device: "Apple TV",
      players: "IPTVX, UHF IPTV, IPlayTV, compatible Smarters apps",
    },
    {
      device: "Windows PC and Laptop",
      players: "VLC Media Player, IPTV Smarters, Kodi, IPTVnator",
    },
    {
      device: "Mac",
      players: "VLC Media Player, Kodi, IPTV Smarters",
    },
    {
      device: "MAG Box",
      players: "Built-in MAG portal",
    },
    {
      device: "Enigma2 Receiver",
      players: "Compatible IPTV plugins and media players",
    },
    {
      device: "Formuler Box",
      players: "MyTVOnline 2, MyTVOnline 3",
    },
    {
      device: "Roku",
      players:
        "Check the Roku Channel Store for available compatible applications",
    },
  ] as const,
  rokuFootnote:
    "If you cannot find a compatible IPTV application, consider connecting a supported Firestick or Android TV device to your Roku television through an HDMI port. The television can then display content from the external device.",
} as const;

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_CONTENT = {
  index: "10",
  sectionLabel: "FAQ",
  heading: "Frequently Asked Questions",
  items: [
    {
      question: "1. What is Sky Glass IPTV?",
      answer:
        "Sky Glass IPTV is an internet-based television service that provides access to available live TV channels, sports, movies, series and on-demand entertainment through compatible devices and IPTV players.",
    },
    {
      question: "2. How can I buy a Sky Glass IPTV subscription in the UK?",
      answer:
        "Choose your preferred subscription plan, contact our team through WhatsApp and confirm your order. Once your order is processed, you will receive your IPTV login details and installation instructions.",
    },
    {
      question: "3. Does Sky Glass IPTV offer a 24-hour free trial?",
      answer:
        "Yes, you can request a 24-hour free IPTV trial to explore available channels, movies and sports before purchasing a subscription. Contact our team for trial access.",
    },
    {
      question: "4. What is the Sky Glass Downloader code for Firestick?",
      answer:
        "The Sky Glass Downloader code provided for Firestick installation is 9557305. Enter it into the Downloader application to access the supplied app installation file. The code does not activate your subscription.",
    },
    {
      question: "5. How do I download Sky Glass IPTV on Firestick?",
      answer:
        "Install Downloader by AFTVnews from the Amazon Appstore, enter the verified download code, install the supplied IPTV player and add your subscription credentials to complete the setup.",
    },
    {
      question: "6. Which devices support Sky Glass IPTV?",
      answer:
        "You can use compatible IPTV players on Amazon Firestick, Fire TV Cube, Android TV, Google TV, Samsung and LG Smart TVs, Android phones, iPhones, iPads, Apple TV, Windows, Mac, MAG, Enigma2 and Formuler devices.",
    },
    {
      question: "7. Which IPTV players can I use with Sky Glass IPTV?",
      answer:
        "Popular options include TiviMate, IPTV Smarters, XCIPTV, IBO Player, SmartOne IPTV, IPTVX, VLC Media Player and MyTVOnline. Availability depends on your device and operating system.",
    },
    {
      question: "8. What channels can I watch with Sky Glass IPTV UK?",
      answer:
        "Available channel categories may include BBC, ITV, Channel 4, Channel 5, Sky Sports, TNT Sports, entertainment, news, children's programming and international television. Channel availability depends on your subscription package.",
    },
    {
      question:
        "9. Can I watch Premier League and other sports on Sky Glass IPTV?",
      answer:
        "You can explore available football, cricket, boxing, UFC, Formula 1, rugby, tennis and other sports coverage. Specific competitions, broadcasters and events depend on the current channel package.",
    },
    {
      question: "10. Does Sky Glass IPTV include movies and TV series?",
      answer:
        "Compatible IPTV services may provide video-on-demand libraries featuring movies, television series, documentaries, comedy, action, drama and other entertainment. Available titles depend on the current catalogue.",
    },
    {
      question: "11. How much does a Sky Glass IPTV subscription cost?",
      answer:
        "Our subscription packages start at £12 for one month. You can also choose three months for £20, six months for £30 or twelve months for £45. The 12-month package offers the lowest monthly equivalent at £3.75.",
    },
    {
      question: "12. How can I become an IPTV reseller in the UK?",
      answer:
        "Contact our team to discuss becoming a Sky Glass IPTV reseller. You can enquire about reseller packages, panel access, customer account management, credits and available partnership options.",
    },
    {
      question: "13. What is an IPTV reseller panel?",
      answer:
        "An IPTV reseller panel is a management platform that allows authorised resellers to create and manage customer accounts, allocate subscription credits and monitor account activations, depending on the panel's available features.",
    },
    {
      question: "14. What should I do if Sky Glass IPTV is not working?",
      answer:
        "First, check your internet connection and restart your device and IPTV player. Verify your subscription credentials, refresh your playlist and check for application updates. If the problem continues, contact support for assistance.",
    },
  ] satisfies FaqItem[],
} as const;

export const FINAL_CTA_CONTENT = {
  index: "11",
  sectionLabel: "Get Started",
  heading: "Ready to Experience Premium Sky Glass IPTV in the UK?",
  body: "Explore flexible Sky Glass IPTV subscription plans, enjoy available live TV, sports, movies and on-demand entertainment across compatible devices. Choose your package, request a 24-hour free trial or speak with our team to get started.",
  primaryCta: "Get Your 24-Hour Free Trial",
  secondaryCta: "Buy Sky Glass IPTV Subscription",
  microcopy: "Flexible plans · Device setup guidance · Customer support",
} as const;

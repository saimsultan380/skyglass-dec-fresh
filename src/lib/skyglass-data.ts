export interface PlanOption {
  value: number;
  term: string;
  price: string;
  monthly: string;
  bestFor: string;
}

export interface DeviceGuide {
  id: string;
  num: number;
  device: string;
  apps: string;
  icon: "remote" | "box" | "tv" | "phone" | "laptop";
  title: string;
  family: "tv" | "box" | "mobile" | "computer";
  synonym: string;
  downloaderCode?: string;
  intro: string;
  steps: string[];
  importantNote?: string;
  outro?: string;
  hasSupportLink?: boolean;
  supportPrefix?: string;
  supportSuffix?: string;
}

export interface FaqItem {
  id: string;
  num: number;
  question: string;
  answer: string;
}

export const PLANS: PlanOption[] = [
  {
    value: 0,
    term: "1 Month",
    price: "£12",
    monthly: "£12/month",
    bestFor: "Short-term viewing",
  },
  {
    value: 1,
    term: "3 Months",
    price: "£20",
    monthly: "£6.67/month",
    bestFor: "Flexible entertainment",
  },
  {
    value: 2,
    term: "6 Months",
    price: "£30",
    monthly: "£5/month",
    bestFor: "Regular viewers",
  },
  {
    value: 3,
    term: "12 Months",
    price: "£45",
    monthly: "£3.75/month",
    bestFor: "Maximum savings",
  },
];

export const HIGHLIGHTS: string[] = [
  "Live UK and international TV channels",
  "Sports, movies, series and entertainment",
  "HD, Full HD and 4K content where available",
  "Electronic Programme Guide (EPG) support",
  "Flexible Sky Glass IPTV subscription plans",
  "Compatible IPTV players and installation guidance",
  "Firestick, Smart TV, Android, iOS and MAG device support",
  "24-hour free trial to explore the service",
  "Subscription assistance and customer support",
];

export const DEVICE_GUIDES: DeviceGuide[] = [
  {
    id: "guide-1",
    num: 1,
    device: "Amazon Firestick",
    apps: "IPTV Smarters, TiviMate, XCIPTV, OTT Navigator",
    icon: "remote",
    title: "Amazon Firestick: How to Download Sky Glass IPTV",
    family: "box",
    synonym: "fire tv stick amazon stick aftvnews downloader 9557305",
    downloaderCode: "9557305",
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
      "The Downloader code 9557305 is for accessing the application download. It is not your IPTV username, password or subscription activation code.",
    hasSupportLink: true,
    supportPrefix: "Need a Sky Glass Downloader code? ",
    supportSuffix: " to obtain the correct download instructions for your subscription.",
  },
  {
    id: "guide-2",
    num: 2,
    device: "Fire TV Cube",
    apps: "IPTV Smarters, TiviMate, XCIPTV",
    icon: "box",
    title: "Fire TV Cube: Install Your IPTV Player",
    family: "box",
    synonym: "amazon cube",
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
    outro:
      "You can use this method to configure your Sky Glass IPTV subscription on a compatible Fire TV Cube.",
  },
  {
    id: "guide-3",
    num: 3,
    device: "Android TV",
    apps: "TiviMate, IPTV Smarters, OTT Navigator, XCIPTV",
    icon: "tv",
    title: "Android TV: Sky Glass IPTV App Download and Setup",
    family: "tv",
    synonym: "tv box",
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
    outro:
      "If you cannot find the required application in Google Play, contact support for an alternative installation method.",
  },
  {
    id: "guide-4",
    num: 4,
    device: "Google TV",
    apps: "TiviMate, IPTV Smarters, OTT Navigator",
    icon: "tv",
    title: "Google TV: Set Up Sky Glass IPTV",
    family: "tv",
    synonym: "chromecast",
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
    outro:
      "Use a compatible remote or connected keyboard to make entering longer account details easier.",
  },
  {
    id: "guide-5",
    num: 5,
    device: "Samsung Smart TV",
    apps: "IBO Player, SmartOne IPTV, SET IPTV, Smart IPTV",
    icon: "tv",
    title: "Samsung Smart TV: Download and Configure an IPTV Player",
    family: "tv",
    synonym: "tizen",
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
    outro:
      "Samsung televisions use different operating systems and models, so not every IPTV player will be available on every TV.",
  },
  {
    id: "guide-6",
    num: 6,
    device: "LG Smart TV",
    apps: "IBO Player, SmartOne IPTV, SET IPTV, SS IPTV",
    icon: "tv",
    title: "LG Smart TV: Sky Glass IPTV Installation Guide",
    family: "tv",
    synonym: "webos",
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
    outro:
      "If your preferred player does not appear in the LG app store, check its compatibility with your TV's webOS version before choosing an alternative.",
  },
  {
    id: "guide-7",
    num: 7,
    device: "Sony Smart TV",
    apps: "IPTV Smarters, TiviMate, compatible Android TV players",
    icon: "tv",
    title: "Sony Smart TV: Set Up IPTV on Your Television",
    family: "tv",
    synonym: "",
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
    outro:
      "For older Sony Smart TVs that do not use Android TV or Google TV, check the available applications for your specific model.",
  },
  {
    id: "guide-8",
    num: 8,
    device: "Hisense and TCL TV",
    apps: "Compatible players available through the TV's app store",
    icon: "tv",
    title: "Hisense and TCL Smart TVs: IPTV Setup Instructions",
    family: "tv",
    synonym: "roku vidaa",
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
    outro:
      "If your television does not support your preferred player, you can consider using a compatible Firestick or Android TV device connected through HDMI.",
  },
  {
    id: "guide-9",
    num: 9,
    device: "Android Phones and Tablets",
    apps: "IPTV Smarters, TiviMate, XCIPTV",
    icon: "phone",
    title: "Android Phones and Tablets: Download Sky Glass IPTV",
    family: "mobile",
    synonym: "android mobile",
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
    outro:
      "You can then browse available channels, movies and series directly from your Android device.",
  },
  {
    id: "guide-10",
    num: 10,
    device: "iPhone and iPad",
    apps: "Smarters Player Lite, IPTVX, UHF IPTV, IPlayTV",
    icon: "phone",
    title: "iPhone and iPad: Install an IPTV Player on iOS",
    family: "mobile",
    synonym: "apple ios ipados",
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
    outro:
      "The availability of individual players and their supported login methods may vary. Check the app's current requirements before installing.",
  },
  {
    id: "guide-11",
    num: 11,
    device: "Apple TV",
    apps: "IPTVX, UHF IPTV, IPlayTV, compatible Smarters apps",
    icon: "tv",
    title: "Apple TV: Configure Your IPTV Subscription",
    family: "box",
    synonym: "tvos",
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
    outro:
      "Some applications also support playlist configuration through a companion website. Follow the application's official instructions when using this method.",
  },
  {
    id: "guide-12",
    num: 12,
    device: "Windows PC and Laptop",
    apps: "VLC Media Player, IPTV Smarters, Kodi, IPTVnator",
    icon: "laptop",
    title: "Windows PC and Laptop: Watch IPTV on Windows",
    family: "computer",
    synonym: "pc windows 10 windows 11",
    intro:
      "You can use a compatible IPTV player on a Windows 10 or Windows 11 computer.",
    steps: [
      "Download VLC Media Player or another compatible IPTV application from its official website.",
      "Install and launch the software.",
      "For an M3U playlist, open the network stream option in VLC.",
      "Paste your supplied M3U playlist URL.",
      "Select Play and wait for the available stream to load.",
    ],
    outro:
      "Alternatively, use a compatible IPTV application that supports Xtream Codes API login to access channel categories and VOD menus.",
  },
  {
    id: "guide-13",
    num: 13,
    device: "Mac",
    apps: "VLC Media Player, Kodi, IPTV Smarters",
    icon: "laptop",
    title: "Mac: Set Up Sky Glass IPTV on macOS",
    family: "computer",
    synonym: "macos imac macbook",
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
    outro: "Check the application's macOS compatibility before downloading it.",
  },
  {
    id: "guide-14",
    num: 14,
    device: "MAG Box",
    apps: "Built-in MAG portal",
    icon: "box",
    title: "MAG Box: Configure Your IPTV Portal",
    family: "box",
    synonym: "infomir",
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
    hasSupportLink: true,
    supportPrefix:
      "Your device may also require its MAC address to be registered with the provider. ",
    supportSuffix: " for the correct portal configuration.",
  },
  {
    id: "guide-15",
    num: 15,
    device: "Enigma2 Receiver",
    apps: "Compatible IPTV plugins and media players",
    icon: "box",
    title: "Enigma2: Install and Configure an IPTV Playlist",
    family: "box",
    synonym: "satellite",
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
    outro:
      "Installation methods vary between Enigma2 models, so confirm the correct procedure before installing additional plugins.",
  },
  {
    id: "guide-16",
    num: 16,
    device: "Formuler Box",
    apps: "MyTVOnline 2, MyTVOnline 3",
    icon: "box",
    title: "Formuler Box: Configure IPTV Using MyTVOnline",
    family: "box",
    synonym: "mytvonline",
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
    outro: "Use the version supported by your particular Formuler model.",
  },
  {
    id: "guide-17",
    num: 17,
    device: "Roku",
    apps: "Check the Roku Channel Store for available compatible applications",
    icon: "box",
    title: "Roku: Check IPTV Application Compatibility",
    family: "box",
    synonym: "roku tv",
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
];

export const ENTERTAINMENT_CATEGORIES = [
  {
    icon: "sports",
    title: "Live Sports",
    description:
      "Football, Premier League, Champions League, Cricket, Boxing, UFC, Formula 1, MotoGP, Rugby, Tennis, Basketball, Golf, Darts and Snooker.",
  },
  {
    icon: "tv",
    title: "UK Live TV Channels",
    description:
      "BBC One, BBC Two, ITV, ITV2, Channel 4, Channel 5, Sky Atlantic, Sky Max, E4 and More4.",
  },
  {
    icon: "film",
    title: "Movies & Cinema",
    description:
      "Action, Comedy, Drama, Horror, Thriller, Romance, Science Fiction, Documentaries and Sky Cinema.",
  },
  {
    icon: "play",
    title: "On-Demand Entertainment",
    description:
      "Latest Movies, TV Series, Complete Seasons, Box Sets, Classic Films and Popular Shows.",
  },
  {
    icon: "paper",
    title: "News & Current Affairs",
    description:
      "BBC News, Sky News, GB News, ITV News, CNN, Al Jazeera and CNBC.",
  },
  {
    icon: "smile",
    title: "Kids & Family",
    description:
      "CBeebies, CBBC, Cartoon Network, Nickelodeon, Nick Jr, Disney Channel and Cartoonito.",
  },
  {
    icon: "globe",
    title: "International Channels",
    description:
      "European, Asian, Arabic, South Asian, African and international news and entertainment channels.",
  },
] as const;

export const WHY_CHOOSE_REASONS = [
  {
    icon: "film",
    title: "Extensive Entertainment Selection",
    description:
      "Explore available UK and international TV channels, live sports, movies, series and on-demand entertainment.",
  },
  {
    icon: "calendar",
    title: "Flexible IPTV Subscription Plans",
    description:
      "Choose 1, 3, 6 or 12-month Sky Glass IPTV subscription packages to match your budget and viewing needs.",
  },
  {
    icon: "screens",
    title: "Wide Device Compatibility",
    description:
      "Set up your IPTV subscription on Firestick, Smart TVs, Android, iOS, Apple TV, Windows, MAG and more.",
  },
  {
    icon: "clock",
    title: "24-Hour Free IPTV Trial",
    description:
      "Request a free trial to explore the available channels, test compatibility and experience the service before purchasing.",
  },
  {
    icon: "tech",
    title: "Installation & Technical Assistance",
    description:
      "Get guidance with IPTV player selection, app installation, playlist configuration and common streaming issues.",
  },
  {
    icon: "people",
    title: "IPTV Reseller Opportunities",
    description:
      "Interested in starting an IPTV business? Explore our IPTV reseller panel and partnership options for UK-based resellers.",
  },
] as const;

export const BUY_STEPS = [
  {
    title: "Choose Your Subscription Plan",
    description:
      "Compare our 1, 3, 6 and 12-month IPTV subscription UK packages and select the option that suits your budget.",
  },
  {
    title: "Contact Our Subscription Team",
    description:
      "Get in touch through WhatsApp or our contact channel to confirm your selected package and request ordering assistance.",
  },
  {
    title: "Receive Your IPTV Login Details",
    description:
      "Once your order is confirmed, receive your subscription credentials and the necessary setup instructions.",
  },
  {
    title: "Install, Connect and Start Watching",
    description:
      "Set up a compatible IPTV player on your preferred device, enter your account details and explore available channels and entertainment.",
  },
] as const;

export const RESELLER_PERKS: string[] = [
  "Access to an IPTV reseller panel.",
  "Manage and activate customer accounts.",
  "Flexible reseller credit options.",
  "Build and manage your own customer base.",
  "Subscription management assistance.",
  "Support for UK-based IPTV resellers.",
];

export const FAQS: FaqItem[] = [
  {
    id: "faq-1",
    num: 1,
    question: "What is Sky Glass IPTV?",
    answer:
      "Sky Glass IPTV is an internet-based television service that provides access to available live TV channels, sports, movies, series and on-demand entertainment through compatible devices and IPTV players.",
  },
  {
    id: "faq-2",
    num: 2,
    question: "How can I buy a Sky Glass IPTV subscription in the UK?",
    answer:
      "Choose your preferred subscription plan, contact our team through WhatsApp and confirm your order. Once your order is processed, you will receive your IPTV login details and installation instructions.",
  },
  {
    id: "faq-3",
    num: 3,
    question: "Does Sky Glass IPTV offer a 24-hour free trial?",
    answer:
      "Yes, you can request a 24-hour free IPTV trial to explore available channels, movies and sports before purchasing a subscription. Contact our team for trial access.",
  },
  {
    id: "faq-4",
    num: 4,
    question: "What is the Sky Glass Downloader code for Firestick?",
    answer:
      "The Sky Glass Downloader code provided for Firestick installation is 9557305. Enter it into the Downloader application to access the supplied app installation file. The code does not activate your subscription.",
  },
  {
    id: "faq-5",
    num: 5,
    question: "How do I download Sky Glass IPTV on Firestick?",
    answer:
      "Install Downloader by AFTVnews from the Amazon Appstore, enter the verified download code, install the supplied IPTV player and add your subscription credentials to complete the setup.",
  },
  {
    id: "faq-6",
    num: 6,
    question: "Which devices support Sky Glass IPTV?",
    answer:
      "You can use compatible IPTV players on Amazon Firestick, Fire TV Cube, Android TV, Google TV, Samsung and LG Smart TVs, Android phones, iPhones, iPads, Apple TV, Windows, Mac, MAG, Enigma2 and Formuler devices.",
  },
  {
    id: "faq-7",
    num: 7,
    question: "Which IPTV players can I use with Sky Glass IPTV?",
    answer:
      "Popular options include TiviMate, IPTV Smarters, XCIPTV, IBO Player, SmartOne IPTV, IPTVX, VLC Media Player and MyTVOnline. Availability depends on your device and operating system.",
  },
  {
    id: "faq-8",
    num: 8,
    question: "What channels can I watch with Sky Glass IPTV UK?",
    answer:
      "Available channel categories may include BBC, ITV, Channel 4, Channel 5, Sky Sports, TNT Sports, entertainment, news, children's programming and international television. Channel availability depends on your subscription package.",
  },
  {
    id: "faq-9",
    num: 9,
    question: "Can I watch Premier League and other sports on Sky Glass IPTV?",
    answer:
      "You can explore available football, cricket, boxing, UFC, Formula 1, rugby, tennis and other sports coverage. Specific competitions, broadcasters and events depend on the current channel package.",
  },
  {
    id: "faq-10",
    num: 10,
    question: "Does Sky Glass IPTV include movies and TV series?",
    answer:
      "Compatible IPTV services may provide video-on-demand libraries featuring movies, television series, documentaries, comedy, action, drama and other entertainment. Available titles depend on the current catalogue.",
  },
  {
    id: "faq-11",
    num: 11,
    question: "How much does a Sky Glass IPTV subscription cost?",
    answer:
      "Our subscription packages start at £12 for one month. You can also choose three months for £20, six months for £30 or twelve months for £45. The 12-month package offers the lowest monthly equivalent at £3.75.",
  },
  {
    id: "faq-12",
    num: 12,
    question: "How can I become an IPTV reseller in the UK?",
    answer:
      "Contact our team to discuss becoming a Sky Glass IPTV reseller. You can enquire about reseller packages, panel access, customer account management, credits and available partnership options.",
  },
  {
    id: "faq-13",
    num: 13,
    question: "What is an IPTV reseller panel?",
    answer:
      "An IPTV reseller panel is a management platform that allows authorised resellers to create and manage customer accounts, allocate subscription credits and monitor account activations, depending on the panel's available features.",
  },
  {
    id: "faq-14",
    num: 14,
    question: "What should I do if Sky Glass IPTV is not working?",
    answer:
      "First, check your internet connection and restart your device and IPTV player. Verify your subscription credentials, refresh your playlist and check for application updates. If the problem continues, contact support for assistance.",
  },
];

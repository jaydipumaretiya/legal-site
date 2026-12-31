import { AppConfig } from "@/types/app";

export const apps: AppConfig[] = [
  {
    slug: "arrowescape",
    name: "Arrow Escape",
    description: "Relaxing arrow puzzle: tap each arrow to slide it off the board",
    developer: "Enlistech",
    supportEmail: "support@enlistech.com",
    website: "https://legal.enlistech.com",
    packageName: "com.enlistech.arrow.escape.game",
    category: "Games – Puzzle",
    icon: "Puzzle",
    version: "1.0",
    lastUpdated: "November 2026",

    permissions: [
      "Internet",
      "Network State",
      "Advertising ID",
      "App Tracking Transparency (iOS, optional)"
    ],

    collects: [
      "Game progress (levels, stars, hints, streaks, daily challenge results, event badges), stored locally only",
      "Name you type for name-shaped boards, stored locally only",
      "Sound and vibration preferences",
      "Ad consent choices (Google User Messaging Platform)",
      "Advertising ID / IDFA (IDFA only if you allow tracking), IP address, device and app info, collected by Google AdMob to serve and measure ads",
      "Ad interaction and diagnostic data, collected by Google AdMob"
    ],

    sharesData: true,
    sharesDataDetails: "Arrow Escape does not sell your data and has no servers of its own. To show ads, the Google Mobile Ads SDK (AdMob) and ad partners serving through AdMob mediation (such as Meta Audience Network) receive device identifiers, IP address and ad interaction data under their own privacy policies. In the EEA, UK and other regions that require it, ads are only requested after you give consent, and you can change your choice anytime under Settings > Ad privacy choices.",
    analytics: true,
    analyticsProvider: "",
    ads: true,
    adsProvider: "Google Mobile Ads (AdMob) Rewarded & Interstitial Ads, with Meta Audience Network via AdMob mediation",
    inAppPurchases: true,
    inAppPurchasesDetails: "Optional one-time \"Remove Ads\" purchase that permanently removes interstitial ads (optional rewarded ads stay available). Payments are processed entirely by Google Play Billing or the Apple App Store; Arrow Escape never sees or stores your payment details. The app only receives confirmation of which products you own, keeps that on your device, and lets you restore purchases on a new device from Settings > Restore purchases.",
    accountRequired: false,
    accountDeletion: false,
    faqs: [
      {
        question: "Does Arrow Escape store my progress on a server?",
        answer: "No. Your levels, stars, hints, streaks and the name you use for name boards are saved only on your device. Uninstalling the app or using Settings > Reset progress deletes them."
      },
      {
        question: "Why does Arrow Escape show ads and what data do they use?",
        answer: "Ads keep the game free. Google AdMob uses your device's advertising ID, IP address and basic device info to show and measure ads. On iOS, personalised ads use your IDFA only if you allow tracking when asked."
      },
      {
        question: "How can I change my ad privacy choices?",
        answer: "Where consent is required (EEA, UK and some US states), open Settings > Ad privacy choices. On Android you can also reset or delete your advertising ID in system settings; on iOS, turn off tracking under Settings > Privacy & Security > Tracking."
      },
      {
        question: "What happens when I share a board code or daily result?",
        answer: "Share codes and results are plain text created on your device and sent through your phone's share sheet only when you choose to share. Arrow Escape does not upload them anywhere."
      },
      {
        question: "Do I need an account?",
        answer: "No. Arrow Escape has no sign-up or login, so there is no account to delete. Your data stays on your device."
      },
      {
        question: "How does the Remove Ads purchase work?",
        answer: "It is an optional one-time purchase that removes the ads shown between levels forever. Payment is handled by Google Play or the App Store. On a new phone, open Settings > Restore purchases with the same store account."
      }
    ],

    // ---- NEW optional fields (this app needs them; useful for every app that runs ads) ----
    platforms: ["Android", "iOS"],
    iosBundleId: "com.enlistech.arrow.escape.game.ArrowEscape",
    thirdParties: [
      { name: "Google AdMob", purpose: "Advertising", policyUrl: "https://policies.google.com/privacy" },
      { name: "Google User Messaging Platform", purpose: "Consent management", policyUrl: "https://policies.google.com/privacy" },
      { name: "Meta Audience Network", purpose: "Advertising (via AdMob mediation)", policyUrl: "https://www.facebook.com/privacy/policy" },
      { name: "Google Play Games Services / Apple Game Center", purpose: "Leaderboards (your gamer name and scores are visible to other players; optional)", policyUrl: "https://policies.google.com/privacy" },
      { name: "Google Firebase Remote Config", purpose: "Remote app settings (no personal data, uses a random installation ID)", policyUrl: "https://firebase.google.com/support/privacy" }
    ],
    consent: "In the EEA, UK and some US states a consent form is shown before any ads are requested. On iOS, tracking is only used if you allow it (App Tracking Transparency).",
    userControls: [
      "Settings > Reset progress: deletes all game data on the device",
      "Settings > Ad privacy choices: change ad consent (shown where required)",
      "iOS Settings > Privacy & Security > Tracking",
      "Android Settings > Privacy > Ads: reset or delete your advertising ID"
    ],
    dataRetention: "Game data stays on the device until you reset progress or uninstall. Ad data is kept by Google and its ad partners under their own policies.",
    childrenPrivacy: "Arrow Escape is not directed at children under 13 and does not knowingly collect their personal data."
  },
  {
    "slug": "stillo",
    "name": "Stillo",
    "description": "Calm, minimal home screen launcher that pauses you before distracting apps",
    "developer": "Enlistech",
    "supportEmail": "support@enlistech.com",
    "website": "https://legal.enlistech.com",
    "packageName": "com.enlistech.stillo",
    "category": "Productivity",
    "icon": "Hourglass",
    "version": "1.0.0",
    "lastUpdated": "December 2026",
    "permissions": [
      "Usage Access (optional, to show screen time)",
      "Set Wallpaper (only when you choose Match phone wallpaper)",
      "See installed apps that can be launched (package visibility for the app list)",
      "Home app (only if you set Stillo as your default launcher)",
      "Google Play Billing (for the optional Pro purchase)"
    ],
    "collects": [
      "List of apps installed on your device, read on the device to show your app drawer, never stored or sent anywhere",
      "Your home screen apps and which apps you chose to pause, stored locally only",
      "Pause history (which paused app you tried to open, when, and whether you opened it or turned back), stored locally only",
      "Screen time per app, read on the device from Android usage access only if you allow it, never stored or sent anywhere",
      "Look and feel preferences (theme, background, font, text size, clock and date style, pause length), stored locally only",
      "Whether you own Stillo Pro, confirmed by Google Play and stored locally only"
    ],
    "sharesData": false,
    "sharesDataDetails": "Stillo does not sell or share your data and has no servers, accounts, ads or analytics. Your apps, pauses and screen time are read and kept on your device. The only part that talks to Google is the optional Stillo Pro purchase: it is handled by Google Play, and the Google Play Billing Library may send its own diagnostic data to Google under Google's privacy policy.",
    "analytics": false,
    "analyticsProvider": "",
    "ads": false,
    "adsProvider": "",
    "inAppPurchases": true,
    "inAppPurchasesDetails": "Optional one-time \"Stillo Pro\" purchase that unlocks pauses on more than 3 apps and clock and date styles. Payments are processed entirely by Google Play Billing; Stillo never sees or stores your payment details. The app only receives confirmation that you own Pro, keeps that on your device, and lets you restore it on a new device from Settings > Stillo Pro > Restore purchase.",
    "accountRequired": false,
    "accountDeletion": false,
    "faqs": [
      {
        "question": "Does Stillo send my app usage or screen time anywhere?",
        "answer": "No. Screen time, your apps and your pauses are read and kept on your device and are never uploaded. Only the optional Pro purchase talks to Google Play."
      },
      {
        "question": "Why does Stillo ask for usage access?",
        "answer": "Usage access lets Stillo show how long you have used your phone today, compare it with yesterday and list your most used apps. It is optional: without it, the launcher and pauses still work, only screen time is hidden. You can turn it off anytime in Android Settings > Apps > Special app access > Usage access."
      },
      {
        "question": "Why can Stillo change my wallpaper?",
        "answer": "Only when you tap Settings > Match phone wallpaper and confirm. Stillo then sets your home screen wallpaper to its background colour so the wallpaper does not flash when you leave Recents. Your lock screen is not changed, and Stillo cannot restore your old wallpaper."
      },
      {
        "question": "What is stored about the apps I pause?",
        "answer": "Each time you open a paused app, Stillo saves the app, the time, and whether you continued or turned back. This lets it tell you how many times you tried to open an app today and how many times you turned back. It stays on your device only."
      },
      {
        "question": "Do I need an account?",
        "answer": "No. Stillo has no sign-up or login, so there is no account to delete. Your data stays on your device."
      },
      {
        "question": "How do I delete my Stillo data?",
        "answer": "Open Android Settings > Apps > Stillo > Storage and tap Clear storage, or uninstall Stillo. This removes your home screen apps, pause settings, pause history and preferences."
      },
      {
        "question": "How does Stillo Pro work?",
        "answer": "Stillo is free with pauses on up to 3 apps. Stillo Pro is a one-time purchase, not a subscription, that removes that limit and unlocks clock and date styles. Payment is handled by Google Play. On a new phone, open Settings > Stillo Pro > Restore purchase with the same Google account."
      }
    ],
    "platforms": [
      "Android"
    ],
    "thirdParties": [
      {
        "name": "Google Play Billing",
        "purpose": "Optional Stillo Pro purchase and its diagnostics",
        "policyUrl": "https://policies.google.com/privacy"
      }
    ],
    "consent": "Stillo asks before it uses anything sensitive: usage access is only granted by you in Android settings, and the wallpaper is only changed after you confirm. There are no ads or tracking, so no ad consent is needed.",
    "userControls": [
      "Settings > Usage access: open Android settings to allow or remove usage access",
      "Settings > Show screen time on home: hide screen time",
      "Long-press an app > Stop pausing: turn off the pause for that app",
      "Settings > Default home app: switch to another launcher anytime",
      "Android Settings > Apps > Stillo > Storage > Clear storage: deletes all Stillo data on the device"
    ],
    "dataRetention": "All Stillo data stays on the device until you clear Stillo's storage or uninstall it. If Android backup is turned on for your phone, Android may include Stillo's settings in your own device backup to your Google account; Enlistech cannot access that backup. Purchase records are kept by Google Play under its own policy.",
    "childrenPrivacy": "Stillo is not directed at children under 13 and does not knowingly collect their personal data."
  },
  {
    "slug": "awallpaper",
    "name": "AWallpaper",
    "description": "Automatic wallpaper changer that rotates your own photos and curated wallpaper packs on a schedule",
    "developer": "Enlistech",
    "supportEmail": "support@enlistech.com",
    "website": "https://legal.enlistech.com",
    "packageName": "hd.awasome.ui.wallpaper",
    "category": "Personalization",
    "icon": "Wallpaper",
    "version": "1.9.2",
    "lastUpdated": "December 2026",
    "permissions": [
      "Set Wallpaper (to apply the wallpapers you choose or schedule)",
      "Live wallpaper (only if you pick AWallpaper Live in the system wallpaper picker)",
      "Access to folders and images you pick (through Android's file picker, read-only, only the ones you choose)",
      "Internet (only for the Explore tab: loading the wallpaper catalog, previews and the packs you add)",
      "Notifications (optional, to show a notice when your wallpaper changes)",
      "Run at startup (to resume your wallpaper schedule after a restart or app update)",
      "Ignore battery optimizations (optional, only if you tap Exempt from Battery Optimization)",
      "Write to storage on Android 9 and older (only when you tap Save Copy)",
      "Google Play Billing (for the optional Pro purchase)"
    ],
    "collects": [
      "Images and folders you add to albums, read on the device to change your wallpaper; images you pick one by one are copied into AWallpaper's private storage, never uploaded",
      "Wallpapers you add from Explore, downloaded from Enlistech's wallpaper server and stored locally only",
      "Your albums, linked folders, tags, schedule and effect settings (blur, dim, vignette, scaling), stored locally only",
      "Wallpaper history (which image was applied, to which screen and when), stored locally only",
      "Look and feel preferences (theme, dynamic color, glass effect, live wallpaper options), stored locally only",
      "Whether you own AWallpaper Pro, confirmed by Google Play and stored locally only"
    ],
    "sharesData": false,
    "sharesDataDetails": "AWallpaper does not sell or share your data and has no accounts, ads or analytics. Your photos, albums and settings stay on your device. When you open Explore, the app requests the wallpaper catalog and images from Enlistech's wallpaper server; like any web request, this reveals your IP address and app version to the server, and no personal information or photos are sent. The optional Pro purchase is handled by Google Play, and the Google Play Billing Library may send its own diagnostic data to Google under Google's privacy policy.",
    "analytics": false,
    "analyticsProvider": "",
    "ads": false,
    "adsProvider": "",
    "inAppPurchases": true,
    "inAppPurchasesDetails": "Optional one-time \"AWallpaper Pro\" purchase that unlocks premium wallpaper packs in Explore. Payments are processed entirely by Google Play Billing; AWallpaper never sees or stores your payment details. The app only receives confirmation that you own Pro, keeps that on your device, and lets you restore it on a new device from Explore > AWallpaper Pro > Restore.",
    "accountRequired": false,
    "accountDeletion": false,
    "faqs": [
      {
        "question": "Does AWallpaper upload my photos?",
        "answer": "No. Images and folders you add are read on your device and never uploaded. Images you pick one by one are copied into AWallpaper's private storage so they keep working if Android revokes access to the original."
      },
      {
        "question": "Why does AWallpaper use the internet?",
        "answer": "Only for the Explore tab, which loads a catalog of wallpaper packs, shows previews and downloads the images you add. Your own photos, albums and schedule work fully offline."
      },
      {
        "question": "Why does AWallpaper ask for folder access?",
        "answer": "When you link a folder to an album, Android asks you to grant read access to that one folder so AWallpaper can find new images in it. You can remove a folder from the album at any time, and AWallpaper then gives the access back."
      },
      {
        "question": "Why does AWallpaper run at startup?",
        "answer": "So your wallpaper schedule continues after you restart your phone or the app updates. If you turn the schedule off, nothing runs."
      },
      {
        "question": "Can other apps change my wallpaper through AWallpaper?",
        "answer": "Only if you turn on Settings > Allow Automation Apps. Then automation apps such as Tasker can ask AWallpaper to switch to the next wallpaper. It is off by default."
      },
      {
        "question": "Do I need an account?",
        "answer": "No. AWallpaper has no sign-up or login, so there is no account to delete. Your data stays on your device."
      },
      {
        "question": "How do I delete my AWallpaper data?",
        "answer": "Open Android Settings > Apps > AWallpaper > Storage and tap Clear storage, or uninstall AWallpaper. This removes your albums, tags, copied and downloaded images, history and settings. Your original photos and anything saved with Save Copy are not touched."
      },
      {
        "question": "How does AWallpaper Pro work?",
        "answer": "AWallpaper is free, including all wallpaper changing features and the free Explore packs. AWallpaper Pro is a one-time purchase, not a subscription, that unlocks premium wallpaper packs. Payment is handled by Google Play. On a new phone, open Explore and tap Restore with the same Google account."
      }
    ],
    "platforms": [
      "Android"
    ],
    "thirdParties": [
      {
        "name": "Google Play Billing",
        "purpose": "Optional AWallpaper Pro purchase and its diagnostics",
        "policyUrl": "https://policies.google.com/privacy"
      }
    ],
    "consent": "AWallpaper only reads the images and folders you pick in Android's file picker, asks before showing notifications, and only asks to skip battery optimization when you tap that option. Automation access is off until you turn it on. There are no ads or tracking, so no ad consent is needed.",
    "userControls": [
      "Album > remove a folder or image: stops AWallpaper from reading it and gives folder access back",
      "Changer tab: turn the wallpaper schedule on or off",
      "Settings > Wallpaper Change Notification: turn change notifications off",
      "Settings > Allow Automation Apps: allow or block other apps from changing your wallpaper",
      "Settings > History > Clear: delete your wallpaper history",
      "Android Settings > Apps > AWallpaper > Storage > Clear storage: deletes all AWallpaper data on the device"
    ],
    "dataRetention": "All AWallpaper data stays on the device until you delete it in the app, clear AWallpaper's storage or uninstall it. AWallpaper's data is excluded from Android backup and device transfer. Enlistech's wallpaper server may keep standard request logs, such as IP addresses, for a limited time to keep the service secure; they are not linked to you. Purchase records are kept by Google Play under its own policy.",
    "childrenPrivacy": "AWallpaper is not directed at children under 13 and does not knowingly collect their personal data."
  },
  {
    slug: "appmanager",
    name: "AppManager",
    description: "Modern Android Package Manager & System Diagnostic Tool",
    developer: "Enlistech",
    supportEmail: "support@enlistech.com",
    website: "https://legal.enlistech.com",
    packageName: "com.application.manager",
    category: "Tools & Utilities",
    icon: "Package",
    version: "1.1.0",
    lastUpdated: "August 2026",

    permissions: [
      "Query All Packages",
      "Package Usage Stats",
      "Kill Background Processes",
      "Post Notifications",
      "Read External Storage",
      "Write External Storage"
    ],

    collects: [
      "Installed applications list & metadata",
      "App usage & screen time diagnostics",
      "App storage breakdown (app, data, cache size)",
      "Mobile network data usage",
      "Extracted APK files (saved locally)",
      "Theme and sorting preferences"
    ],

    sharesData: false,
    sharesDataDetails: "AppManager does not sell, rent, or share any personal user data or installed application lists with third parties.",
    analytics: true,
    analyticsProvider: "Anonymized Firebase Crashlytics & Telemetry",
    ads: true,
    adsProvider: "Google Mobile Ads (AdMob) Adaptive Banner, Interstitial & App Open Ads",
    inAppPurchases: true,
    inAppPurchasesDetails: "Optional Pro Upgrade / Ad-Free lifetime license managed securely through Google Play Billing.",
    accountRequired: false,
    accountDeletion: false,

    faqs: [
      {
        question: "Does AppManager store my installed app list or APKs on a server?",
        answer: "No. All app package listing, storage statistics, screen time diagnostics, and extracted APK files are processed strictly locally on your device."
      },
      {
        question: "Why does AppManager request 'Usage Access' permission?",
        answer: "Android requires Usage Access permission so AppManager can compute screen time, app storage size breakdown, and mobile data usage."
      },
      {
        question: "Where are my extracted APK files saved?",
        answer: "Extracted APK files are saved locally on your device's internal storage under '/Android/data/com.application.manager/files/apks'."
      },
      {
        question: "How do In-App Purchases work in AppManager?",
        answer: "AppManager offers an optional In-App Purchase to unlock Pro features and remove ads permanently. All purchases are processed directly by Google Play Store billing."
      }
    ]
  },
  {
    slug: "widgets",
    name: "Widgets: Clock, Photo, Weather",
    description: "Aesthetic home screen widgets: clock, calendar, photo, weather and more, fully customizable",
    developer: "Enlistech",
    supportEmail: "support@enlistech.com",
    website: "https://legal.enlistech.com",
    packageName: "com.enlistech.widgets",
    category: "Personalization",
    icon: "LayoutGrid",
    version: "1.0",
    lastUpdated: "November 2026",

    permissions: [
      "Internet",
      "Network State",
      "Calendar (read only, optional: only asked when you add an Agenda widget)",
      "Google Play Billing"
    ],

    collects: [
      "Widget designs and settings you choose (colors, fonts, sizes, cities, countdown dates), stored locally only",
      "Notes, habit names, countdown titles and photo captions you type, stored locally only",
      "Photos you pick for photo widgets, copied into the app's private storage on your device only",
      "Habit check-ins and counter taps (for example glasses of water), stored locally only",
      "Calendar events, read on your device to draw the Agenda widget and never stored or sent anywhere",
      "Weather city you choose: the city name you search and its coordinates are sent to Open-Meteo to fetch the forecast",
      "App preferences (theme, dark mode, wallpaper colors)",
      "Subscription status (whether Enlistech Pro is active), received from Google Play and kept on your device"
    ],

    sharesData: false,
    sharesDataDetails: "Enlistech Widgets does not sell or share your data and has no servers of its own. To show weather, the app sends the city name you search for and the chosen city's coordinates to Open-Meteo, a free weather service, which also sees your IP address as part of any internet request. Your device location is never used. Photos, notes, habits and calendar events never leave your device.",
    analytics: false,
    analyticsProvider: "",
    ads: false,
    adsProvider: "",
    inAppPurchases: true,
    inAppPurchasesDetails: "Optional \"Enlistech Pro\" auto-renewing subscription (monthly or yearly, with a free trial where offered) that unlocks the Liquid Glass theme, premium widget designs and setups, and custom colors. Payments are processed entirely by Google Play Billing; Enlistech Widgets never sees or stores your payment details. The app only receives confirmation that your subscription is active, keeps that on your device, and lets you restore it from the Pro screen > Restore purchases. Cancel anytime in Google Play > Subscriptions.",
    accountRequired: false,
    accountDeletion: false,
    faqs: [
      {
        question: "Does Enlistech Widgets upload my photos, notes or calendar?",
        answer: "No. Photos you pick, notes, habits and counters are saved only on your device. Calendar events are read on your device to draw the Agenda widget and are never stored or sent anywhere."
      },
      {
        question: "Why does the weather widget need the internet, and does it use my location?",
        answer: "Weather comes from Open-Meteo, a free forecast service. You choose a city by name, and only that city's name and coordinates are sent. The app never asks for or uses your device location."
      },
      {
        question: "Why does the app ask for calendar access?",
        answer: "Only if you add an Agenda widget, so it can show your upcoming events. All other widgets work without it, and you can revoke it anytime in Android Settings > Apps > Enlistech Widgets > Permissions."
      },
      {
        question: "Are there ads or tracking?",
        answer: "No. Enlistech Widgets has no ads, no analytics and no tracking SDKs."
      },
      {
        question: "Do I need an account?",
        answer: "No. There is no sign-up or login, so there is no account to delete. Your data stays on your device."
      },
      {
        question: "How does Enlistech Pro work?",
        answer: "Pro is an optional subscription billed through Google Play. It unlocks Liquid Glass, premium designs and custom colors. Cancel anytime in Google Play > Subscriptions; on a new phone, open the Pro screen and tap Restore purchases with the same Google account."
      }
    ],

    platforms: ["Android"],
    thirdParties: [
      { name: "Open-Meteo", purpose: "Weather forecasts and city search (receives the city you choose and your IP address)", policyUrl: "https://open-meteo.com/en/terms" },
      { name: "Google Play Billing", purpose: "Subscription payments", policyUrl: "https://policies.google.com/privacy" }
    ],
    consent: "No ad or tracking consent is needed because the app has no ads or analytics. Calendar access is requested only when you add an Agenda widget and can be denied or revoked at any time.",
    userControls: [
      "Remove a widget from your home screen: its settings, notes and counts are deleted from the app",
      "Photos no widget uses anymore are deleted automatically the next time the app runs (kept 24 hours first, in case you are still editing)",
      "Android Settings > Apps > Enlistech Widgets > Permissions: revoke calendar access",
      "Android Settings > Apps > Enlistech Widgets > Storage > Clear data, or uninstall: deletes all app data",
      "Google Play > Subscriptions: cancel or manage Enlistech Pro"
    ],
    dataRetention: "Widget settings, notes, photos and habit data stay on the device until you remove the widget, clear app data or uninstall. Cached weather is refreshed about once an hour while a weather widget is placed. Open-Meteo handles request data under its own terms.",
    childrenPrivacy: "Enlistech Widgets is not directed at children under 13 and does not knowingly collect their personal data."
  },
  {
    slug: "depthclock",
    name: "Depth Clock",
    description: "Live wallpaper clock layered behind your photos with on-device AI subject depth, custom fonts, and glass effects",
    developer: "Enlistech",
    supportEmail: "support@enlistech.com",
    website: "https://legal.enlistech.com",
    packageName: "com.enlistech.depthclock",
    category: "Personalization",
    icon: "Clock",
    version: "1.0.0",
    lastUpdated: "December 2026",

    permissions: [
      "Internet",
      "Network State",
      "Live Wallpaper (BIND_WALLPAPER)"
    ],

    collects: [
      "Photos you pick, subject cutout masks, and saved wallpaper designs, stored locally on your device only",
      "Clock styling, font, layout, color, filter, lock screen assignment, and shuffle preferences, stored locally on your device (lightweight styling preferences may be included in Android Auto Backup)",
      "Optional battery level and next alarm time, read locally from Android system services only when enabled to display on your wallpaper (never stored or sent anywhere)",
      "Optional accelerometer tilt data, read locally in real time only while the wallpaper is visible and 3D parallax is enabled (never stored or sent anywhere)",
      "Purchase entitlement confirmation for the optional Pro unlock, handled by Google Play Billing",
      "Limited technical diagnostics and model-download telemetry, collected by Google Play Services / ML Kit to deliver and run the on-device subject segmentation model"
    ],

    sharesData: false,
    sharesDataDetails: "Depth Clock does not sell or share your personal data, contains no ads, and has no servers of its own. All photo processing and AI subject segmentation run locally on your device. Google Play Services (for ML Kit model delivery) and Google Play Billing (for optional Pro purchases) process limited technical or purchase information under Google's own privacy policy.",
    analytics: false,
    analyticsProvider: "",
    ads: false,
    adsProvider: "",
    inAppPurchases: true,
    inAppPurchasesDetails: "Optional one-time \"Depth Clock Pro\" purchase (product ID: pro_unlock) that permanently unlocks frosted glass clock finish, all 8 fonts, 3D tilt parallax, unlimited saved designs, and auto-shuffle. Payments are processed entirely by Google Play Billing; Depth Clock never sees or stores your payment details. The app only receives confirmation of your purchase status, caches it locally, and automatically restores or syncs it with Google Play on the same account.",
    accountRequired: false,
    accountDeletion: false,
    faqs: [
      {
        question: "Does Depth Clock upload my photos to a server?",
        answer: "No. Depth Clock uses the Android Photo Picker so you only grant access to the photo you choose, and subject cutout detection runs entirely on your device using Google ML Kit. Your photos and saved designs are never uploaded to Enlistech servers."
      },
      {
        question: "Why does Depth Clock use internet access if editing is offline?",
        answer: "Internet access is included by Google Play Services and Google Play Billing solely to download the on-device ML Kit subject segmentation model and to verify or restore the optional Pro purchase. Your photos are not sent over the internet."
      },
      {
        question: "Does Depth Clock access my whole photo gallery?",
        answer: "No. It uses Android's built-in Photo Picker, so it does not request broad photo or storage permissions and can only access the specific image you pick."
      },
      {
        question: "What happens when I enable Battery, Next Alarm, or 3D Parallax?",
        answer: "Those values are read locally in real time strictly to render your wallpaper. Battery level and alarm time are never stored or transmitted, and the accelerometer is only active while your live wallpaper is visible with 3D parallax enabled."
      },
      {
        question: "What happens when I share a wallpaper?",
        answer: "A PNG copy is generated locally on your device and shared through Android's system share sheet only when you tap Share. Depth Clock does not upload shared images anywhere."
      },
      {
        question: "Do I need an account?",
        answer: "No. Depth Clock has no sign-up or login, so there is no account to delete. Uninstalling the app or clearing its storage permanently deletes all local photos, cutouts, designs, and preferences."
      },
      {
        question: "How does the Depth Clock Pro purchase work?",
        answer: "It is an optional one-time purchase with no subscription and no ads. Payment is handled by Google Play. When you install Depth Clock on a new device with the same Google account, Pro is automatically restored through Google Play Billing."
      }
    ],

    platforms: ["Android"],
    thirdParties: [
      { name: "Google Play Services / ML Kit Subject Segmentation", purpose: "On-device AI subject cutout and model delivery", policyUrl: "https://policies.google.com/privacy" },
      { name: "Google Play Billing", purpose: "Optional one-time Pro purchase and restore", policyUrl: "https://policies.google.com/privacy" }
    ],
    consent: "Depth Clock displays no ads and performs no cross-app tracking, so no ad consent banner is required.",
    userControls: [
      "Home > Saved designs > Delete icon: removes any saved wallpaper design from your device",
      "Editor > More > Reset all styles: restores default clock and photo styling",
      "Editor > Photo > 3D parallax toggle: enables or disables live accelerometer reading",
      "Editor > Info toggles: enables or disables local date, battery, and next alarm display",
      "Android Settings > Apps > Depth Clock > Storage > Clear storage (or uninstall): deletes all local photos, cutouts, designs, and preferences"
    ],
    dataRetention: "Photos, cutouts, saved designs, and preferences stay on your device until you delete them or uninstall the app. Purchase records and limited ML Kit / Play Services diagnostics are retained by Google under its own privacy policy.",
    childrenPrivacy: "Depth Clock is not directed at children under 13 and does not knowingly collect their personal data."
  },
  {
    slug: "datamanager",
    name: "Data Usage Manager",
    description: "Advanced Data Usage Monitor & Network Statistics Tracker",
    developer: "Enlistech",
    supportEmail: "support@enlistech.com",
    website: "https://legal.enlistech.com",
    packageName: "app.internet.data.usage.manager",
    category: "Tools & Utilities",
    icon: "Activity",
    version: "2.0.0",
    lastUpdated: "August 2026",
    permissions: [
      "Package Usage Stats",
      "Query All Packages",
      "Post Notifications",
      "Foreground Service (Data Sync)",
      "Access Network & Wi-Fi State",
      "Receive Boot Completed",
      "Internet",
      "Billing"
    ],
    collects: [
      "Per-app network data usage (Mobile & Wi-Fi)",
      "Installed application list & metadata",
      "Historical usage statistics (Stored locally)",
      "Network connection details (SSID, SIM operator)",
      "Device identifiers (Anonymized for ads/analytics)",
      "User preferences (Theme, Language)"
    ],
    sharesData: false,
    sharesDataDetails: "Data Usage Manager does not sell or share your personal usage statistics. Non-identifiable device data may be used by Google services for ad delivery and crash reporting.",
    analytics: true,
    analyticsProvider: "Anonymized Firebase Crashlytics & Telemetry",
    ads: true,
    adsProvider: "Google Mobile Ads (AdMob) - Banners & Interstitials",
    inAppPurchases: true,
    inAppPurchasesDetails: "Optional Premium Upgrade to remove ads and unlock advanced historical filters.",
    accountRequired: false,
    accountDeletion: false,
    faqs: [
      {
        question: "Does the app store my usage data on a server?",
        answer: "No. Your network statistics and app usage history are processed and stored strictly locally on your device. We prioritize your privacy above all else."
      },
      {
        question: "How do In-App Purchases work?",
        answer: "We offer an optional 'Pro' upgrade which removes all advertisements permanently. This is a one-time purchase managed securely by the Google Play Store."
      },
      {
        question: "Why does the app contain ads?",
        answer: "Advertisements help us keep the core features of Data Usage Manager free for everyone. You can remove them at any time via the Premium upgrade in Settings."
      },
      {
        question: "What data is collected for Ads and Analytics?",
        answer: "We only collect anonymized technical data (like device model and crash logs) to improve app stability. No actual usage statistics or internet activity is ever uploaded."
      }
    ]
  },
  {
  "slug": "glass-icons",
  "name": "Glass Icons",
  "description": "Liquid-glass icon pack with 135 crafted icons, search, preview, and quick launcher apply",
  "developer": "Enlistech",
  "supportEmail": "support@enlistech.com",
  "website": "https://legal.enlistech.com",
  "packageName": "com.enlistech.glassicons",
  "category": "Personalization",
  "icon": "Sparkles",
  "version": "1.0.0",
  "lastUpdated": "December 2026",
  "permissions": [
    "Internet (only when you choose to send icon requests directly to our request server)",
    "See installed apps that can be launched (narrow package visibility for the Request tab)",
    "Check supported launchers (package visibility for Nova, Lawnchair, Niagara, Smart Launcher, Action Launcher, Apex, and ADW)"
  ],
  "collects": [
    "List of launchable apps installed on your device, read on the device to show which apps do not have an icon yet, never stored or uploaded automatically",
    "Whether supported launcher apps are installed, checked locally on the device only",
    "Component identifier (package/activity name) and display label of apps you explicitly select and submit from the Request tab (only when direct submission is enabled; otherwise handed to your chosen app via Android's share sheet)",
    "IP address processed transiently by Cloudflare for rate limiting (10 requests per 60 seconds) when you submit a direct icon request, never stored in our database"
  ],
  "sharesData": false,
  "sharesDataDetails": "Glass Icons does not sell or share your data and has no accounts, ads, or analytics. Installed apps and supported launchers are read locally on your device. If direct icon requests are enabled and you tap Send on the Request tab, the app sends only the apps you selected (component identifier and display label) over HTTPS to Enlistech's Cloudflare Worker and D1 database to count votes and prioritize new icons. Otherwise, tapping Share opens Android's standard share sheet so you choose where to send the text.",
  "analytics": false,
  "analyticsProvider": "",
  "ads": false,
  "adsProvider": "",
  "inAppPurchases": false,
  "inAppPurchasesDetails": "",
  "accountRequired": false,
  "accountDeletion": false,
  "faqs": [
    {
      "question": "Does Glass Icons upload my installed apps automatically?",
      "answer": "No. The app inspects launchable apps strictly on your device to list apps that do not have an icon yet. Nothing is ever sent in the background or without you selecting apps and tapping Send or Share."
    },
    {
      "question": "What is sent when I submit an icon request?",
      "answer": "Only the component identifier (package name and launcher activity name) and display label of the specific apps you checked. No name, email, device ID, advertising ID, location, or unchecked apps are sent."
    },
    {
      "question": "What if I use the Share button instead of Send?",
      "answer": "When direct submission is not configured or fails, Glass Icons opens Android's standard share sheet with the selected apps' text so you decide whether and where to send it."
    },
    {
      "question": "Does this policy cover Dark, Clear, and Tinted variants?",
      "answer": "Yes. Glass Icons (com.enlistech.glassicons), Glass Icons Dark (.dark), Glass Icons Clear (.clear), and Glass Icons Tinted (.tinted) share the same privacy practices and permissions."
    },
    {
      "question": "Why does Glass Icons ask to see installed apps?",
      "answer": "Android requires package visibility declarations so the Request tab can find launchable apps missing an icon and the Apply tab can detect supported launchers. Glass Icons uses narrow <queries> rules instead of QUERY_ALL_PACKAGES."
    },
    {
      "question": "Do I need an account?",
      "answer": "No. Glass Icons has no sign-up, login, ads, analytics, or in-app purchases, and Android auto-backup is disabled."
    },
    {
      "question": "How is my data stored and how can I delete it?",
      "answer": "Glass Icons does not store personal data on your device or attach any user identifier to icon request votes. To reset or remove the app locally, uninstall it or clear its storage in Android Settings. Request entries on the server contain only generic app component names and aggregate vote counts, which cannot be tied back to an individual user."
    }
  ],
  "platforms": [
    "Android"
  ],
  "thirdParties": [
    {
      "name": "Cloudflare Workers & D1",
      "purpose": "Receives optional user-initiated icon requests (component, label, vote count) and provides transient IP-based rate limiting",
      "policyUrl": "https://www.cloudflare.com/privacypolicy/"
    }
  ],
  "consent": "Glass Icons never sends data automatically. Icon requests are submitted only after you manually select apps and tap Send (or choose a destination in Android's share sheet). There are no ads or tracking, so no ad consent is needed.",
  "userControls": [
    "Request tab checkboxes: choose exactly which apps (if any) to include in a request",
    "Request tab Clear button: deselect all apps before sending or sharing",
    "Android share sheet: cancel or choose where to send requests when using Share fallback",
    "Android Settings > Apps > Glass Icons > Uninstall (or Storage > Clear storage): removes the app completely"
  ],
  "dataRetention": "Glass Icons stores no personal data on your device, and Android auto-backup is disabled (allowBackup=false). When direct icon requests are enabled, only generic component identifiers, app labels, aggregate vote counts, and a done flag are stored in Cloudflare D1 with no user identifier attached; completed entries may be removed during maintenance. Rate-limit IP checks are transient and not saved in the database.",
  "childrenPrivacy": "Glass Icons is not directed at children under 13 and does not knowingly collect their personal data."
  },
  {
    slug: "typeflow",
    name: "TypeFlow: Phone Keyboard for TV",
    description: "Seamless wireless keyboard, voice dictation, and smart remote typing tool for Android TV & Google TV.",
    developer: "Enlistech",
    supportEmail: "support@enlistech.com",
    website: "https://legal.enlistech.com",
    packageName: "app.enlistech.typeflow",
    category: "Tools & Utilities",
    icon: "Keyboard",
    version: "1.0.0",
    lastUpdated: "August 2026",

    permissions: [
      "Internet & Local Network",
      "Access Wi-Fi State",
      "Change Wi-Fi Multicast State (mDNS / NSD Discovery)",
      "Camera (QR Code TV Pairing)",
      "Record Audio (Speech-to-Text Voice Typing)",
      "Nearby Wi-Fi Devices"
    ],

    collects: [
      "Paired TV IP addresses & encryption keys (stored strictly on-device)",
      "Saved quick phrases & typing snippets (stored locally in DataStore)",
      "Active text input / clipboard items temporarily held in memory during live transmission",
      "UI and theme preferences (Dark mode, haptic feedback settings)"
    ],

    sharesData: false,
    sharesDataDetails: "TypeFlow does not transmit, log, sell, or share your keystrokes, voice recordings, clipboard data, or TV pairing details with external servers or third parties. All communication occurs strictly peer-to-peer over your local encrypted Wi-Fi network.",
    analytics: false,
    analyticsProvider: "None (Zero telemetry / tracking)",
    ads: false,
    adsProvider: "None",
    inAppPurchases: false,
    inAppPurchasesDetails: "No in-app purchases required.",
    accountRequired: false,
    accountDeletion: false,

    faqs: [
      {
        question: "Does TypeFlow send my keystrokes, passwords, or voice input to the cloud?",
        answer: "No. All text input, voice dictation (processed via on-device Android Speech Recognizer), and clipboard transfers are sent strictly peer-to-peer over your local encrypted Wi-Fi network directly to your Android TV."
      },
      {
        question: "Why does TypeFlow require Camera permission?",
        answer: "Camera access is used solely to scan the QR code displayed on your TV screen for instant, zero-configuration local network pairing."
      },
      {
        question: "Why does TypeFlow require Record Audio permission?",
        answer: "Microphone access is used only when you explicitly press the Voice Typing button to convert speech into text on your phone before sending it to your TV."
      },
      {
        question: "Does TypeFlow require creating an account or logging in?",
        answer: "No. TypeFlow works completely offline and locally without requiring any user registration, accounts, or cloud logins."
      }
    ]
  },
  {
    slug: "typeflow-tv",
    name: "TypeFlow TV: Remote Keyboard IME",
    description: "Android TV Input Method (IME) & Accessibility Service that receives real-time text input directly from your phone.",
    developer: "Enlistech",
    supportEmail: "support@enlistech.com",
    website: "https://legal.enlistech.com",
    packageName: "app.enlistech.typeflow.tv",
    category: "Tools & Utilities",
    icon: "Tv",
    version: "1.0.0",
    lastUpdated: "August 2026",

    permissions: [
      "Internet & Local Network (Local WebSocket Server)",
      "Access Wi-Fi State",
      "Change Wi-Fi Multicast State (Network Service Discovery Broadcast)",
      "Bind Input Method Service (IME Text Insertion)",
      "Bind Accessibility Service (Universal Smart Text Insertion)"
    ],

    collects: [
      "Authorized paired phone IDs & cryptographic auth tokens (saved locally)",
      "Local WebSocket server configuration & port bindings",
      "IME & typing preferences"
    ],

    sharesData: false,
    sharesDataDetails: "TypeFlow TV operates completely offline on your local network. It does not record keystrokes or share TV usage statistics, screen contents, or search queries with any third-party servers.",
    analytics: false,
    analyticsProvider: "None (Zero telemetry / tracking)",
    ads: false,
    adsProvider: "None",
    inAppPurchases: false,
    inAppPurchasesDetails: "No in-app purchases required.",
    accountRequired: false,
    accountDeletion: false,

    faqs: [
      {
        question: "Why does TypeFlow TV require Input Method (IME) or Accessibility permissions?",
        answer: "Android TV requires IME and Accessibility permissions to allow TypeFlow TV to inject text into focused input fields in streaming apps, search bars, and web browsers when received from your phone."
      },
      {
        question: "Does TypeFlow TV log or store passwords entered into streaming apps?",
        answer: "No. Keystrokes and text inputs are directly committed to the active application's input field in real time and are immediately discarded from memory."
      },
      {
        question: "Can someone on another network connect to my TV?",
        answer: "No. TypeFlow TV binds to your local private network (LAN) only and requires initial QR pairing with mutual cryptographic handshake verification."
      },
      {
        question: "Does TypeFlow TV collect telemetry or viewing habits?",
        answer: "No. TypeFlow TV collects zero analytics, telemetry, or app usage diagnostics."
      }
    ]
  }
];

export function getAppBySlug(slug: string): AppConfig | undefined {
  return apps.find((app) => app.slug.toLowerCase() === slug.toLowerCase());
}

export function getAllAppSlugs(): string[] {
  return apps.map((app) => app.slug);
}

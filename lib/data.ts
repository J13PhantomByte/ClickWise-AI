export type NavLink = {
  label: string;
  href: string;
};

export type DetailTopic = {
  slug: string;
  title: string;
  href: string;
  summary: string;
  icon: string;
  example?: string;
  warningSigns?: string[];
  checklist?: string[];
  whatItIs?: string;
  whyDangerous?: string;
  redFlags?: string[];
  actions?: string[];
  guide?: string[];
  mistakes?: string[];
  keyPoints?: string[];
  resourceFor?: string;
};

export type QuizQuestion = {
  question: string;
  options: { text: string; correct: boolean; feedback: string }[];
};

export const navLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Awareness", href: "/awareness" },
  { label: "AI Threats", href: "/ai-threats" },
  { label: "Quiz", href: "/quiz" },
  { label: "Simulator", href: "/simulator" },
  { label: "Tips", href: "/tips" },
  { label: "Resources", href: "/resources" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" }
];

export const awarenessTopics: DetailTopic[] = [
  {
    slug: "phishing-links",
    title: "Phishing Links",
    href: "/awareness/phishing-links",
    icon: "Link2",
    summary: "Fake links imitate campus portals, banks, delivery pages, or cloud logins to steal credentials.",
    example: "A student receives a message saying their scholarship form expires tonight and must log in through a shortened link.",
    warningSigns: ["Misspelled domains", "Shortened or masked links", "Urgent deadlines", "Requests for passwords or OTPs"],
    checklist: ["Preview the URL before opening", "Type trusted addresses manually", "Check HTTPS and the real domain", "Report suspicious links"]
  },
  {
    slug: "forgotten-logout",
    title: "Forgotten Logout",
    href: "/awareness/forgotten-logout",
    icon: "LogOut",
    summary: "Leaving accounts open on shared devices gives the next user access to private messages and files.",
    example: "After printing an assignment in the lab, a student leaves email open and someone sends messages from the account.",
    warningSigns: ["Shared computer use", "Remember-me prompts", "Open tabs with logged-in sessions", "No lock screen or guest profile"],
    checklist: ["Sign out from every tab", "Clear browser history on public devices", "Never save passwords", "Use incognito only as a temporary layer"]
  },
  {
    slug: "weak-passwords",
    title: "Weak Passwords",
    href: "/awareness/weak-passwords",
    icon: "KeyRound",
    summary: "Short, reused, or predictable passwords let attackers jump across many accounts after one leak.",
    example: "A gaming account leak exposes the same password a student also uses for campus email.",
    warningSigns: ["Names and birthdays", "Password reuse", "Simple keyboard patterns", "Passwords shared in chat"],
    checklist: ["Use long unique passphrases", "Store passwords in a manager", "Turn on 2FA", "Change passwords after a breach"]
  },
  {
    slug: "public-computer-safety",
    title: "Public Computer Safety",
    href: "/awareness/public-computer-safety",
    icon: "MonitorCheck",
    summary: "Computer labs, libraries, and kiosks are convenient but risky when accounts, files, or browsers remain exposed.",
    example: "A student downloads a transcript on a library PC and forgets the PDF in the Downloads folder.",
    warningSigns: ["Saved downloads", "Autofill suggestions", "Unknown extensions", "Unattended unlocked sessions"],
    checklist: ["Use guest or private windows", "Delete downloaded files", "Log out and close browsers", "Avoid sensitive financial actions"]
  },
  {
    slug: "social-engineering",
    title: "Social Engineering",
    href: "/awareness/social-engineering",
    icon: "UsersRound",
    summary: "Attackers manipulate trust, fear, or curiosity to make people click, pay, share, or reveal private details.",
    example: "Someone pretends to be a class representative and asks for student ID photos through a chat group.",
    warningSigns: ["Pressure to act fast", "Authority claims", "Secret requests", "Unusual payment or identity demands"],
    checklist: ["Verify through a second channel", "Pause before responding", "Refuse secret credential requests", "Escalate suspicious messages"]
  }
];

export const aiThreats: DetailTopic[] = [
  {
    slug: "deepfake-identity",
    title: "Deepfake Identity",
    href: "/ai-threats/deepfake-identity",
    icon: "ScanFace",
    summary: "Synthetic video can imitate a person’s face, voice, and gestures to create false trust.",
    whatItIs: "A deepfake identity attack uses AI-generated video or images to impersonate someone real.",
    whyDangerous: "People tend to trust faces. A believable video can push victims into sharing private data or approving payments.",
    example: "A fake video of a club leader asks members to send registration fees to a new account.",
    redFlags: ["Odd blinking or mouth movement", "Refusal to verify live", "Unusual payment requests", "Low-quality compressed clips"],
    actions: ["Confirm through a trusted channel", "Ask for a live verification step", "Do not send money from video alone", "Report suspicious media"]
  },
  {
    slug: "voice-cloning-scam",
    title: "Voice Cloning Scam",
    href: "/ai-threats/voice-cloning-scam",
    icon: "AudioLines",
    summary: "Short voice samples can be cloned and used in urgent calls or voice notes.",
    whatItIs: "AI voice cloning recreates a speaker’s tone from recordings and uses it to impersonate them.",
    whyDangerous: "A familiar voice can bypass skepticism, especially during emotional or urgent requests.",
    example: "A voice note sounds like a friend asking for emergency cash after losing a wallet.",
    redFlags: ["Urgency and secrecy", "Requests for transfers or OTPs", "Caller avoids video", "Story cannot be verified"],
    actions: ["Call back using a saved number", "Use a family or team code word", "Never share OTPs", "Slow down the conversation"]
  },
  {
    slug: "ai-written-phishing",
    title: "AI-Written Phishing",
    href: "/ai-threats/ai-written-phishing",
    icon: "Bot",
    summary: "AI can write polished scams that sound professional, local, and personally relevant.",
    whatItIs: "Attackers use AI tools to generate convincing emails, DMs, and login prompts at scale.",
    whyDangerous: "Modern phishing may have perfect grammar and accurate context, making old warning signs less reliable.",
    example: "A message references a real course name and asks students to verify attendance through a fake login page.",
    redFlags: ["Unexpected login pages", "Tiny domain differences", "Pressure to verify", "Attachments from unknown senders"],
    actions: ["Inspect domains carefully", "Open services from bookmarks", "Ask the sender through another channel", "Forward suspicious emails to admins"]
  },
  {
    slug: "fake-chat-screenshots",
    title: "Fake Chat Screenshots",
    href: "/ai-threats/fake-chat-screenshots",
    icon: "MessageSquareWarning",
    summary: "Generated screenshots can fake approvals, rumors, confirmations, or private conversations.",
    whatItIs: "Attackers create realistic chat images to pressure people or spread false information.",
    whyDangerous: "Screenshots feel like proof but are easy to fabricate and difficult to verify quickly.",
    example: "A fake screenshot claims a lecturer changed the exam room and links to a malicious map page.",
    redFlags: ["No original message source", "Inconsistent usernames", "Cropped context", "Instruction to forward quickly"],
    actions: ["Check the real chat or announcement channel", "Do not forward unverified screenshots", "Ask an official account", "Save evidence before reporting"]
  },
  {
    slug: "ai-generated-scams",
    title: "AI-Generated Scams",
    href: "/ai-threats/ai-generated-scams",
    icon: "Sparkles",
    summary: "AI can combine fake text, images, websites, profiles, and voices into personalized scams.",
    whatItIs: "AI-generated scams use automated content to create believable offers, identities, and threats.",
    whyDangerous: "They can target victims with personal details and adapt quickly when questioned.",
    example: "A fake internship site uses generated staff photos and asks applicants to upload IDs before an interview.",
    redFlags: ["Too-good offers", "No verifiable organization footprint", "Requests for ID or fees", "Inconsistent contact details"],
    actions: ["Research the organization", "Avoid upfront fees", "Protect identity documents", "Ask campus career services for verification"]
  }
];

export const tips: DetailTopic[] = [
  {
    slug: "logout-from-public-computers",
    title: "Always Logout From Public Computers",
    href: "/tips/logout-from-public-computers",
    icon: "LogOut",
    summary: "Close every session before leaving a shared computer.",
    guide: ["Log out from email, LMS, cloud storage, and social apps", "Close all browser windows", "Clear downloads and browsing data", "Check that no account avatar remains visible"],
    mistakes: ["Only closing the tab", "Saving passwords on a lab browser", "Leaving downloaded documents behind"],
    checklist: ["All accounts signed out", "Downloads removed", "Browser closed", "No saved passwords"]
  },
  {
    slug: "strong-passwords",
    title: "Use Strong Unique Passwords",
    href: "/tips/strong-passwords",
    icon: "KeyRound",
    summary: "Give every important account a different long password.",
    guide: ["Create passphrases with at least 14 characters", "Use a password manager", "Never reuse school, banking, or email passwords", "Change exposed passwords quickly"],
    mistakes: ["Using birthdays", "Changing one letter across accounts", "Sharing passwords with friends"],
    checklist: ["Unique passwords", "Password manager enabled", "No reused email password", "Breach alerts reviewed"]
  },
  {
    slug: "enable-2fa",
    title: "Enable 2FA",
    href: "/tips/enable-2fa",
    icon: "ShieldCheck",
    summary: "Add a second verification step so a stolen password is not enough.",
    guide: ["Use an authenticator app where possible", "Store backup codes safely", "Protect your phone lock screen", "Review trusted devices monthly"],
    mistakes: ["Sharing one-time codes", "Relying only on SMS when app 2FA is available", "Ignoring backup codes"],
    checklist: ["Authenticator app set", "Backup codes saved", "Old devices removed", "OTP never shared"]
  },
  {
    slug: "check-links",
    title: "Check Links Before Clicking",
    href: "/tips/check-links",
    icon: "MousePointerClick",
    summary: "Read the destination before you trust the message.",
    guide: ["Hover or long-press to preview links", "Compare domains with official sites", "Avoid shortened links for logins", "Search for the page manually if unsure"],
    mistakes: ["Trusting logos alone", "Ignoring spelling changes", "Opening urgent links while distracted"],
    checklist: ["Domain verified", "No shortened login link", "HTTPS checked", "Sender confirmed"]
  },
  {
    slug: "never-share-otp",
    title: "Never Share OTP",
    href: "/tips/never-share-otp",
    icon: "LockKeyhole",
    summary: "One-time codes are keys, not customer service information.",
    guide: ["Treat OTPs like passwords", "Read what the OTP message says", "Reject callers asking for codes", "Report any code request immediately"],
    mistakes: ["Reading codes over calls", "Sending screenshots of OTP messages", "Believing admin impersonators"],
    checklist: ["OTP kept private", "Code purpose checked", "Caller verified", "Suspicious requests reported"]
  },
  {
    slug: "email-aliases",
    title: "Use Privacy-Friendly Email Aliases",
    href: "/tips/email-aliases",
    icon: "MailCheck",
    summary: "Protect your main inbox with separate aliases for signups and campaigns.",
    guide: ["Use aliases for newsletters and trials", "Keep banking and school email separate", "Disable aliases that receive spam", "Avoid exposing your main address publicly"],
    mistakes: ["Using one email everywhere", "Posting main email in public groups", "Mixing personal and temporary accounts"],
    checklist: ["Aliases created", "Main inbox protected", "Spam alias disabled", "Critical accounts separated"]
  },
  {
    slug: "avoid-saving-passwords",
    title: "Avoid Saving Passwords on Public Devices",
    href: "/tips/avoid-saving-passwords",
    icon: "MonitorX",
    summary: "Never let a shared browser remember credentials or sessions.",
    guide: ["Decline save-password prompts", "Use your own password manager on trusted devices", "Remove saved entries before leaving", "Sign out from browser profiles"],
    mistakes: ["Clicking remember me", "Syncing personal browser profile on lab PCs", "Leaving autofill data behind"],
    checklist: ["No saved credentials", "Remember me unchecked", "Profile signed out", "Autofill cleared"]
  },
  {
    slug: "app-permissions",
    title: "Review App Permissions",
    href: "/tips/app-permissions",
    icon: "SlidersHorizontal",
    summary: "Limit what apps can access on your phone, laptop, and cloud accounts.",
    guide: ["Review camera, microphone, contacts, and location", "Remove apps you do not use", "Revoke third-party account access", "Update apps from trusted stores"],
    mistakes: ["Granting all permissions", "Keeping unused apps", "Approving unknown browser extensions"],
    checklist: ["Permissions reviewed", "Unused apps removed", "Extensions checked", "Third-party access revoked"]
  }
];

export const resources: DetailTopic[] = [
  {
    slug: "anti-phishing-checklist",
    title: "Anti-Phishing Checklist",
    href: "/resources/anti-phishing-checklist",
    icon: "ClipboardCheck",
    summary: "A quick printable checklist for inspecting suspicious links and messages.",
    resourceFor: "Use it before opening unexpected campus, bank, scholarship, or cloud login links.",
    keyPoints: ["Verify the real domain", "Question urgency", "Avoid shortened login links", "Report suspicious messages"]
  },
  {
    slug: "computer-lab-safety-poster",
    title: "Computer Lab Safety Poster",
    href: "/resources/computer-lab-safety-poster",
    icon: "Presentation",
    summary: "A compact poster for shared computer rooms and public access spaces.",
    resourceFor: "Place it near lab doors, printers, help desks, and library computers.",
    keyPoints: ["Logout before leaving", "Delete downloads", "Never save passwords", "Lock screens during short breaks"]
  },
  {
    slug: "ai-scam-awareness-guide",
    title: "AI Scam Awareness Guide",
    href: "/resources/ai-scam-awareness-guide",
    icon: "FileWarning",
    summary: "A field guide to deepfakes, voice clones, AI phishing, and fake screenshots.",
    resourceFor: "Use it in student orientations, tech campaigns, and digital safety briefings.",
    keyPoints: ["Verify identity out of band", "Treat screenshots as claims", "Watch for personalized pressure", "Protect IDs and OTPs"]
  }
];

export const quizQuestions: QuizQuestion[] = [
  {
    question: "A message says your campus email will close tonight unless you log in through bit.ly/campus-secure. What should you do?",
    options: [
      { text: "Click quickly before the account closes", correct: false, feedback: "Urgency and a shortened login link are danger signs." },
      { text: "Open the campus portal from a saved bookmark", correct: true, feedback: "Good move. Use a trusted route instead of the provided link." },
      { text: "Forward it to friends so they know", correct: false, feedback: "Forwarding spreads the risk before verification." }
    ]
  },
  {
    question: "You finish using email on a library computer. What is the safest final step?",
    options: [
      { text: "Close the laptop screen", correct: false, feedback: "The session may remain active for the next user." },
      { text: "Sign out, clear downloads, then close the browser", correct: true, feedback: "That removes the open session and local traces." },
      { text: "Leave it open because the browser will time out", correct: false, feedback: "Timeouts are not immediate protection." }
    ]
  },
  {
    question: "A caller claiming to be support asks for your OTP to fix your account. What should you do?",
    options: [
      { text: "Share it only if they know your name", correct: false, feedback: "Names can be guessed or leaked. OTPs must stay private." },
      { text: "Refuse and contact support through the official channel", correct: true, feedback: "Correct. Real support should not need your OTP." },
      { text: "Send a screenshot of the OTP message", correct: false, feedback: "A screenshot gives them the same access." }
    ]
  },
  {
    question: "You receive a voice note that sounds like a friend asking for emergency money. What is safest?",
    options: [
      { text: "Call the friend using your saved contact", correct: true, feedback: "Verify through a known number before acting." },
      { text: "Transfer a small amount first", correct: false, feedback: "Even small transfers reward the scam and confirm you are responsive." },
      { text: "Ask the voice note for more details", correct: false, feedback: "A scammer can continue the story. Use a trusted channel." }
    ]
  },
  {
    question: "Why is password reuse dangerous?",
    options: [
      { text: "One leaked account can unlock many others", correct: true, feedback: "Exactly. Unique passwords contain the damage." },
      { text: "It only matters for banking accounts", correct: false, feedback: "Email, school, cloud, and social accounts can all be valuable targets." },
      { text: "It makes passwords harder to remember", correct: false, feedback: "The main risk is account takeover after a leak." }
    ]
  }
];

export const simulatorUrls = [
  {
    url: "https://bit.ly/free-scholarship-login",
    label: "Fake Scholarship Bait",
    findings: ["shortened link", "fake scholarship bait", "login request", "urgent wording"],
    explanation: "Scholarship scams often hide the real destination and request student credentials before showing any legitimate information."
  },
  {
    url: "https://campus-login.verify-now.example.com",
    label: "Unknown Domain",
    findings: ["unknown domain", "urgent wording", "login request"],
    explanation: "The real domain is example.com, not an official campus domain. Subdomains can be used to look trustworthy."
  },
  {
    url: "https://secure-payments-studentaid.com/claim",
    label: "Urgent Claim Page",
    findings: ["unknown domain", "urgent wording", "fake scholarship bait"],
    explanation: "A payment or claim page should be verified through the official institution, not through a message link."
  },
  {
    url: "https://tinyurl.com/update-mailbox-access",
    label: "Shortened Login Request",
    findings: ["shortened link", "login request"],
    explanation: "Shortened links conceal the actual destination. Never use them for password or mailbox actions."
  }
];

export const previewLinks = [
  { title: "Cyber Check Quiz", href: "/quiz", icon: "CircleHelp", summary: "Answer five fast scenarios and get a safety score." },
  { title: "Phishing Simulator", href: "/simulator", icon: "MousePointerClick", summary: "Inspect fake URLs and learn the suspicious parts." },
  { title: "AI Threats", href: "/ai-threats", icon: "Bot", summary: "Understand deepfakes, voice clones, and AI-written scams." },
  { title: "Safe Habits", href: "/tips", icon: "ShieldCheck", summary: "Build daily routines that protect accounts and privacy." },
  { title: "Resources", href: "/resources", icon: "Download", summary: "Use awareness guides, checklists, and campaign materials." }
];

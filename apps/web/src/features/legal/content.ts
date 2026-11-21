// The privacy policy and the terms, as data (English, plain words, short). Both are DRAFTS until
// the owner has read them: `LEGAL_VERSION` changes when the text changes, and sign-up stores the
// version a learner accepted (phase 22.2). Facts here must match the code; the comment after each
// claim says where it is enforced, so a change in the code can be traced to a change here.

export const LEGAL_VERSION = '2026-11-21-draft';
export const LEGAL_IS_DRAFT = true;

export interface LegalSection {
  heading: string;
  paragraphs: string[];
  list?: string[];
}

export interface LegalDocument {
  title: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
}

export const PRIVACY: LegalDocument = {
  title: 'Privacy policy',
  updated: '21 November 2026',
  intro:
    'Arabic Practice is a small app run by an Arabic teacher for students. This page says what it stores about you, where, for how long, and how to get it or delete it.',
  sections: [
    {
      heading: 'What is stored',
      paragraphs: ['Only what the app needs to work:'],
      list: [
        // users table
        'Your account: email, display name, password (stored only as an argon2id hash), level, and which teacher you belong to.',
        // conversations, messages, corrections
        'Your practice chats: what you write, the AI partner’s replies, and the corrections.',
        // lesson_progress, vocab_cards
        'Your progress: lessons and steps done, practice scores, XP, streak, and your review cards.',
        // sessions (SHA-256 of the token)
        'A sign-in cookie. The database keeps only a hash of it. It ends after 30 days without use, or when you sign out.',
        // ai_calls
        'A record of each AI call (model, tokens, cost, time) to keep spending under a cap.',
      ],
    },
    {
      heading: 'What is not stored',
      paragraphs: [
        // createdIpHash on guests only; no analytics in the app
        'No advertising, no tracking, no analytics. Your IP address is not stored. For guest sessions only, a keyed hash of it is kept to limit abuse.',
        'Audio never leaves your device: the app plays sound, it does not record you.',
      ],
    },
    {
      heading: 'Where it is stored',
      paragraphs: [
        // vercel.json regions fra1; Neon project in Frankfurt
        'In the European Union: the app runs on Vercel in Frankfurt and the database is on Neon in Frankfurt (Germany).',
        'Your browser also keeps the lessons you opened and the app itself, so they work offline. Signing out clears the cached lessons.',
      ],
    },
    {
      heading: 'The AI partner',
      paragraphs: [
        // AI_TIER, INVITES_ENABLED refusal in config/env.ts
        'Your chat messages are sent to Google’s Gemini API to correct them and write a reply. Accounts for real students are opened only on Google’s paid tier, where Google does not use your messages to train its models. The free tier (which may train on messages) is used only for the public demo with made-up chats.',
        'Only the text of the chat and the lesson are sent, never your email or name.',
      ],
    },
    {
      heading: 'How long it is kept',
      paragraphs: [
        // GUEST_TTL_MS in auth/service.ts
        'Guest sessions and everything in them are deleted 7 days after their last use.',
        'Your account stays until you delete it. When you delete it, your chats, corrections, progress and cards are deleted at once. The cost records of AI calls are kept without your name, so totals still add up.',
      ],
    },
    {
      heading: 'Your rights',
      paragraphs: [
        // GET /me/export, DELETE /me (phase 21.4)
        'On the Settings page you can download all your data as a file, and delete your account. You can also ask your teacher to correct anything.',
        'You may complain to your data protection authority if you think your data is handled wrongly.',
      ],
    },
    {
      heading: 'Contact',
      paragraphs: ['Write to your teacher through the chat you use for your lessons.'],
    },
  ],
};

export const TERMS: LegalDocument = {
  title: 'Terms of use',
  updated: '21 November 2026',
  intro: 'Short rules for using Arabic Practice.',
  sections: [
    {
      heading: 'What the app is',
      paragraphs: [
        'A practice tool for learning Modern Standard Arabic, next to lessons with a teacher. It is not a certified course or exam.',
      ],
    },
    {
      heading: 'The AI partner can be wrong',
      paragraphs: [
        'Corrections and replies come from an AI model. They are usually right, but can miss a mistake or flag a correct sentence. When in doubt, ask your teacher.',
      ],
    },
    {
      heading: 'Fair use',
      paragraphs: [
        // daily caps in config/env.ts
        'There are daily limits on AI use so the app stays free to run. Please don’t try to get around them, share your account, or write anything illegal or abusive to the AI partner.',
      ],
    },
    {
      heading: 'Your account',
      paragraphs: [
        'Accounts are by invitation from your teacher. Keep your password to yourself. Your teacher can give you a reset link if you lose it.',
        'Your teacher can read your practice chats and corrections, to help you learn.',
      ],
    },
    {
      heading: 'Availability',
      paragraphs: [
        'The app is offered as is, without a guarantee that it is always available or free of errors. It may change, and it may close, in which case you will be told in advance and can download your data.',
      ],
    },
  ],
};

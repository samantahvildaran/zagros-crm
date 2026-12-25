export interface AnswerPart {
  text: string;
  bold?: boolean;
}

export interface FaqEntry {
  keywords: string;
  question: string;
  answer: AnswerPart[];
  defaultOpen?: boolean;
}

export interface FaqCategory {
  id: string;
  icon: string;
  title: string;
  entries: FaqEntry[];
}

export const FAQ_CATEGORIES: FaqCategory[] = [
  {
    id: "cat-account",
    icon: "icon-user",
    title: "Account & Access",
    entries: [
      {
        keywords: "invite user team member access",
        question: "How do I invite a new team member?",
        answer: [
          {
            text: "Go to ",
          },
          {
            text: "Users & Access → Users",
            bold: true,
          },
          {
            text: " and click ",
          },
          {
            text: "“Invite User.”",
            bold: true,
          },
          {
            text: " Enter their email and assign a role — they'll receive an email invite that expires in 7 days. You can resend or revoke pending invites from the same screen.",
          },
        ],
      },
      {
        keywords: "reset password forgot login",
        question: "How do I reset a forgotten password?",
        answer: [
          {
            text: "Click ",
          },
          {
            text: "“Forgot password?”",
            bold: true,
          },
          {
            text: " on the login screen and enter your account email. A reset link valid for 30 minutes will be sent. If you don't see it, check your spam folder or ask an admin to trigger a reset from ",
          },
          {
            text: "Users & Access",
            bold: true,
          },
          {
            text: ".",
          },
        ],
      },
      {
        keywords: "delete account close",
        question: "Can I delete my account entirely?",
        answer: [
          {
            text: "Account owners can request deletion from ",
          },
          {
            text: "Settings → Account → Danger Zone",
            bold: true,
          },
          {
            text: ". This permanently removes your workspace, data, and billing history after a 14-day grace period, so make sure to export anything you need first.",
          },
        ],
      },
      {
        keywords: "profile update email",
        question: "How do I update my profile or email address?",
        answer: [
          {
            text: "Open your avatar menu → ",
          },
          {
            text: "Profile Settings",
            bold: true,
          },
          {
            text: ". Email changes require a confirmation link sent to the new address before the change takes effect.",
          },
        ],
      },
    ],
  },
  {
    id: "cat-billing",
    icon: "icon-credit-card",
    title: "Billing & Invoices",
    entries: [
      {
        keywords: "export invoice accounting quickbooks xero",
        question: "Can I export my invoices to accounting software?",
        answer: [
          {
            text: "Yes. Connect ",
          },
          {
            text: "QuickBooks",
            bold: true,
          },
          {
            text: " or ",
          },
          {
            text: "Xero",
            bold: true,
          },
          {
            text: " from ",
          },
          {
            text: "Banking → Linked Services",
            bold: true,
          },
          {
            text: ", and invoices sync automatically on a nightly schedule. You can also export any date range as CSV or PDF from ",
          },
          {
            text: "Invoices → Export",
            bold: true,
          },
          {
            text: ".",
          },
        ],
        defaultOpen: true,
      },
      {
        keywords: "payment method card update",
        question: "How do I update my payment method?",
        answer: [
          {
            text: "Go to ",
          },
          {
            text: "Settings → Billing → Payment Methods",
            bold: true,
          },
          {
            text: " to add a new card or bank account and set it as default. The change applies to your next billing cycle immediately.",
          },
        ],
      },
      {
        keywords: "refund cancel subscription plan",
        question: "What's your refund policy if I cancel?",
        answer: [
          {
            text: "Annual plans are refunded on a pro-rated basis within 30 days of purchase. Monthly plans are non-refundable but you keep access until the end of the current billing period after cancelling.",
          },
        ],
      },
      {
        keywords: "upgrade downgrade plan seats",
        question: "How do I upgrade or add more seats?",
        answer: [
          {
            text: "From ",
          },
          {
            text: "Settings → Billing → Plan",
            bold: true,
          },
          {
            text: ", choose a higher tier or increase seat count. Charges are pro-rated for the remainder of your current cycle.",
          },
        ],
      },
    ],
  },
  {
    id: "cat-security",
    icon: "icon-shield-check",
    title: "Security",
    entries: [
      {
        keywords: "two factor 2fa mfa authentication",
        question: "Does the platform support two-factor authentication?",
        answer: [
          {
            text: "Yes, enable 2FA under ",
          },
          {
            text: "Settings → Security",
            bold: true,
          },
          {
            text: " using an authenticator app (TOTP) or SMS. We strongly recommend enabling it for all admin and finance roles.",
          },
        ],
      },
      {
        keywords: "api key access token",
        question: "How do I generate an API access key?",
        answer: [
          {
            text: "Navigate to ",
          },
          {
            text: "Settings → Developer → API Keys",
            bold: true,
          },
          {
            text: " and click ",
          },
          {
            text: "“Generate Key.”",
            bold: true,
          },
          {
            text: " Keys inherit the permissions of the creating user and can be scoped to read-only if needed.",
          },
        ],
      },
      {
        keywords: "data encrypted safe storage",
        question: "Is my data encrypted?",
        answer: [
          {
            text: "All data is encrypted in transit (TLS 1.2+) and at rest (AES-256). Backups are encrypted and retained for 30 days on isolated storage.",
          },
        ],
      },
    ],
  },
  {
    id: "cat-team",
    icon: "icon-users",
    title: "Team Access",
    entries: [
      {
        keywords: "roles permissions custom",
        question: "Can I create custom roles and permissions?",
        answer: [
          {
            text: "Yes, under ",
          },
          {
            text: "Users & Access → Roles",
            bold: true,
          },
          {
            text: " you can clone a built-in role and adjust module-level permissions (view, edit, delete, export) individually.",
          },
        ],
      },
      {
        keywords: "remove deactivate user offboard",
        question: "How do I remove or deactivate a user?",
        answer: [
          {
            text: "Open the user's profile in ",
          },
          {
            text: "Users & Access → Users",
            bold: true,
          },
          {
            text: " and choose ",
          },
          {
            text: "Deactivate",
            bold: true,
          },
          {
            text: " to revoke access instantly while preserving their audit history, or ",
          },
          {
            text: "Remove",
            bold: true,
          },
          {
            text: " to delete them entirely.",
          },
        ],
      },
      {
        keywords: "sso single sign on saml",
        question: "Do you support single sign-on (SSO)?",
        answer: [
          {
            text: "SSO via SAML 2.0 and OIDC is available on Business and Enterprise plans. Configure it under ",
          },
          {
            text: "Settings → Security → SSO",
            bold: true,
          },
          {
            text: " with your identity provider's metadata.",
          },
        ],
      },
      {
        keywords: "audit log activity history",
        question: "Where can I see who changed what?",
        answer: [
          {
            text: "The ",
          },
          {
            text: "Audit Log",
            bold: true,
          },
          {
            text: " under Users & Access records every create, update, and delete action with timestamp, actor, and IP address, filterable by module and user.",
          },
        ],
      },
    ],
  },
];

/** What a search looks in: the entry's keywords, its question and its answer text. */
export const faqHaystack = (entry: FaqEntry) =>
  `${entry.keywords} ${entry.question} ${entry.answer.map((part) => part.text).join("")}`.toLowerCase();

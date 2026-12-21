export type PolicySection = {
  heading: string;
  paragraphs: string[];
};

export const privacyPolicy = {
  title: "Privacy policy",
  updatedOn: "2026-12-21",
  summary:
    "This policy explains what information BeezOps LLC collects through beezops.ai, how we use it, and the choices you have.",
  sections: [
    {
      heading: "What we collect",
      paragraphs: [
        "When you send a request through our Start a project form, we collect what you enter: your name, work email, company, the roles and engagement you're interested in, team size, timing, and your description of the work.",
        "When you email us, we receive your email address and whatever you include in the message.",
        "Like most websites, our hosting provider records basic technical information when pages are requested, such as IP address, browser type and the page visited, to deliver the site and keep it secure. We do not use advertising or analytics cookies.",
      ],
    },
    {
      heading: "How we use it",
      paragraphs: [
        "We use the details you send only to reply to your request, discuss a possible engagement, and keep a record of that conversation. We do not sell your information, and we do not add you to marketing lists without your consent.",
      ],
    },
    {
      heading: "Who processes it for us",
      paragraphs: [
        "We use a small number of service providers to run the site and handle email: Vercel hosts the website, Resend delivers form submissions to our inbox, and Microsoft 365 hosts our email. Web fonts are loaded from Google Fonts, which receives your IP address when the fonts load. These providers process information on our behalf and under their own security and privacy terms.",
      ],
    },
    {
      heading: "How long we keep it",
      paragraphs: [
        "We keep enquiries for as long as needed to respond and for our business records. If no engagement follows, we delete them on request.",
      ],
    },
    {
      heading: "Your choices",
      paragraphs: [
        "You can ask us what information we hold about you, ask us to correct it, or ask us to delete it. Email us and we will respond within 30 days.",
      ],
    },
    {
      heading: "Changes to this policy",
      paragraphs: [
        "If we change how we handle information, we will update this page and the date at the top.",
      ],
    },
  ] satisfies PolicySection[],
};

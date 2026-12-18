import { LegalPage } from "@/components/LegalPage";
import { hasRealEmail, site } from "@/content/site";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("Privacy Policy", "How personal information is collected, used and protected on this website.", "/privacy");

export default function Privacy() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Privacy Policy"
      updated="December 2026"
      sections={[
        { h: "Who I am", p: [`This website is run by ${site.name}, an individual. In this policy "I" and "me" mean ${site.name}.`] },
        { h: "What I collect", p: [
          "Enquiry form: your name, email, organisation, country, the service you are interested in, your project details and timeline. You choose what to write.",
          "Course login: your email address, used to send you a one-time login link, and a record of the access codes you use and when they expire.",
          "Technical data: your browser keeps a small session cookie while you are logged in. The site does not use advertising or tracking cookies.",
          "WhatsApp: if you choose to message me on WhatsApp, WhatsApp's own privacy terms apply to that conversation.",
        ] },
        { h: "Why I use it", p: ["To reply to your enquiry, to give you access to courses you have been granted, and to keep the service secure. I do not sell your information and I do not use it for advertising."] },
        { h: "Who else handles it", p: ["Enquiries are delivered by an email service, and logins and access codes are stored with a hosted database and login provider. These providers process data on my behalf to run the service, and may store it outside your country."] },
        { h: "How long I keep it", p: ["Enquiry emails are kept for as long as needed to deal with your request and for normal record keeping. Course access records are kept while your account exists. You can ask me to delete your information at any time."] },
        { h: "Your choices", p: [`You can ask to see, correct or delete the information I hold about you${hasRealEmail ? ` by emailing ${site.email}` : " by using the contact form or WhatsApp"}.`] },
        { h: "Changes", p: ["If this policy changes, the date at the top will change."] },
      ]}
    />
  );
}

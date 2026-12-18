import { LegalPage } from "@/components/LegalPage";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("Terms of Use", "Terms for using this website, its free lessons and locked course levels.", "/terms");

export default function Terms() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Terms of Use"
      updated="December 2026"
      sections={[
        { h: "Using this site", p: ["The information here is general and is offered in good faith. It is not professional, medical, legal or financial advice. Project services are agreed separately, in writing, before any work starts."] },
        { h: "Free lessons", p: ["Basic lessons are free to read. You may share links to them. Please do not copy the lessons and republish them as your own."] },
        { h: "Locked course levels and access codes", p: [
          "Intermediate and advanced levels are unlocked with an access code. A code unlocks the course and level it was issued for, works once, and gives 30 days of access from the moment it is entered.",
          "Codes are personal and may not be shared or resold. Access may be withdrawn if a code is misused.",
          "Payment, refunds and what happens if a course is delayed are agreed with me before you pay. [Owner: write your refund and delivery terms here.]",
        ] },
        { h: "Academic guidance", p: ["Project guidance and mentoring help you understand and own your work. I do not write theses or submit work on anyone's behalf, and you remain responsible for the academic integrity of your own work."] },
        { h: "No guarantees", p: ["Learning outcomes, research results and grades depend on you and many other factors. I do not promise specific results."] },
        { h: "Liability", p: ["To the extent the law allows, I am not liable for losses arising from using this website or its lessons."] },
        { h: "Changes", p: ["I may update these terms and the courses over time. The date at the top shows the latest version."] },
      ]}
    />
  );
}

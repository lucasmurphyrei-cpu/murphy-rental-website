import type { Metadata } from "next";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Murphy Rental Property Management handles information submitted through this site and the private tools Lucas Murphy uses to run it.",
};

const sections = [
  {
    heading: "Information you send through this site",
    body: "When you fill out a form on this site (an inquiry, showing sign-in, maintenance request, waitlist or move-out notice), the details you enter are delivered to Lucas Murphy by email through Formspree. They are used only to respond to you and manage your rental. They are never sold, rented or shared for marketing.",
  },
  {
    heading: "Private Google account tools",
    body: "Lucas Murphy uses a few private tools, signed in with Google, to manage his own email and calendars, such as sorting his inbox and adding events to his calendar. These tools are used only by Lucas, for his own accounts. Information they access stays in his Google accounts and on his own computer. It is not sold, shared with anyone else, or used for advertising.",
  },
  {
    heading: "Questions or removal requests",
    body: `To ask what information is held about you, or to have it deleted, email ${SITE.email}.`,
  },
];

export default function PrivacyPage() {
  return (
    <section className="py-16 lg:py-20 bg-white">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl sm:text-4xl mb-2">Privacy Policy</h1>
        <p className="text-body mb-10">Last updated December 19, 2026</p>
        <div className="space-y-8">
          {sections.map((s) => (
            <div key={s.heading}>
              <h2 className="text-xl text-heading mb-2">{s.heading}</h2>
              <p className="text-sm text-body leading-relaxed">{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

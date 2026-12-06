import type { Metadata } from "next";
import { CalendarClock, KeyRound, Mail, CheckCircle2, XCircle } from "lucide-react";
import { MoveOutForm } from "@/components/forms/MoveOutForm";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Moving Out",
  description:
    "How to move out of your Murphy rental and get your full security deposit back: notice, the last day, and where your deposit gets mailed.",
};

// Normal wear and tear cannot be charged against a deposit. Listing both
// columns is the point of the page: a tenant who knows the difference before
// they leave has less to be deducted, and nothing to argue about afterwards.
const neverCharged = [
  "Faded or sun-bleached paint",
  "Worn carpet in walking paths",
  "Small nail holes from hanging pictures",
  "Normal wear on appliances and fixtures",
  "Loose hinges, minor scuffs on walls",
  "Grout and caulk that has aged",
];

const charged = [
  "Holes in walls or doors beyond small nail holes",
  "Stains, burns or tears in carpet or flooring",
  "Keys, garage openers or permits not returned",
  "Anything left behind that has to be hauled away",
  "Paint colours applied without written approval",
  "Damage from pets, smoke or unreported leaks",
];

const checklist = [
  "Remove everything, including anything in the basement, garage and storage areas.",
  "Clean the unit: floors, counters, cupboards inside and out, bathroom, and the oven and fridge.",
  "Take the rubbish and recycling out on your way — don't leave full carts behind.",
  "Replace any burnt-out bulbs and smoke-detector batteries.",
  "Patch and sand small nail holes. Don't repaint unless we've agreed on it in writing.",
  "Return every key, garage opener and parking permit you were issued.",
];

export default function MoveOutPage() {
  return (
    <div>
      <h1 className="text-3xl sm:text-4xl mb-2">Moving Out</h1>
      <p className="text-body mb-8">
        Your deposit back in full, and no surprises. Here&rsquo;s exactly how.
      </p>

      {/* Dates first: these are the only three things with a deadline attached. */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <div className="rounded-2xl border border-border/50 p-5">
          <CalendarClock className="h-5 w-5 text-navy mb-3" />
          <p className="text-sm font-semibold text-heading mb-1">Giving notice</p>
          <p className="text-sm text-body">
            <span className="font-medium">Month-to-month:</span> 28 days in writing.{" "}
            <span className="font-medium">Fixed-term lease:</span>{" "}
            it ends on the date in your lease and no notice is needed &mdash; but tell me early and I can help
            you plan.
          </p>
        </div>
        <div className="rounded-2xl border border-border/50 p-5">
          <KeyRound className="h-5 w-5 text-navy mb-3" />
          <p className="text-sm font-semibold text-heading mb-1">Your last day</p>
          <p className="text-sm text-body">
            Hand over every key, garage opener and parking permit &mdash; and your
            forwarding address. Your lease asks for all of it on the way out.
          </p>
        </div>
        <div className="rounded-2xl border border-border/50 p-5">
          <Mail className="h-5 w-5 text-navy mb-3" />
          <p className="text-sm font-semibold text-heading mb-1">Within 21 days</p>
          <p className="text-sm text-body">
            Your deposit is mailed to your forwarding address, with an itemised list of
            anything withheld. That&rsquo;s Wis. Stat. &sect; 704.28(4).
          </p>
        </div>
      </div>

      {/* The section that actually saves people money. */}
      <div className="rounded-2xl border border-border/50 p-6 mb-6">
        <h2 className="text-lg font-semibold mb-1">
          What comes out of your deposit &mdash; and what doesn&rsquo;t
        </h2>
        <p className="text-sm text-body mb-5">
          Normal wear and tear is never charged. Living in a place for a year leaves
          marks, and that is not damage.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <p className="flex items-center gap-2 text-sm font-semibold text-heading mb-3">
              <CheckCircle2 className="h-4 w-4 text-navy" /> Never charged
            </p>
            <ul className="space-y-2">
              {neverCharged.map((item) => (
                <li key={item} className="text-sm text-body">{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <p className="flex items-center gap-2 text-sm font-semibold text-heading mb-3">
              <XCircle className="h-4 w-4 text-navy" /> Can be charged
            </p>
            <ul className="space-y-2">
              {charged.map((item) => (
                <li key={item} className="text-sm text-body">{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-border/50 p-6 mb-6">
        <h2 className="text-lg font-semibold mb-1">Before you hand over the keys</h2>
        <p className="text-sm text-body mb-5">
          Do these and there is nothing left to deduct.
        </p>
        <ul className="space-y-3">
          {checklist.map((item) => (
            <li key={item} className="flex gap-3 text-sm text-body">
              <span className="mt-[0.45rem] h-1.5 w-1.5 flex-none rounded-full bg-amber" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Stated before the form, not after it. */}
      <div className="rounded-2xl border border-amber/40 bg-amber/5 p-5 mb-8">
        <p className="text-sm text-body">
          <span className="font-semibold text-heading">
            Want to walk through the unit with me before you go?
          </span>{" "}
          Just ask. You&rsquo;re welcome to be there while I look it over, and it is the
          easiest way to settle anything questionable face to face rather than by post.
        </p>
      </div>

      <div className="rounded-2xl border border-border/50 p-6">
        <h2 className="text-lg font-semibold mb-1">Where should I send your deposit?</h2>
        <p className="text-sm text-body mb-6">
          The 21 days starts the day you move out, whether or not I have somewhere to
          post it. Send this before you go and it can&rsquo;t be the thing that holds you
          up.
        </p>
        <MoveOutForm />
      </div>

      <p className="text-sm text-body mt-6">
        Questions about any of this? Call or text me at{" "}
        <a
          href={`tel:${SITE.phone.replace(/[^\d+]/g, "")}`}
          className="text-navy font-medium hover:text-amber transition-colors duration-200"
        >
          {SITE.phone}
        </a>
        .
      </p>
    </div>
  );
}

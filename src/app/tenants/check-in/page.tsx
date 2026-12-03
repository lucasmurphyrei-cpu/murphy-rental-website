import type { Metadata } from "next";
import Link from "next/link";
import { ClipboardCheck, Camera, ShieldCheck, Clock, AlertCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Check-In Sheet",
  description:
    "Record the condition of your unit when you move in. What you report here can't be charged against your security deposit later.",
};

// The published check-in form. Hardcoded rather than env-only on purpose: a
// published Google Form URL is public by design — it is the link we hand to
// tenants — so there is nothing to protect, and keeping it here means the page
// works the moment it deploys instead of depending on a dashboard variable
// being set first. NEXT_PUBLIC_CHECKIN_FORM_URL still overrides it, which is
// what a second property or a replacement form would use.
// Regenerate with engines/sheets/apps_script/check_in_sheet.gs; it logs the URL.
const PUBLISHED_FORM =
  "https://docs.google.com/forms/d/e/1FAIpQLSeIfPEcAduYD8uCg8PCRE46JwMnFYv2cWrW3-HpXYgoXN63TA/viewform";
const FORM_URL = process.env.NEXT_PUBLIC_CHECKIN_FORM_URL || PUBLISHED_FORM;

export default function CheckInPage() {
  return (
    <div>
      <h1 className="text-3xl sm:text-4xl mb-2">Check-In Sheet</h1>
      <p className="text-body mb-8">
        Your record of what the unit looked like the day you moved in.
      </p>

      {/* Why it matters — lead with the tenant's interest, not the landlord's process */}
      <div className="rounded-2xl border border-border/50 p-6 mb-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy/5 text-navy">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <h2 className="text-lg font-semibold">Why this protects you</h2>
        </div>
        <p className="text-body mb-3">
          Anything you write down here was already like that when you arrived — which
          means it can&rsquo;t be taken out of your security deposit when you move out.
          Scuffed paint, a chipped tile, a door that sticks, a stain on the carpet: if
          it&rsquo;s already there, say so.
        </p>
        <p className="text-body">
          It costs you ten minutes now and it is the single best thing you can do to
          make sure you get your deposit back in full.
        </p>
      </div>

      {/* The three things worth knowing before they start */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <div className="rounded-2xl border border-border/50 p-5">
          <Clock className="h-5 w-5 text-navy mb-3" />
          <p className="text-sm font-semibold text-heading mb-1">You have 7 days</p>
          <p className="text-sm text-body">
            Counting from the day your tenancy starts. The exact date is in your welcome
            email.
          </p>
        </div>
        <div className="rounded-2xl border border-border/50 p-5">
          <Camera className="h-5 w-5 text-navy mb-3" />
          <p className="text-sm font-semibold text-heading mb-1">Photos help</p>
          <p className="text-sm text-body">
            Up to ten per room. Tap <span className="font-medium">Add file</span>, then{" "}
            <span className="font-medium">Browse</span> &mdash; your phone will offer to
            take one right there, so you can shoot as you walk.
          </p>
        </div>
        <div className="rounded-2xl border border-border/50 p-5">
          <ClipboardCheck className="h-5 w-5 text-navy mb-3" />
          <p className="text-sm font-semibold text-heading mb-1">You get a copy</p>
          <p className="text-sm text-body">
            Emailed to you the moment you submit. Keep it somewhere you&rsquo;ll find it
            later.
          </p>
        </div>
      </div>

      {/* Stated BEFORE the button, not after nine sections of work */}
      <div className="rounded-2xl border border-amber/40 bg-amber/5 p-5 mb-8">
        <div className="flex gap-3">
          <AlertCircle className="h-5 w-5 flex-none text-navy mt-0.5" />
          <p className="text-sm text-body">
            <span className="font-semibold text-heading">
              You&rsquo;ll need to be signed in to a Google account to attach photos.
            </span>{" "}
            Any Gmail address works. If you&rsquo;d rather not sign in, fill in the form
            without photos and text the pictures to me instead — the written notes are
            what count.
          </p>
        </div>
      </div>

      {FORM_URL ? (
        <Link
          href={FORM_URL}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-navy px-6 py-3.5 text-base font-semibold text-white shadow-lg shadow-navy/20 transition-transform duration-200 ease-out hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber active:translate-y-0"
        >
          <ClipboardCheck className="h-5 w-5" />
          Start your check-in sheet
        </Link>
      ) : (
        <p className="text-body">
          The check-in form isn&rsquo;t live yet. Contact Lucas and he&rsquo;ll send it
          to you directly.
        </p>
      )}

      <p className="text-sm text-body mt-6">
        Wisconsin law (Wis. Stat. &sect; 704.08 and ATCP 134.06) gives you the right to
        record the condition of your unit at move-in, and to ask for a list of any damage
        charged against the previous tenant&rsquo;s deposit. Just ask and I&rsquo;ll send
        it.
      </p>
    </div>
  );
}

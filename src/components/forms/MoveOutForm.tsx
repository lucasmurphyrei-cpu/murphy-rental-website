"use client";

import { FormspreeForm } from "./FormspreeForm";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { FORMSPREE } from "@/lib/constants";

const selectClass =
  "flex h-10 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

/**
 * Collects the forwarding address a departing tenant owes under the lease.
 *
 * This is the only part of moving out that Lucas cannot do without. The deposit
 * must be mailed within 21 days of the tenant vacating (Wis. Stat. 704.28(4)),
 * and that clock runs whether or not an address is on file -- so the form asks
 * for it plainly rather than burying it under a condition report.
 *
 * Deliberately NOT a condition self-report. A departing tenant's own account of
 * what they damaged is not evidence and would not support a deduction; the
 * inspection is a separate, landlord-side record.
 */
export function MoveOutForm() {
  return (
    <FormspreeForm
      formId={FORMSPREE.moveOut}
      submitLabel="Send My Forwarding Address"
      successMessage="Got it — thank you. Your deposit will be mailed to that address within 21 days of your last day."
      className="space-y-4"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="moveout-name">Full Name *</Label>
          <Input id="moveout-name" name="name" required placeholder="Your name" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="moveout-unit">Unit *</Label>
          <select id="moveout-unit" name="unit" required defaultValue="" className={selectClass}>
            <option value="" disabled>Select unit</option>
            <option value="Lower Unit">Lower Unit</option>
            <option value="Upper Unit">Upper Unit</option>
          </select>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="moveout-date">Your last day in the unit *</Label>
        <Input id="moveout-date" name="move_out_date" type="date" required />
      </div>

      <div className="space-y-2">
        <Label htmlFor="moveout-address">Forwarding address *</Label>
        <Input id="moveout-address" name="forwarding_address" required placeholder="Street address" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="space-y-2 sm:col-span-1">
          <Label htmlFor="moveout-city">City *</Label>
          <Input id="moveout-city" name="forwarding_city" required placeholder="City" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="moveout-state">State *</Label>
          <Input id="moveout-state" name="forwarding_state" required placeholder="WI" maxLength={2} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="moveout-zip">ZIP *</Label>
          <Input id="moveout-zip" name="forwarding_zip" required placeholder="53222" inputMode="numeric" />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="moveout-phone">Phone *</Label>
          <Input id="moveout-phone" name="phone" type="tel" required placeholder="(414) 555-0000" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="moveout-email">Email *</Label>
          <Input id="moveout-email" name="email" type="email" required placeholder="you@email.com" />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="moveout-keys">How are you returning the keys? *</Label>
        <select id="moveout-keys" name="key_return" required defaultValue="" className={selectClass}>
          <option value="" disabled>Select</option>
          <option value="Hand to Lucas at the walkthrough">Hand to Lucas at the walkthrough</option>
          <option value="Leave on the kitchen counter">Leave on the kitchen counter</option>
          <option value="Mail them">Mail them</option>
          <option value="Not sure yet">Not sure yet</option>
        </select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="moveout-notes">Anything I should know? (optional)</Label>
        <Textarea
          id="moveout-notes"
          name="notes"
          rows={3}
          placeholder="Something that needs repair, a question about the deposit, or a good time for the walkthrough."
        />
      </div>
    </FormspreeForm>
  );
}

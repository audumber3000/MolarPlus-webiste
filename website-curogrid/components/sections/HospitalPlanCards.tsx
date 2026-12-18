import { HOSPITAL_PLANS, rupees } from "@/content/pricing";

/**
 * The two hospital plans, priced by the year. Shown on /hospitals and
 * /pricing. They are planned, not sold: each card says so, because
 * admitting a patient, the bed board and the discharge summary are not
 * built (content/pages.ts HOSPITAL_STATUS).
 */
export function HospitalPlanCards({ as: Heading = "h3" }: { as?: "h2" | "h3" }) {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {HOSPITAL_PLANS.map((plan) => (
        <div key={plan.name} className="rounded-md border border-gray-200 bg-gray-0 p-6 sm:p-8">
          <div className="flex items-center justify-between gap-4">
            <Heading className="text-h3">{plan.name}</Heading>
            <span className="rounded-xs bg-gray-100 px-2 py-1 text-micro font-bold tracking-wider text-gray-600 uppercase">Not on sale yet</span>
          </div>
          <p className="mt-2 text-body text-gray-600">{plan.tagline}</p>
          <p className="mt-6" data-numeric>
            <span className="text-[2.5rem] leading-none font-extrabold tracking-tight text-gray-900">{rupees(plan.annual)}</span>
            <span className="text-body text-gray-600"> a year, planned</span>
          </p>
          <ul className="mt-6 space-y-2.5 border-t border-gray-200 pt-6 text-body text-gray-800">
            {plan.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

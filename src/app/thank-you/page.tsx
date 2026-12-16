import Link from "next/link";
import { Conversion } from "@/components/ThankYou";
import { pageMeta } from "@/lib/metadata";
import { site } from "@/lib/site";

export const metadata = pageMeta({ path: "/thank-you/", title: "Thank You | House Pals", description: "Your request has reached House Pals.", index: false });

export default function ThankYouPage() {
  return (
    <section className="bg-blush">
      <div className="wrap band grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
        <div>
          <h1>Thanks. We’ve Got Your Request.</h1>
          <p className="lead mt-5 max-w-xl">We’ll call or email you to go over the details and give you a price. Nothing is booked until we’ve agreed on a date together.</p>
          <p className="mt-8">In a hurry? Call <a href={site.phoneHref} className="link whitespace-nowrap">{site.phone}</a>, {site.hours}.</p>
        </div>
        <div className="border-t-[5px] border-ink bg-white p-7">
          <h2 className="!text-[1.5rem]">While You Wait</h2>
          <ul className="mt-4 space-y-3">
            <li><Link className="link" href="/blog/prepare-home-for-professional-cleaners/">How to get your home ready for cleaners</Link></li>
            <li><Link className="link" href="/blog/hoa-common-area-cleaning-checklist/">A cleaning schedule for shared buildings</Link></li>
            <li><Link className="link" href="/reviews/">What other customers say</Link></li>
          </ul>
        </div>
      </div>
      <Conversion />
    </section>
  );
}

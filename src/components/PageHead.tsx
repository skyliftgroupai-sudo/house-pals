import { Crumbs } from "./Sections";

export function PageHead({ trail, h1, lead, children }: { trail: [string, string][]; h1: string; lead?: string; children?: React.ReactNode }) {
  return (
    <div className="tone-blush"><div className="wrap pb-12 pt-6 lg:pb-16">
      <Crumbs trail={trail} />
      <div className="grid gap-x-16 gap-y-5 pt-7 lg:grid-cols-[1.35fr_1fr] lg:items-end lg:pt-10">
        <h1>{h1}</h1>
        {lead && <p className="lead">{lead}</p>}
      </div>
      {children}
    </div></div>
  );
}

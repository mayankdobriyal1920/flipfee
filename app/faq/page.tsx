import { FAQ } from "@/data/faq";
import { SITE_URL } from "@/lib/site";

export const metadata = {
  title: "FAQ",
  description: "Frequently asked questions about FlipFee, the free marketplace fee & profit calculator.",
  alternates: { canonical: `${SITE_URL}/faq` },
};

export default function FaqPage() {
  return (
    <div className="glass-card px-6 py-8 sm:px-8">
      <h1 className="text-3xl font-extrabold tracking-tight text-green-900">Frequently asked questions</h1>
      <div className="mt-6 space-y-4">
        {FAQ.map((f) => (
          <div key={f.question} className="glass-card p-5">
            <p className="font-medium text-green-900 text-sm">{f.question}</p>
            <p className="text-sm text-muted mt-1">{f.answer}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

import Image from "next/image";

import { RegistrationForm } from "@/components/registration-form";
import { Card, CardContent } from "@/components/ui/card";
import { EVENT_IMAGE_PATH } from "@/lib/registration-data";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,rgba(247,122,21,0.18),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(180,39,45,0.14),transparent_28%),linear-gradient(180deg,#fff8f4_0%,#fffdfb_48%,#ffffff_100%)] px-4 py-6 md:px-8 md:py-10">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-6 xl:grid-cols-[0.55fr_0.45fr] xl:items-start">
          <section className="space-y-6">
            <Card className="rounded-[2rem] border border-[color:var(--color-border-strong)] bg-white/96 shadow-[0_26px_60px_rgba(180,39,45,0.14)]">
              <CardContent className="p-4 md:p-6">
                <div className="overflow-hidden rounded-[1.6rem] bg-[linear-gradient(180deg,#ffffff_0%,#fff6ef_100%)]">
                  <Image
                    priority
                    alt="Pulmonary Fibrosis Symposium, Varanasi — save the date"
                    className="h-auto w-full object-contain"
                    height={2382}
                    src={EVENT_IMAGE_PATH}
                    width={1679}
                  />
                </div>
              </CardContent>
            </Card>
          </section>

          <aside className="space-y-6 xl:sticky xl:top-6">
            <RegistrationForm />
          </aside>
        </div>
      </div>
    </main>
  );
}

import type { Metadata } from "next";
import { Mail, Smartphone, Trash2, Archive } from "lucide-react";
import { Navigation } from "@/components/landing/navigation";
import { FooterSection } from "@/components/landing/footer-section";
import { PageHero } from "@/components/landing/page-hero";
import { Reveal } from "@/components/landing/reveal";
import { SectionContainer } from "@/components/landing/section-container";

// Linked from the footer and the privacy policy; this URL is also given to Google Play (Data safety → Data deletion).
export const metadata: Metadata = {
  title: "Delete your VitaLink account",
  description: "How to delete your VitaLink app account, in the app or by email, and what is deleted and kept.",
  alternates: { canonical: "https://vitalink.africa/delete-account" },
};

const DELETE_EMAIL = "privacy@vitalink.africa";
const DELETE_SUBJECT = "Delete my VitaLink account";

export default function DeleteAccountPage() {
  return (
    <main className="relative min-h-screen overflow-x-clip bg-white">
      <Navigation />

      <PageHero
        eyebrow="Your account"
        title="Delete your VitaLink account"
        lead="You can delete your VitaLink app account at any time, in the app or by email."
      />

      <section className="bg-white pb-14 lg:pb-20">
        <SectionContainer className="mx-auto grid max-w-4xl gap-4 md:grid-cols-2">
          <Reveal className="rounded-[1.75rem] bg-primary p-6 text-white sm:p-8">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/15">
              <Smartphone className="h-5 w-5" />
            </span>
            <h2 className="mt-6 text-2xl font-normal tracking-[-0.02em]">In the app (fastest)</h2>
            <p className="mt-3 text-[15px] leading-relaxed text-white/85">
              Open the VitaLink app, go to <strong>Me</strong>, tap <strong>Delete my account</strong> and type DELETE
              to confirm.
            </p>
          </Reveal>

          <Reveal delay={100} className="rounded-[1.75rem] bg-surface p-6 sm:p-8">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-primary shadow-sm">
              <Mail className="h-5 w-5" />
            </span>
            <h2 className="mt-6 text-2xl font-normal tracking-[-0.02em] text-ink">Without the app</h2>
            <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
              Email{" "}
              <a
                href={`mailto:${DELETE_EMAIL}?subject=${encodeURIComponent(DELETE_SUBJECT)}`}
                className="font-medium text-primary hover:underline"
              >
                {DELETE_EMAIL}
              </a>{" "}
              from any address with the subject &quot;{DELETE_SUBJECT}&quot; and the mobile number you sign in with.
              We will confirm by text message to that number before deleting, and reply within 30 days.
            </p>
          </Reveal>

          <Reveal className="rounded-[1.75rem] border border-border p-6 sm:p-8">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#fbe6f3] text-[#a3226f]">
              <Trash2 className="h-5 w-5" />
            </span>
            <h2 className="mt-6 text-xl font-normal tracking-[-0.02em] text-ink">What is deleted</h2>
            <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
              Your login, your app account, your links to hospital records, the health information you added in the
              app, your open appointment requests and your hospital registrations.
            </p>
          </Reveal>

          <Reveal delay={100} className="rounded-[1.75rem] border border-border p-6 sm:p-8">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-soft text-primary">
              <Archive className="h-5 w-5" />
            </span>
            <h2 className="mt-6 text-xl font-normal tracking-[-0.02em] text-ink">What is kept</h2>
            <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
              Hospitals keep their own medical records about you, as health law requires; ask your hospital if you want
              a copy or a correction. Security and audit logs are kept for up to 7 years without your account details.
            </p>
          </Reveal>

          <p className="text-sm text-muted-foreground md:col-span-2">
            More detail is in our{" "}
            <a href="/privacy#patient-app" className="text-primary hover:underline">
              privacy policy
            </a>
            .
          </p>
        </SectionContainer>
      </section>

      <FooterSection />
    </main>
  );
}

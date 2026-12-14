import Link from "next/link";
import { redirect } from "next/navigation";
import { ownerSignup } from "@/app/actions/auth";
import { AuthShell } from "@/components/brand";
import { ActionForm, Submit, ToastProvider } from "@/components/client";
import { Input } from "@/components/ui";
import { getOwnerSession } from "@/lib/auth";
import { getDb, schema } from "@/db";
import { sql } from "drizzle-orm";

export const metadata = { title: "Create an owner account" };

export default async function Signup() {
  if (await getOwnerSession()) redirect("/app");
  const db = await getDb();
  const [{ n }] = await db.select({ n: sql<number>`count(*)::int` }).from(schema.users);
  if (n === 0) redirect("/setup");
  return (
    <ToastProvider>
      <AuthShell title="Set up your PG" sub="Create an owner account and a separate space for your business.">
        <ActionForm action={ownerSignup} className="space-y-4">
          <Input label="PG / business name" name="business" placeholder="Sai Comfort PG" required minLength={2} />
          <Input label="Your name" name="name" placeholder="Suresh Kumar" autoComplete="name" required minLength={2} />
          <Input label="Mobile" name="phone" inputMode="tel" autoComplete="tel" placeholder="98450 00000" required minLength={10} />
          <Input label="Email" name="email" type="email" autoComplete="email" required />
          <Input label="Password" name="password" type="password" autoComplete="new-password" minLength={8} hint="8+ characters" required />
          <Submit size="lg" className="mt-2 w-full" pendingText="Creating account…">
            Create owner account
          </Submit>
        </ActionForm>
        <p className="mt-5 text-[13px] text-graphite">You can add your properties, rooms and beds after signing up.</p>
        <p className="mt-4 text-[14px] text-graphite">
          Already have an account?{" "}
          <Link href="/login" className="font-medium text-ink underline underline-offset-4">
            Sign in
          </Link>
        </p>
      </AuthShell>
    </ToastProvider>
  );
}

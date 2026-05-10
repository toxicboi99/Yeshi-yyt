import { redirect } from "next/navigation";
import { LoginForm } from "@/components/admin/login-form";
import { StatusBanner } from "@/components/admin/status-banner";
import { Logo } from "@/components/site/logo";
import { getAdminSession } from "@/lib/auth";

type AdminLoginPageProps = {
  searchParams?: Promise<{
    status?: string;
  }>;
};

export const dynamic = "force-dynamic";

export default async function AdminLoginPage({
  searchParams,
}: AdminLoginPageProps) {
  const session = await getAdminSession();

  if (session) {
    redirect("/admin");
  }

  const status = (await searchParams)?.status;

  return (
    <section className="shell flex min-h-[calc(100vh-10rem)] items-center justify-center py-16">
      <div className="w-full max-w-lg space-y-5">
        <div className="flex justify-center">
          <Logo />
        </div>
        <div className="space-y-3 text-center">
          <div className="eyebrow">Admin access</div>
          <h1 className="text-4xl font-semibold text-white">Manage products and gallery content</h1>
          <p className="text-white/60">
            Sign in with the environment-based admin credentials to access the CRUD dashboard.
          </p>
        </div>
        <StatusBanner status={status} />
        <LoginForm />
      </div>
    </section>
  );
}

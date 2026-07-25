import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { AuthShell } from "@/components/auth-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { LogIn } from "lucide-react";

export const Route = createFileRoute("/company/login")({
  validateSearch: (search: Record<string, unknown>): { redirect?: string } => {
    return {
      redirect: (search.redirect as string) || undefined,
    };
  },
  head: () => ({ meta: [{ title: "Company Login — D+ Milky Man" }] }),
  component: CompanyLoginPage,
});

const schema = z.object({
  email: z.string().trim().email("Enter a valid email").max(255),
  password: z
    .string()
    .min(6, "Password must be at least 6 characters")
    .max(100),
});
type FormValues = z.infer<typeof schema>;

function CompanyLoginPage() {
  const navigate = useNavigate();
  const { redirect } = Route.useSearch();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = async (values: FormValues) => {
    await new Promise((r) => setTimeout(r, 500));
    
    // Check registered credentials
    const savedCred = localStorage.getItem(`cred_${values.email}`);
    if (savedCred) {
      const cred = JSON.parse(savedCred);
      if (cred.password !== values.password) {
        toast.error("Invalid credentials");
        return;
      }
      
      // Check status (approved/pending)
      // Since admin can approve them, we should check their current status in the mm_companies list!
      const savedCompanies = localStorage.getItem("mm_companies");
      if (savedCompanies) {
        const companiesList = JSON.parse(savedCompanies);
        const comp = companiesList.find((c: any) => c.email === values.email);
        if (comp && comp.status !== "approved") {
          toast.error(`Login denied: Your registration status is currently "${comp.status}".`);
          return;
        }
      } else if (cred.status !== "approved") {
        toast.error(`Login denied: Your registration status is currently "${cred.status}".`);
        return;
      }

      localStorage.setItem("mm_role", "company");
      localStorage.setItem(
        "mm_user",
        JSON.stringify({ email: values.email, name: cred.name, companyId: cred.companyId }),
      );
      toast.success(`Welcome back, ${cred.name}!`);
      navigate({ to: (redirect || "/company/dashboard") as any });
      return;
    }

    // Default demo login fallback
    if (values.password === "company123" || values.email === "demo@milkyman.in") {
      localStorage.setItem("mm_role", "company");
      localStorage.setItem(
        "mm_user",
        JSON.stringify({ email: values.email, name: "FreshMart Retail", companyId: "c1" }),
      );
      toast.success("Welcome back (Demo Mode)");
      navigate({ to: (redirect || "/company/dashboard") as any });
    } else {
      toast.error("Invalid credentials. Use password 'company123' for demo.");
    }
  };

  return (
    <AuthShell
      title="Company Sign In"
      subtitle="Order fresh dairy stock for your store."
      footer={
        <>
          New here?{" "}
          <Link
            to="/company/register"
            className="font-semibold text-primary hover:underline"
          >
            Register your company
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <div className="space-y-2">
          <Label htmlFor="email">Email address</Label>
          <Input
            id="email"
            type="email"
            placeholder="you@company.in"
            {...register("email")}
          />
          {errors.email && (
            <p className="text-xs text-destructive">{errors.email.message}</p>
          )}
        </div>
        <div className="space-y-2">
          <Label htmlFor="password">Password</Label>
          <Input
            id="password"
            type="password"
            placeholder="••••••••"
            {...register("password")}
          />
          {errors.password && (
            <p className="text-xs text-destructive">
              {errors.password.message}
            </p>
          )}
        </div>
        <Button
          type="submit"
          className="h-11 w-full rounded-full text-base font-semibold"
          disabled={isSubmitting}
        >
          <LogIn className="mr-2 h-4 w-4" />
          {isSubmitting ? "Signing in…" : "Sign In"}
        </Button>
      </form>
    </AuthShell>
  );
}

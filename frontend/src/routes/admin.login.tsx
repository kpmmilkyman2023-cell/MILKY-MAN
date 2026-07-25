import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { AuthShell } from "@/components/auth-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ShieldCheck } from "lucide-react";

export const Route = createFileRoute("/admin/login")({
  head: () => ({ meta: [{ title: "Admin Login — D+ Milky Man" }] }),
  component: AdminLoginPage,
});

const schema = z.object({
  email: z.string().trim().email("Enter a valid email").max(255),
  password: z
    .string()
    .min(6, "Password must be at least 6 characters")
    .max(100),
});
type FormValues = z.infer<typeof schema>;

function AdminLoginPage() {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { email: "deva@gmail.com", password: "" },
  });

  const onSubmit = async (values: FormValues) => {
    await new Promise((r) => setTimeout(r, 500));
    if (values.email === "deva@gmail.com" && values.password === "deva123") {
      localStorage.setItem("mm_role", "admin");
      localStorage.setItem(
        "mm_user",
        JSON.stringify({ email: values.email, name: "Admin" }),
      );
      toast.success("Welcome back, Admin");
      navigate({ to: "/admin/dashboard" });
    } else {
      toast.error("Invalid admin credentials");
    }
  };

  return (
    <AuthShell
      title="Admin Portal"
      subtitle="Sign in to manage the Milky Man network."
      footer={
        <>
          Company user?{" "}
          <Link
            to="/company/login"
            className="font-semibold text-primary hover:underline"
          >
            Sign in here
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
            placeholder="deva@gmail.com"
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
          <ShieldCheck className="mr-2 h-4 w-4" />
          {isSubmitting ? "Signing in…" : "Sign In"}
        </Button>
      </form>
    </AuthShell>
  );
}

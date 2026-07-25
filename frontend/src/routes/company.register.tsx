import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { AuthShell } from "@/components/auth-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { UserPlus } from "lucide-react";

export const Route = createFileRoute("/company/register")({
  head: () => ({ meta: [{ title: "Register Company — D+ Milky Man" }] }),
  component: CompanyRegisterPage,
});

import { companies as initialCompanies } from "@/lib/mock-data";

const schema = z
  .object({
    companyName: z.string().trim().min(2, "Company name is required").max(100),
    ownerName: z.string().trim().min(2, "Owner name is required").max(80),
    location: z.string().trim().min(2, "Location is required").max(120),
    email: z.string().trim().email("Enter a valid email").max(255),
    password: z
      .string()
      .min(6, "Password must be at least 6 characters")
      .max(100),
    confirmPassword: z.string(),
  })
  .refine((v) => v.password === v.confirmPassword, {
    path: ["confirmPassword"],
    message: "Passwords do not match",
  });
type FormValues = z.infer<typeof schema>;

function CompanyRegisterPage() {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (values: FormValues) => {
    await new Promise((r) => setTimeout(r, 700));
    
    // Check autoApprove setting
    const autoApprove = localStorage.getItem("mm_auto_approve") === "true";
    const status = autoApprove ? "approved" : "pending";
    
    // Load existing companies
    const savedCompanies = localStorage.getItem("mm_companies");
    const list = savedCompanies ? JSON.parse(savedCompanies) : initialCompanies;
    
    // Create new company
    const newCompany = {
      id: `c${list.length + 1}`,
      name: values.companyName,
      owner: values.ownerName,
      location: values.location,
      email: values.email,
      status: status,
      registeredAt: new Date().toISOString().split("T")[0]
    };
    
    // Save to localStorage
    localStorage.setItem("mm_companies", JSON.stringify([...list, newCompany]));

    // Also seed a login credential in localStorage for this company so they can log in
    localStorage.setItem(`cred_${values.email}`, JSON.stringify({
      email: values.email,
      password: values.password,
      name: values.companyName,
      companyId: newCompany.id,
      status: status
    }));
    
    if (autoApprove) {
      toast.success("Registration auto-approved successfully!", {
        description: "Your account is active. You can now log in.",
      });
    } else {
      toast.success("Registration submitted successfully.", {
        description: "Your account will be activated after admin approval.",
      });
    }
    navigate({ to: "/company/login" });
  };

  return (
    <AuthShell
      title="Register Your Company"
      subtitle="Join the Milky Man network and start ordering."
      footer={
        <>
          Already registered?{" "}
          <Link
            to="/company/login"
            className="font-semibold text-primary hover:underline"
          >
            Sign in
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="companyName">Company name</Label>
          <Input
            id="companyName"
            placeholder="FreshMart Retail"
            {...register("companyName")}
          />
          {errors.companyName && (
            <p className="text-xs text-destructive">
              {errors.companyName.message}
            </p>
          )}
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="ownerName">Owner name</Label>
            <Input
              id="ownerName"
              placeholder="Rajesh Kumar"
              {...register("ownerName")}
            />
            {errors.ownerName && (
              <p className="text-xs text-destructive">
                {errors.ownerName.message}
              </p>
            )}
          </div>
          <div className="space-y-2">
            <Label htmlFor="location">Location</Label>
            <Input
              id="location"
              placeholder="Mumbai, MH"
              {...register("location")}
            />
            {errors.location && (
              <p className="text-xs text-destructive">
                {errors.location.message}
              </p>
            )}
          </div>
        </div>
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
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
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
          <div className="space-y-2">
            <Label htmlFor="confirmPassword">Confirm password</Label>
            <Input
              id="confirmPassword"
              type="password"
              placeholder="••••••••"
              {...register("confirmPassword")}
            />
            {errors.confirmPassword && (
              <p className="text-xs text-destructive">
                {errors.confirmPassword.message}
              </p>
            )}
          </div>
        </div>
        <Button
          type="submit"
          className="h-11 w-full rounded-full text-base font-semibold"
          disabled={isSubmitting}
        >
          <UserPlus className="mr-2 h-4 w-4" />
          {isSubmitting ? "Submitting…" : "Register Company"}
        </Button>
      </form>
    </AuthShell>
  );
}

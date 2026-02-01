"use client";
import FooterLink from "@/components/forms/FooterLink";
import InputField from "@/components/forms/InputField";
import { Button } from "@/components/ui/button";
import { signInWithEmail } from "@/lib/actions/auth.action";
import { signInEmail } from "better-auth/api";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

const SignIn = () => {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignInFormData>({
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (data: SignInFormData) => {
    try {
      //sign in logic
      const result = await signInWithEmail(data);
      if (result.success) {
        router.push("/");
      }
    } catch (error) {
      console.log("Sign In Failed");
      toast.error("Sign In Failed. Please try again.", {
        description:
          error instanceof Error
            ? error.message
            : "An unexpected error occurred.",
      });
    }
  };
  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="w-full max-w-md">
        <h1 className="form-title">Login into your account</h1>
        <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
          <InputField
            name="email"
            label="Email"
            placeholder="contact@stox.io"
            register={register}
            error={errors.email}
            validation={{
              required: "Email is required",
              pattern: /^\S+@\S+$/i,
            }}
          />
          <InputField
            name="password"
            label="Password"
            placeholder="Enter your password"
            type="password"
            register={register}
            error={errors.password}
            validation={{ required: "Password is required" }}
          />
          <Button
            type="submit"
            disabled={isSubmitting}
            className="yellow-btn w-full mt-4"
          >
            {isSubmitting ? "Signing In..." : "Sign In"}
          </Button>
        </form>
        <FooterLink
          text="Don't have an account?"
          linkText="Sign Up"
          href="/sign-up"
        />
      </div>
    </div>
  );
};

export default SignIn;

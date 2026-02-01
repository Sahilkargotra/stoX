"use client";
import CountrySelect from "@/components/forms/CountrySelect";
import FooterLink from "@/components/forms/FooterLink";
import InputField from "@/components/forms/InputField";
import SelectField from "@/components/forms/SelectField";
import { Button } from "@/components/ui/button";
import { signUpWithEmail } from "@/lib/actions/auth.action";
import {
  INVESTMENT_GOALS,
  PREFERRED_INDUSTRIES,
  RISK_TOLERANCE_OPTIONS,
} from "@/lib/constants";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

const SignUp = () => {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isDirty, isSubmitting },
  } = useForm<SignUpFormData>({
    defaultValues: {
      fullName: "",
      email: "",
      password: "",
      country: "",
      investmentGoals: "Growth",
      riskTolerance: "Medium",
      preferredIndustry: "Technology",
    },
  });

  const onSubmit = async (data: SignUpFormData) => {
    try {
      //sign up logic
      const result = await signUpWithEmail(data);
      if (result.success) {
        router.push("/");
      }
    } catch (error) {
      console.log("Sign Up Failed");
      toast.error("Sign Up Failed. Please try again.", {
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
        <h1 className="form-title">Sign Up & Personalise</h1>
        <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
          <InputField
            name="fullName"
            label="Full Name"
            placeholder="Enter your full name"
            register={register}
            error={errors.fullName}
            validation={{ required: "Full Name is required", minLength: 3 }}
          />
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
            placeholder="Enter your password "
            type="password"
            register={register}
            error={errors.password}
            validation={{ required: "Password is required", minLength: 8 }}
          />
          {/* Country */}
          <CountrySelect />
          <SelectField
            name="investmentGoals"
            label="Investment Goals"
            placeholder="Select your investment goals"
            options={INVESTMENT_GOALS}
            control={control}
            error={errors.investmentGoals}
            required
          />
          <SelectField
            name="riskTolerance"
            label="Risk Tolerance"
            placeholder="Select your risk tolerance level"
            options={RISK_TOLERANCE_OPTIONS}
            control={control}
            error={errors.riskTolerance}
            required
          />
          <SelectField
            name="preferredIndustry"
            label="Preferred Industry"
            placeholder="Select your preferred industry"
            options={PREFERRED_INDUSTRIES}
            control={control}
            error={errors.preferredIndustry}
            required
          />
          {/* Investment Goals */}
          <Button
            type="submit"
            disabled={isSubmitting}
            className="yellow-btn w-full mt-4"
          >
            {isSubmitting ? "Signing Up..." : "Sign Up"}
          </Button>
        </form>
        <FooterLink
          text="Already have an account?"
          linkText="Sign In"
          href="/sign-in"
        />
      </div>
    </div>
  );
};

export default SignUp;

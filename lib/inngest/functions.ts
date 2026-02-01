import { success } from "better-auth";
import { inngest } from "./client";
import { PERSONALIZED_WELCOME_EMAIL_PROMPT } from "./prompt";
import { sendWelcomeEmail } from "../nodemailer";

export const sendSignUpEmail = inngest.createFunction(
  { id: "sing-up-email" },
  { event: "app/user.created" },
  async ({ event, step }) => {
    try {
      const userProfile = `
        -Country: ${event.data.country}
        -Investment Goals: ${event.data.investmentGoals}
        -Risk Tolerance: ${event.data.riskTolerance}
        -Preferred Industry: ${event.data.preferredIndustry}
        `;
      const prompt = PERSONALIZED_WELCOME_EMAIL_PROMPT.replace(
        "{{userProfile}}",
        userProfile,
      );

      const response = await step.ai.infer("generate-welcome-intro", {
        model: step.ai.models.gemini({ model: "gemini-2.5-flash-lite" }),
        body: {
          contents: [
            {
              role: "user",
              parts: [{ text: prompt }],
            },
          ],
        },
      });

      await step.run("send-welcome-email", async () => {
        const part = response.candidates?.[0]?.content.parts?.[0];
        const introText =
          (part && "text" in part ? part.text : null) ||
          "Welcome to stoX!. We're excited to have you on board.";

        //email sending logic here using introText
        const {
          data: { email, name },
        } = event;
        console.log("Sending welcome email to:", email);
        return sendWelcomeEmail({
          name,
          email,
          intro: introText,
        });
      });
      return {
        success: true,
        message: "Sign-up email process completed",
      };
    } catch (error) {
      console.error("Error in sendSignUpEmail function:", error);
      throw error;
    }
  },
);

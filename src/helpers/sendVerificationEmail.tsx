// src/helpers/sendVerificationEmail.ts
/*import { resend } from "@/lib/resend";
import VerificationEmail from "../../Emails/VerificationEmail";
import { render } from "@react-email/render"; // <-- important
import { ApiResponse } from "@/types/ApiResponse";

export async function sendVerificationEmail(
  email: string,
  username: string,
  verifyCode: string
): Promise<ApiResponse> {
  try {
    // Render your React component to an HTML string
    const htmlContent = await render(
  <VerificationEmail username={username} verifyCode={verifyCode} />
);

    await resend.emails.send({
      from: "onboarding@resend.dev",
      to: email,
      subject: "Verify your email",
      html: htmlContent, // use html string instead of react component
    });

    return {
      success: true,
      message: "Verification email sent",
    };
  } catch (emailError) {
    console.error("Error sending verification email:", emailError);
    return {
      success: false,
      message: "Failed to send verification email",
    };
  }
}*/

import { transporter } from "@/lib/nodemailer";
import { ApiResponse } from "@/types/ApiResponse";
import VerificationEmail from "@/../Emails/VerificationEmail";
import { render } from "@react-email/render";
import dotenv from "dotenv";

dotenv.config();

export async function sendVerificationEmail(
  email: string,
  username: string,
  verifyCode: string
): Promise<ApiResponse> {
  try {
    // Convert your React email template into HTML string
    const emailHtml = await render(<VerificationEmail username={username} verifyCode={verifyCode} />);

    const mailOptions = {
      from: process.env.FROM_EMAIL,
      to: email,
      subject: "Verify your email",
      html: emailHtml,
    };

    await transporter.sendMail(mailOptions);

    return {
      success: true,
      message: "Verification email sent",
    };
  } catch (error) {
    console.error("Error sending verification email:", error);
    return {
      success: false,
      message: "Failed to send verification email",
    };
  }
}
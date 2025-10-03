import * as React from "react";
import { Html, Body, Container } from "@react-email/components";

interface VerificationEmailProps {
  username: string;
  verifyCode: string;
}

export default function VerificationEmail({ username, verifyCode }: VerificationEmailProps) {
  return (
    <Html>
      <Body style={{ fontFamily: "Arial, sans-serif", padding: "20px" }}>
        <Container>
          <h2>Hi {username},</h2>
          <p>Thank you for signing up! Please use the code below to verify your email:</p>
          <h3 style={{ background: "#f4f4f4", padding: "10px", display: "inline-block" }}>
            {verifyCode}
          </h3>
          <p>This code will expire in 10 minutes.</p>
          <p>
            Best,<br />Your App Team 🚀
          </p>
        </Container>
      </Body>
    </Html>
  );
}
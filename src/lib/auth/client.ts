import {
  adminClient,
  anonymousClient,
  emailOTPClient,
  inferAdditionalFields,
  organizationClient,
} from "better-auth/client/plugins";
import { createAuthClient } from "better-auth/react";

export const authClient = createAuthClient({
  plugins: [
    inferAdditionalFields({
      user: {
        lang: { type: "string", required: false },
        color: { type: "string", required: false },
        personalLink: { type: "string", required: false },
      },
    }),
    emailOTPClient(),
    anonymousClient(),
    adminClient(),
    organizationClient(),
  ],
});

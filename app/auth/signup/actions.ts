"use server";

import { asyncHandler } from "@/app/lib/utils";
import { schema } from "./schema";
import { auth } from "@/app/lib/auth";

export const SignUp = asyncHandler(schema, async (data: any) => {
  const { firstName, lastName } = data;
  await auth.api.signUpEmail({
    body: { ...data, name: `${firstName} ${lastName}` },
  });

  return { error: false };
});

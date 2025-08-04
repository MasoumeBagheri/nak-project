import type z from "zod";

import type { signUpSchema } from "./signup.types";

export type SignUp = z.infer<typeof signUpSchema>;

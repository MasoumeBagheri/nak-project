import type z from "zod";
import type { signInSchema } from "./signin.schema";

export type SignIn = z.infer<typeof signInSchema>;

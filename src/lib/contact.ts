import { z } from "zod";

export const CHALLENGE_MAX_LENGTH = 2000;

export const projectTypeOptions = [
  { value: "consultation", label: "Technical consultation" },
  { value: "development", label: "Website or application development" },
  { value: "refactoring", label: "Codebase audit and refactoring" },
  { value: "others", label: "Others" },
] as const;

const projectTypeValues = projectTypeOptions.map((option) => option.value) as [
  (typeof projectTypeOptions)[number]["value"],
  ...(typeof projectTypeOptions)[number]["value"][],
];

export const contactSchema = z.object({
  name: z
    .string({ required_error: "Please enter your name." })
    .trim()
    .min(1, "Please enter your name."),
  email: z
    .string({ required_error: "Please enter your email." })
    .trim()
    .min(1, "Please enter your email.")
    .email("Please enter a valid email address."),
  projectType: z.enum(projectTypeValues, {
    required_error: "Please choose a project type.",
    message: "Please choose a project type.",
  }),
  challenge: z
    .string({ required_error: "Please describe the current challenge." })
    .trim()
    .min(1, "Please describe the current challenge.")
    .max(CHALLENGE_MAX_LENGTH, `Please keep the challenge under ${CHALLENGE_MAX_LENGTH} characters.`),
});

export type ContactInput = z.infer<typeof contactSchema>;
export type ProjectType = ContactInput["projectType"];
export type ContactFieldErrors = {
  name?: string[];
  email?: string[];
  projectType?: string[];
  challenge?: string[];
};

export function projectTypeLabel(value: ProjectType) {
  return projectTypeOptions.find((option) => option.value === value)?.label ?? value;
}

export function contactFieldErrors(input: unknown): ContactFieldErrors {
  const parsed = contactSchema.safeParse(input);
  if (parsed.success) {
    return {};
  }

  return parsed.error.flatten().fieldErrors;
}

import { z } from "zod";

export const userSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Valid email is required"),
  phone: z.string().min(10, "Phone number is required"),
  role: z.enum(["citizen", "officer", "admin"]),
  state: z.string().min(2, "State is required"),
  district: z.string().min(2, "District is required"),
  language: z.enum(["en", "hi", "ta", "te", "bn", "mr"]),
});

export const complaintSchema = z.object({
  road_id: z.string().min(1, "Road ID is required"),
  issue_type: z.enum([
    "Pothole",
    "Waterlogging",
    "No Lighting",
    "Missing Signs",
    "Bad Construction",
    "Flooding",
    "Overgrown",
    "Safety Hazard",
    "Wrong Design",
    "Other",
  ]),
  severity: z.enum(["Low", "Medium", "High", "Critical"]),
  description: z.string().min(20, "Description must be at least 20 characters"),
  latitude: z.number(),
  longitude: z.number(),
});

export const loginSchema = z.object({
  email: z.string().email("Valid email is required"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export const signupSchema = loginSchema.extend({
  name: z.string().min(2, "Name is required"),
  phone: z.string().min(10, "Phone number is required"),
  state: z.string().min(2, "State is required"),
  district: z.string().min(2, "District is required"),
});

export type UserFormValues = z.infer<typeof userSchema>;
export type ComplaintFormValues = z.infer<typeof complaintSchema>;
export type LoginFormValues = z.infer<typeof loginSchema>;
export type SignupFormValues = z.infer<typeof signupSchema>;

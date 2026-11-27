import { z } from "zod";

export const eventFormSchema = z.object({
  title: z.string().min(3, "Title is too short"),
  description: z.string().min(20, "Add a bit more detail"),
  bannerUrl: z.string().min(1, "Add a banner image"),
  venue: z.string().min(2, "Venue is required"),
  city: z.string().min(2, "City is required"),
  startDate: z.string().min(1, "Start date is required"),
  endDate: z.string().min(1, "End date is required"),
  capacity: z.number().int().min(1, "At least 1 seat"),
  price: z.number().min(0, "Price can't be negative"),
  categoryId: z.string().min(1, "Pick a category"),
  isFeatured: z.boolean().optional(),
});

export type EventFormValues = z.infer<typeof eventFormSchema>;

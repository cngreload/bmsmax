"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";

// Strict Zod Schema
const ContactSchema = z.object({
  fullName: z.string().min(2, "نام باید حداقل ۲ حرف باشد"),
  email: z.string().email("ایمیل معتبر نیست"),
  phone: z.string().min(10, "شماره تماس معتبر نیست").optional().or(z.literal("")),
  subject: z.string().min(3, "موضوع پیام را وارد کنید"),
  message: z.string().min(10, "متن پیام باید حداقل ۱۰ حرف باشد"),
});

export type ContactState = {
  errors?: {
    fullName?: string[];
    email?: string[];
    phone?: string[];
    subject?: string[];
    message?: string[];
  };
  message?: string;
  success?: boolean;
};

export async function submitContactForm(prevState: ContactState, formData: FormData) {
  // Simulate network delay for UX testing
  await new Promise((resolve) => setTimeout(resolve, 1000));

  const validatedFields = ContactSchema.safeParse({
    fullName: formData.get("fullName"),
    email: formData.get("email"),
    phone: formData.get("phone"),
    subject: formData.get("subject"),
    message: formData.get("message"),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: "لطفاً خطاهای فرم را برطرف کنید.",
      success: false,
    };
  }

  // Database/Email logic would go here.
  // For now, we simulate success.
  console.log("Form Data Received:", validatedFields.data);

  revalidatePath("/contact-us");
  
  return {
    success: true,
    message: "پیام شما با موفقیت ثبت شد. همکاران ما به‌زودی با شما تماس خواهند گرفت.",
  };
}
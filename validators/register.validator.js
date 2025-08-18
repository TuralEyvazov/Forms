import * as z from "zod";

export const registerValidator = z.object({
    first_name: z.string().min(3, 'Ən az 3 simvol olmalıdır')
        .refine((v) => !/\s/.test(v), "Boşluq olmamalıdır"),
    last_name: z.string().min(3, 'Ən az 3 simvol olmalıdır')
        .refine((v) => !/\s/.test(v), "Boşluq olmamalıdır"),
    email: z.string().email({ message: "Zəhmət olmasa düzgün e-poçt yazın." }).trim()
        .transform((s) => s.toLowerCase()),
    password: z.string().min(8, "Şifrə ən azı 8 simvol olmalıdır")
        .max(72, "Şifrə ən çoxu 72 simvol ola bilər")
        .regex(/[A-Z]/, "Ən azı 1 böyük hərf olmalıdır")
        .regex(/[a-z]/, "Ən azı 1 kiçik hərf olmalıdır")
        .regex(/\d/, "Ən azı 1 rəqəm olmalıdır")
        .regex(/[^A-Za-z0-9]/, "Ən azı 1 xüsusi simvol olmalıdır")
        .refine((v) => !/\s/.test(v), "Şifrədə boşluq olmamalıdır"),

})
import * as z from "zod";
const RegisterSchema = z.object({
    name: z.string().min(1, "Name is required"),
    email: z.string().min(1, "Email is required")
    .email({message: "Invalid email address"}),
    password: z.string().min(1, {message: "Password is required"})
    .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
     {message: "Password must be at least 8 characters long and include at least one uppercase letter, one lowercase letter, one number, and one special character"}),
    repeatPassword: z.string().min(1, {message: "Repeat password is required"}),
    phoneNumber: z.string().min(1, "Phone number is required")
    .regex(/^01[0125][0-9]{8}$/ ,{message: "Invalid phone number"}),
    location: z.string().min(1, "Location must be at least 1 characters long"),
    gender: z.enum(["male", "female"],{message: "Gender is required"}),
    agree: z.literal(true, {message: "You must agree to the terms and conditions"}),
    
 }).refine((same)=> same.password === same.repeatPassword ,{
    message: "Passwords do not match", path: ["repeatPassword"]})

    export default RegisterSchema;
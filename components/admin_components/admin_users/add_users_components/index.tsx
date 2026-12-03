"use client"

import Container from "@/components/admin_globals/container";
import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";

interface AdminUserForm {
    email: string;
    password: string;
    cnfrm_password: string;
}

export default function AddAdminUsersIndex() {

    const { register, handleSubmit, watch } = useForm<AdminUserForm>({
        mode: "onChange"
    });

    // Watch input values
    const email = watch("email");
    const password = watch("password");
    const cnfrm_password = watch("cnfrm_password");

    // TanStack Query
    const { mutate, isPending } = useMutation({
        mutationFn: async (data: {
            email: string;
            password: string;
        }) => {
            console.log("Admin User Data:", data);
            return data;
        },

        onSuccess: (data) => {
            console.log("Successfully saved:", data);
        },

        onError: (error) => {
            console.log("Error:", error);
        }
    });

    const handelSave = (data: AdminUserForm) => {

        mutate({
            email: data.email,
            password: data.password
        });
    };

    // Validation conditions
    const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email || "");

    const isPasswordValid = (password || "").length >= 8;

    const isPasswordMatched =
        password === cnfrm_password && !!cnfrm_password;

    return (
        <Container>
            <form onSubmit={handleSubmit(handelSave)}>
                <div className="flex flex-col gap-4">

                    {/* Email */}
                    <div className="flex flex-col gap-2">
                        <label htmlFor="email" className="text-lg font-semibold">
                            Email
                        </label>

                        <input
                            id="email"
                            type="email"
                            placeholder="Enter admin email"
                            {...register("email", {
                                required: "Email is required"
                            })}
                            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
                        />

                        {email && (
                            <p className={isEmailValid ? "text-green-600 text-xs" : "text-red-500 text-xs"}>
                                {isEmailValid ? "Valid email address" : "Enter a valid email address"}
                            </p>
                        )}
                    </div>

                    {/* Password */}
                    <div className="flex flex-col gap-2">
                        <label htmlFor="password" className="text-lg font-semibold">
                            Password
                        </label>

                        <input
                            id="password"
                            type="text"
                            placeholder="Enter admin password"
                            {...register("password", {
                                required: "Password is required"
                            })}
                            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
                        />

                        {password && (
                            <p className={isPasswordValid ? "text-green-600 text-xs" : "text-red-500 text-xs"}>
                                {isPasswordValid
                                    ? "Password length is valid"
                                    : "Password must contain at least 8 characters"}
                            </p>
                        )}
                    </div>

                    {/* Confirm Password */}
                    <div className="flex flex-col gap-2">
                        <label htmlFor="cnfrm_password" className="text-lg font-semibold">
                            Confirm Password
                        </label>

                        <input
                            id="cnfrm_password"
                            type="text"
                            placeholder="Confirm admin password"
                            {...register("cnfrm_password", {
                                required: "Please confirm your password"
                            })}
                            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
                        />

                        {cnfrm_password && (
                            <p className={isPasswordMatched ? "text-green-600 text-xs" : "text-red-500 text-xs"}>
                                {isPasswordMatched
                                    ? "Passwords match"
                                    : "Passwords do not match"}
                            </p>
                        )}
                    </div>

                </div>

                <div className="mt-2 flex justify-end">
                    <button
                        type="submit"
                        disabled={isPending}
                        className="cursor-pointer rounded-md bg-blue-500 px-12 py-2 text-white text-xs font-semibold hover:bg-blue-600 disabled:opacity-50"
                    >
                        {isPending ? "Saving..." : "Save"}
                    </button>
                </div>
            </form>
        </Container>
    );
}
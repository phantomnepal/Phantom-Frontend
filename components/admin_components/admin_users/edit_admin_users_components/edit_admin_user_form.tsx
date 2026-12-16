"use client"

import Container from "@/components/admin_globals/container";
import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import api from "@/lib/axios/axios-server";
import { toast } from "sonner";
import { useParams,useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";

interface AdminUserForm {
    email: string;
    password: string;
    cnfrm_password: string;
}

export default function EditAdminUsersForm() {
    const params = useParams();
    const id = params.id;
    const router=useRouter()
    const [isFormReady, setIsFormReady] = useState(false);
    const { register, handleSubmit, watch, reset, formState: { errors } } = useForm<AdminUserForm>({
        mode: "onChange"
    });
    const { data: user, isLoading } = useQuery({
        queryKey: ["admin-user", id],

        queryFn: async () => {
            const response = await api.get(
                `/api/backend/admin/users/${id}`
            );


            return response.data.data;
        },

        enabled: !!id
    });
    useEffect(() => {
        if (user) 
            {
                console.log("User details is ",user)
            reset({
                email: user[0].email,
                password: "",
                cnfrm_password:""
            });
            setIsFormReady(true);
        }
    }, [user, reset]);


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
            const payload = {
        email: data.email,
        ...(data.password && { password: data.password })
    };

            const response = await api.patch(
                `/api/backend/admin/edit/${id}`,
                payload
            );

            return response.data;
        },

        onSuccess: (data) => {
            toast.success("Admin User Updated Successfully");
            router.push("/admin/admin-users/list")
            
        },

        onError: (error) => {
            toast.error("Unable to Update Admin User");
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
        if (!id || isLoading || !isFormReady) {
    return (
        <Container>
            <div className="flex min-h-[300px] items-center justify-center">
                <div className="flex flex-col items-center gap-3">
                    <div className="h-10 w-10 animate-spin rounded-full border-4 border-gray-300 border-t-blue-600"></div>

                    <p className="text-sm text-gray-500">
                        Loading admin user details...
                    </p>
                </div>
            </div>
        </Container>
    );
}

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
                        {errors.email && (
                            <p className="text-red-500 text-xs">
                                {errors.email.message}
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
                        {errors.password && (
                            <p className="text-red-500 text-xs">
                                {errors.password.message}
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
                        {errors.cnfrm_password && (
                            <p className="text-red-500 text-xs">
                                {errors.cnfrm_password.message}
                            </p>
                        )}
                    </div>

                </div>

                <div className="mt-2 flex justify-end">
                    <button
                        type="submit"
                        disabled={isPending}
                        className={`${isPending
                            ? "bg-gray-400 cursor-not-allowed"
                            : "bg-blue-600 hover:bg-blue-700 cursor-pointer"
                            }  rounded-md bg-blue-500 px-12 py-2 text-white text-xs font-semibold disabled:opacity-50`}
                    >
                        {isPending ? "Updating..." : "Update"}
                    </button>
                </div>
            </form>
        </Container>
    );
}
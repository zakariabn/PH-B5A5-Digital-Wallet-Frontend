/* eslint-disable @typescript-eslint/no-unused-vars */
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import PasswordInput from "@/components/ui/password-input";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import GroupSwitch from "@/components/ui/group-switch";
import AlertComponent from "@/components/uiExternal/alert-dialog";
import { roles } from "@/constant";
import { useRegisterMutation } from "@/redux/features/Auth/auth.api";
import type { IErrorResponse } from "@/types";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Link, useNavigate, useSearchParams } from "react-router";
import { toast } from "sonner";
import { z } from "zod";

const formSchema = z
  .object({
    name: z.string().min(2, {
      message: "Name must be at least 2 characters.",
    }),
    phone: z
      .string()
      .regex(
        /^(?:\+?88)?01[3-9]\d{8}$/,
        "Invalid phone number. Require a bangladeshi phone number"
      ),
    email: z
      .string()
      .regex(
        /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.(com|net|org|edu|bd)$/,
        "Invalid email format"
      )
      .optional(),
    password: z.string().min(8, {
      message: "Password must be at least 8 characters.",
    }),
    confirmPassword: z.string().min(8, {
      message: "Password must be at least 8 characters.",
    }),
    userType: z.enum([...Object.values(roles)], {
      error: "Please select a role",
    }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    error: "Password doesn't march",
    path: ["confirmPassword"],
  });

const registerUserOptions = [
  { label: "Personal", value: roles.personal },
  { label: "Agent", value: roles.agent },
];

export default function RegistrationForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [userTypeValue, setUserTypeValue] = useState("");
  const [alertOpen, setAlertOpen] = useState(false);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [confirmResolve, setConfirmResolve] =
    useState<(value: boolean) => void>();

  const [register] = useRegisterMutation();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      password: "",
      confirmPassword: "",
      userType: "",
    },
  });

  const { setValue, formState, handleSubmit } = form;

  useEffect(() => {
    setValue("userType", userTypeValue, {
      shouldValidate: true,
      shouldDirty: true,
    });
  }, [userTypeValue, setValue]);

  // Show alert and return a promise
  const confirmAlert = (): Promise<boolean> => {
    return new Promise((resolve) => {
      setAlertOpen(true);
      setConfirmResolve(() => resolve);
    });
  };

  // Submit handler
  const onSubmit = async (data: z.infer<typeof formSchema>) => {
    // 1. Show confirmation dialog
    const isConfirm = await confirmAlert();
    if (!isConfirm) return;

    const userData = {
      name: data.name,
      phone: data.phone,
      email: data.email,
      password: data.confirmPassword,
      userType: data.userType,
    };

    setIsLoading(true);
    try {
      const result = await register(userData).unwrap();

      if (result.statusCode === 201) {
        const redirect = searchParams.get("redirect");
        if (redirect) {
          navigate(redirect);
        } else navigate("/");
        toast.success("Register successful");
      }
    } catch (error) {
      const err = error as IErrorResponse;
      toast.error(err.data.message || "Something went wrong! Failed to login");
      console.log("Error accrued white trying to register a user", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className='space-y-4 relative z-10'>
      <Form {...form}>
        <form className='space-y-5' id='registrationForm'>
          {/* name  */}
          <FormField
            control={form.control}
            name='name'
            render={({ field }) => (
              <FormItem>
                <FormLabel>Name</FormLabel>
                <FormControl>
                  <Input placeholder='name' {...field} />
                </FormControl>
                <FormDescription className='sr-only'>
                  This is your public display name.
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* phone */}
          <FormField
            control={form.control}
            name='phone'
            render={({ field }) => (
              <FormItem>
                <FormLabel>Phone</FormLabel>
                <FormControl>
                  <Input placeholder='0170000000' {...field} />
                </FormControl>
                <FormDescription className='sr-only'>
                  This is your account number.
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* email */}
          <FormField
            control={form.control}
            name='email'
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email</FormLabel>
                <FormControl>
                  <Input placeholder='example@mail.com' {...field} />
                </FormControl>
                <FormDescription className='sr-only'>
                  This is your account number.
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* password */}
          <FormField
            control={form.control}
            name='password'
            render={({ field }) => (
              <FormItem>
                <FormLabel>Password</FormLabel>
                <FormControl>
                  <PasswordInput {...field} />
                </FormControl>
                <FormDescription className='sr-only'>
                  This is your password.
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* password */}
          <FormField
            control={form.control}
            name='confirmPassword'
            render={({ field }) => (
              <FormItem>
                <FormLabel>Confirm Password</FormLabel>
                <FormControl>
                  <PasswordInput {...field} />
                </FormControl>
                <FormDescription className='sr-only'>
                  This is your account confirm password.
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
        </form>
      </Form>

      {/* user type selector */}
      <GroupSwitch
        options={registerUserOptions}
        onChange={setUserTypeValue}
        errorMessage={
          formState.errors.userType && formState.errors.userType.message
        }
      />

      {/* Forgot password */}
      <div className='text-right mt-4'>
        <Link
          to='#'
          className='text-sm text-slate-800 hover:text-slate-600 font-medium transition-colors'
        >
          Forgot your password?
        </Link>
      </div>

      {/* Login button */}
      <Button
        type='button'
        form='reg'
        onClick={handleSubmit(onSubmit)}
        disabled={isLoading}
        className='w-full bg-slate-800 hover:bg-slate-700 disabled:bg-slate-400 text-white font-semibold py-3 px-4 rounded-xl transition-all duration-200 transform hover:scale-[1.02] hover:shadow-lg active:scale-[0.98] relative overflow-hidden disabled:transform-none disabled:hover:shadow-none'
      >
        {isLoading ? (
          <div className='flex items-center justify-center'>
            <div className='animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2'></div>
            Registering <span className='animate-pulse'>...</span>
          </div>
        ) : (
          "Register"
        )}
      </Button>

      {/* Alert component */}
      <AlertComponent
        open={alertOpen}
        onOpenChange={setAlertOpen}
        confirmResolver={confirmResolve}
        alertMessage={
          <span>
            You are creating a{" "}
            <span className='font-bold text-green-500'>{userTypeValue}</span>{" "}
            account. Are you sure you want to proceed?
          </span>
        }
      />

      {/* Sign up link */}
      <div className='text-center text-sm text-slate-600'>
        Already have an account?{" "}
        <Link
          to='/login'
          className='text-slate-800 hover:text-slate-600 font-medium transition-colors underline underline-offset-4'
        >
          Login
        </Link>
      </div>
    </div>
  );
}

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
import { roles } from "@/constant";
import { useLoginMutation } from "@/redux/features/Auth/auth.api";
import { useUserInfoQuery } from "@/redux/features/user/user.api";
import type { IErrorResponse, TRole } from "@/types";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Link, useNavigate, useSearchParams } from "react-router";
import { toast } from "sonner";
import { z } from "zod";

const formSchema = z.object({
  phone: z
    .string()
    .regex(
      /^(?:\+?88)?01[3-9]\d{8}$/,
      "Invalid phone number. Require a bangladeshi phone number"
    ),
  password: z.string().min(8, {
    message: "Password must be at least 8 characters.",
  }),
  userType: z.enum([...Object.values(roles)], {
    error: "Please select a role",
  }),
});

export default function LoginForm() {
  const [isLoading, setIsLoading] = useState(false);

  const [userTypeValue, setUserTypeValue] = useState("");
  const [login] = useLoginMutation();
  const { data: userData, isLoading: isUserLoading } =
    useUserInfoQuery(undefined);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),

    defaultValues: {
      phone: "",
      password: "",
      userType: "",
    },
  });

  const { setValue, formState } = form;

  useEffect(() => {
    setValue("userType", userTypeValue, {
      shouldValidate: true,
      shouldDirty: true,
    });
  }, [userTypeValue, setValue]);

  // if use present redirect to another path
  useEffect(() => {
    const redirect = searchParams.get("redirect");
    if (userData) {
      if (redirect) {
        navigate(redirect);
      } else navigate("/");
    }
  }, [userData]);

  // 2. Define a submit handler.
  async function onSubmit(data: z.infer<typeof formSchema>) {
    // user payload
    const userData = {
      role: data.userType as TRole,
      phone: data.phone,
      password: data.password,
    };

    setIsLoading(true);
    try {
      const result = await login(userData).unwrap();

      // handling success
      if (result.statusCode === 200) {
        const redirect = searchParams.get("redirect");
        if (redirect) {
          navigate(redirect);
        } else navigate("/");

        toast.success("Login successful");
      }
    } catch (error) {
      const err = error as IErrorResponse;
      toast.error(err.data.message || "Something went wrong! Failed to login");

      console.log("Error accrued white trying to login", error);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className='space-y-4 relative z-10'>
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className='space-y-8'
          id='loginForm'
        >
          {/* phone  */}
          <FormField
            control={form.control}
            name='phone'
            render={({ field }) => (
              <FormItem>
                <FormLabel>Phone</FormLabel>
                <FormControl>
                  <Input placeholder='phone' {...field} />
                </FormControl>
                <FormDescription className='sr-only'>
                  This is your account mobile number.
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
                  This is your account password.
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
        </form>
      </Form>

      {/* user type selector */}
      <GroupSwitch
        onChange={setUserTypeValue}
        errorMessage={formState.errors.userType?.message}
      ></GroupSwitch>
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
        type='submit'
        form='loginForm'
        disabled={isLoading || isUserLoading}
        className='w-full bg-slate-800 hover:bg-slate-700 disabled:bg-slate-400 text-white font-semibold py-3 px-4 rounded-xl transition-all duration-200 transform hover:scale-[1.02] hover:shadow-lg active:scale-[0.98] relative overflow-hidden disabled:transform-none disabled:hover:shadow-none'
      >
        {isLoading ? (
          <div className='flex items-center justify-center'>
            <div className='animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2'></div>
            Logging in...
          </div>
        ) : (
          "Login"
        )}
      </Button>

      {/* Sign up link */}
      <div className='text-center text-sm text-slate-600'>
        Don't have an account?{" "}
        <Link
          to='/register'
          className='text-slate-800 hover:text-slate-600 font-medium transition-colors underline underline-offset-4'
        >
          Register
        </Link>
      </div>
    </div>
  );
}

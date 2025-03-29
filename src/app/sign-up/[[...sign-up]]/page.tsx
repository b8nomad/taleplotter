"use client";
import React, { useState, useEffect } from "react";
import { useSignUp, useSession } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";

const Page = () => {
  const { isLoaded, signUp, setActive } = useSignUp();
  const { isSignedIn } = useSession();

  const [loading, setLoading] = useState(false);
  const [username, setUsername] = useState("");
  const [emailAddress, setEmailAddress] = useState("");
  const [password, setPassword] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [pendingVerification, setPendingVerification] = useState(false);
  const [verificationCode, setVerificationCode] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const router = useRouter();

  type AuthErrorType = {
    code: string;
    message: string;
    longMessage?: string;
    meta?: Record<string, unknown>;
  };

  type FormDataType = {
    username: string;
    email: string;
    password: string;
    firstName?: string;
    lastName?: string;
  };

  const handleSignUp = async (e: React.FormEvent) => {
    setLoading(true);
    e.preventDefault();
    if (!isLoaded) return;

    try {
      const formData: FormDataType = {
        username,
        email: emailAddress,
        password,
        firstName,
        lastName,
      };

      await signUp.create(formData);

      await signUp.prepareEmailAddressVerification({
        strategy: "email_code",
      });

      setPendingVerification(true);
      setLoading(false);
    } catch (error) {
      const clerkError = error as AuthErrorType;
      setError(clerkError.message);
      setLoading(false);
    }
  };

  const handleVerification = async (e: React.FormEvent) => {
    setLoading(true);
    e.preventDefault();
    if (!isLoaded) return;

    try {
      const signUpVerify = await signUp.attemptEmailAddressVerification({
        code: verificationCode,
      });

      if (signUpVerify.status !== "complete") {
        setError("Verification failed");
      }
      if (signUpVerify.status === "complete") {
        await setActive({ session: signUpVerify.createdSessionId });
        alert("User Created Successfully!");
        router.push("/dashboard");
      }
      setLoading(false);
    } catch (error) {
      const clerkError = error as AuthErrorType;
      setError(clerkError.message);
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isLoaded && isSignedIn) {
      router.push("/dashboard");
    }
  }, [isLoaded, isSignedIn, router]);

  if (!isLoaded) {
    return <div>Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-accent/20">
      {loading && <div>Loading...</div>}
      <nav className="mb-4 sm:mb-8">
        <Link href="/" className="hover:text-primary/80 flex items-center gap-2 text-sm sm:text-base">
          <span>←</span> Back to Home
        </Link>
      </nav>
      <div className="flex items-center justify-center h-full">
        <div className="w-[350px] bg-white p-4 rounded shadow">
          <h1 className="text-lg font-bold">SignUp</h1>
          <p className="text-sm text-gray-600">Collaborate, Create and Explore Stories Together</p>
          {!pendingVerification ? (
            <form onSubmit={handleSignUp}>
              <div className="grid gap-4 mb-4">
                <div>
                  <label htmlFor="firstName" className="block text-sm font-medium text-gray-700">
                    First Name
                  </label>
                  <input id="firstName" type="text" placeholder="John" value={firstName} onChange={(e) => setFirstName(e.target.value)} className="mt-1 block w-full rounded border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm" />
                </div>
                <div>
                  <label htmlFor="lastName" className="block text-sm font-medium text-gray-700">
                    Last Name
                  </label>
                  <input id="lastName" type="text" placeholder="Doe" value={lastName} onChange={(e) => setLastName(e.target.value)} className="mt-1 block w-full rounded border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm" />
                </div>
                <div>
                  <label htmlFor="username" className="block text-sm font-medium text-gray-700">
                    Username
                  </label>
                  <input id="username" type="text" placeholder="taleplotter" value={username} onChange={(e) => setUsername(e.target.value)} className="mt-1 block w-full rounded border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm" />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                    Email
                  </label>
                  <input id="email" type="email" placeholder="example@taleplotter.app" value={emailAddress} onChange={(e) => setEmailAddress(e.target.value)} className="mt-1 block w-full rounded border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm" />
                </div>
                <div>
                  <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                    Password
                  </label>
                  <div className="relative">
                    <input id="password" type={showPassword ? "text" : "password"} placeholder="taleplotterIsBest@123" value={password} onChange={(e) => setPassword(e.target.value)} className="mt-1 block w-full rounded border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm" />
                    <button type="button" className="absolute right-2 top-2 text-gray-500" onClick={() => setShowPassword(!showPassword)}>
                      {showPassword ? "Hide" : "Show"}
                    </button>
                  </div>
                </div>
              </div>
              {error && <p className="text-red-700 text-center text-sm my-2">{error}</p>}
              <div className="flex justify-between items-center">
                <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">
                  SignUp
                </button>
                <Link href="/forgot-password" className="text-blue-500">
                  Forgot Password?
                </Link>
              </div>
            </form>
          ) : (
            <form onSubmit={handleVerification}>
              <div className="grid gap-4 mb-4">
                <div>
                  <label htmlFor="code" className="block text-sm font-medium text-gray-700">
                    Verification Code
                  </label>
                  <input id="code" type="text" placeholder="Verification Code..." value={verificationCode} onChange={(e) => setVerificationCode(e.target.value)} className="mt-1 block w-full rounded border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm" />
                </div>
              </div>
              <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">
                Verify
              </button>
              {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
            </form>
          )}
          <div className="mt-4 text-center">
            <span className="text-sm">Or Sign Up with</span>
            <div className="flex mt-4 space-x-4 justify-center">
              <button className="flex items-center space-x-2 border px-4 py-2 rounded" onClick={() => signUp.authenticateWithRedirect({ strategy: "oauth_google", redirectUrl: "/sign-up/sso-callback", redirectUrlComplete: "/" })}>
                <Image src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Google_%22G%22_logo.svg/768px-Google_%22G%22_logo.svg.png" alt="google_icon" width={20} height={20} />
                <span>Google</span>
              </button>
              <button className="flex items-center space-x-2 border px-4 py-2 rounded" onClick={() => signUp.authenticateWithRedirect({ strategy: "oauth_discord", redirectUrl: "/sign-up/sso-callback", redirectUrlComplete: "/" })}>
                <Image src="https://static.vecteezy.com/system/resources/previews/006/892/625/non_2x/discord-logo-icon-editorial-free-vector.jpg" alt="discord_icon" width={20} height={20} className="rounded-full" />
                <span>Discord</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;

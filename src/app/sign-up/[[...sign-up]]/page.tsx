"use client";
import React, { useEffect, useState } from "react";

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import LoadingSpinner from "@/components/LoadingSpinner";

import { useSignUp, useSession } from "@clerk/nextjs";
import { OAuthStrategy } from "@clerk/types";

import { useRouter } from "next/navigation";
import Link from "next/link";

import { Eye, EyeOff } from "lucide-react";

const page = () => {
  const { signUp, isLoaded, setActive } = useSignUp();
  const { isSignedIn } = useSession();

  const [loading, setLoading] = useState(false);

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [username, setUsername] = useState("");
  const [emailAddress, setEmailAddress] = useState("");
  const [password, setPassword] = useState("");
  const [pendingVerification, setPendingVerification] = useState(false);
  const [verificationCode, setVerificationCode] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const router = useRouter();

  async function signUpWith(provider: OAuthStrategy) {
    setLoading(true);
    return signUp
      .authenticateWithRedirect({
        strategy: provider,
        redirectUrl: "/sign-up/sso-callback",
        redirectUrlComplete: "/",
      })
      .then((res) => {
        console.log(res);
      })
      .catch((err: any) => {
        console.log(err.errors);
        console.error(err, null, 2);
      });
  }

  async function submit(e: React.FormEvent) {
    setLoading(true);
    e.preventDefault();
    if (!isLoaded) return;

    try {
      await signUp.create({
        firstName,
        lastName,
        username,
        emailAddress,
        password,
      });

      await signUp.prepareEmailAddressVerification({
        strategy: "email_code",
      });

      setPendingVerification(true);
      setLoading(false);
    } catch (error: any) {
      setError(error.errors[0].message);
      setLoading(false);
    }
  }

  async function onVerify(e: React.FormEvent) {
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
      setLoading(false);
      console.log(JSON.stringify(error, null, 2));
      setError(error.errors[0].message);
    }
  }

  useEffect(() => {
    if (isLoaded && isSignedIn) {
      router.push("/dashboard");
    }
  }, [isLoaded, isSignedIn, router]);

  if (!isLoaded) {
    return <LoadingSpinner />;
  }

  return (
    <>
      {loading && <LoadingSpinner />}
      <main className="min-h-screen p-4 sm:p-8">
        <nav className="mb-4 sm:mb-8">
          <a href="/" className="hover:text-primary/80 flex items-center gap-2 text-sm sm:text-base">
            <span>←</span> Back to Home
          </a>
        </nav>
        <div className="flex items-center justify-center h-full">
          <Card className="w-[350px]">
            <CardHeader>
              <CardTitle>SignUp</CardTitle>
              <CardDescription>Collaborate, Create and Explore Stories Together</CardDescription>
            </CardHeader>
            <CardContent>
              {!pendingVerification ? (
                <form onSubmit={submit}>
                  <div className="grid w-full items-center gap-4 mb-4">
                    <div className="flex flex-col space-y-1.5">
                      <Label htmlFor="firstName">First Name</Label>
                      <Input id="firstName" placeholder="John" value={firstName} onChange={(e) => setFirstName(e.target.value)} />
                    </div>
                    <div className="flex flex-col space-y-1.5">
                      <Label htmlFor="lastName">Last Name</Label>
                      <Input id="lastName" placeholder="Doe" value={lastName} onChange={(e) => setLastName(e.target.value)} />
                    </div>
                    <div className="flex flex-col space-y-1.5">
                      <Label htmlFor="name">Username</Label>
                      <Input id="name" placeholder="taleplotter" value={username} onChange={(e) => setUsername(e.target.value)} />
                    </div>
                    <div className="flex flex-col space-y-1.5">
                      <Label htmlFor="email">Email</Label>
                      <Input type="email" id="email" placeholder="example@taleplotter.app" value={emailAddress} onChange={(e) => setEmailAddress(e.target.value)} />
                    </div>
                    <div className="flex flex-col space-y-1.5">
                      <Label htmlFor="password">Password</Label>

                      {showPassword ? (
                        <div className="relative">
                          <Input type="text" id="password" placeholder="taleplotterIsBest@123" value={password} onChange={(e) => setPassword(e.target.value)} />
                          <Button type="button" variant="ghost" size="icon" className="absolute right-0 top-1/2 -translate-y-1/2" onClick={() => setShowPassword(!showPassword)}>
                            <EyeOff className="h-4 w-4" />
                          </Button>
                        </div>
                      ) : (
                        <div className="relative">
                          <Input type="password" id="password" placeholder="taleplotterIsBest@123" value={password} onChange={(e) => setPassword(e.target.value)} />
                          <Button type="button" variant="ghost" size="icon" className="absolute right-0 top-1/2 -translate-y-1/2" onClick={() => setShowPassword(!showPassword)}>
                            <Eye className="h-4 w-4" />
                          </Button>
                        </div>
                      )}
                    </div>
                  </div>
                  {error && <p className="text-red-700 text-center text-sm my-2">{error}</p>}
                  <div className="flex justify-between items-center">
                    <Button>SignUp</Button>
                    <Link href="/forgot-password">
                      <Button variant="link">Forgot Password?</Button>
                    </Link>
                  </div>
                </form>
              ) : (
                <form onSubmit={onVerify}>
                  <div className="grid w-full items-center gap-4 mb-4">
                    <div className="flex flex-col space-y-1.5">
                      <Label htmlFor="code">Verification Code</Label>
                      <Input id="code" placeholder="Verification Code..." value={verificationCode} onChange={(e) => setVerificationCode(e.target.value)} />
                    </div>
                  </div>
                  <Button>Verify</Button>
                  {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
                </form>
              )}
            </CardContent>
            <CardFooter className="flex flex-col items-center">
              <div id="clerk-captcha" />
              <span className="text-sm">Or Sign Up with</span>
              <div className="flex mt-4 space-x-4">
                <Button variant="outline" onClick={() => signUpWith("oauth_google")}>
                  <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Google_%22G%22_logo.svg/768px-Google_%22G%22_logo.svg.png" alt="google_icon" width={20} height={20} /> Google
                </Button>
                <Button variant="outline" onClick={() => signUpWith("oauth_discord")}>
                  <img src="https://static.vecteezy.com/system/resources/previews/006/892/625/non_2x/discord-logo-icon-editorial-free-vector.jpg" alt="google_icon" width={20} height={20} className="rounded-full" />
                  Discord
                </Button>
              </div>
            </CardFooter>
          </Card>
        </div>
      </main>
    </>
  );
};

export default page;

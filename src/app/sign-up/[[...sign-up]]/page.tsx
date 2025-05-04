"use client";
import React, { useState, useEffect } from "react";
import { useSignUp, useSession } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Eye, EyeOff } from "lucide-react";

const Page = () => {
  const { isLoaded, signUp, setActive } = useSignUp();
  const { isSignedIn } = useSession();

  const [loading, setLoading] = useState(false);
  const [emailAddress, setEmailAddress] = useState("");
  const [password, setPassword] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [pendingVerification, setPendingVerification] = useState(false);
  const [verificationCode, setVerificationCode] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const router = useRouter();

  useEffect(() => {
    if (isLoaded && isSignedIn) {
      router.push("/dashboard");
    }
  }, [isLoaded, isSignedIn, router]);

  if (!isLoaded) {
    return <div>Loading...</div>;
  }

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isLoaded) return;
    setLoading(true);
    console.log({
      firstName,
      lastName,
      emailAddress,
      password,
    });

    try {
      await signUp.create({
        firstName,
        lastName,
        emailAddress,
        password,
      });

      await signUp.prepareEmailAddressVerification({ strategy: "email_code" });
      setPendingVerification(true);
    } catch (err: any) {
      setError(err.errors?.[0]?.message || err.message || "Sign up failed");
    } finally {
      setLoading(false);
    }
  };

  // Handle verification code submission
  const handleVerification = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const result = await signUp.attemptEmailAddressVerification({
        code: verificationCode,
      });
      if (result.status === "complete") {
        await setActive({ session: result.createdSessionId });
        router.push("/");
      } else {
        setError("Invalid verification code.");
      }
    } catch (err: any) {
      setError(err.errors?.[0]?.message || err.message || "Verification failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {loading && <div>Loading...</div>}
      <main className="min-h-screen p-4 sm:p-8 bg-accent/20">
        <nav className="mb-4 sm:mb-8">
          <Link href="/" className="hover:text-primary/80 flex items-center gap-2 text-sm sm:text-base">
            <span>←</span> Back to Home
          </Link>
        </nav>
        <div className="flex items-center justify-center h-full">
          <Card className="w-[350px]">
            <CardHeader>
              <CardTitle>SignUp</CardTitle>
              <CardDescription>Collaborate, Create and Explore Stories Together</CardDescription>
            </CardHeader>
            <CardContent>
              {!pendingVerification ? (
                <form onSubmit={handleSignUp}>
                  <div className="grid w-full items-center gap-4 mb-4">
                    <div className="flex flex-col space-y-1.5">
                      <Label htmlFor="firstName">First Name</Label>
                      <Input id="firstName" type="text" placeholder="John" value={firstName} onChange={(e) => setFirstName(e.target.value)} />
                    </div>
                    <div className="flex flex-col space-y-1.5">
                      <Label htmlFor="lastName">Last Name</Label>
                      <Input id="lastName" type="text" placeholder="Doe" value={lastName} onChange={(e) => setLastName(e.target.value)} />
                    </div>

                    <div className="flex flex-col space-y-1.5">
                      <Label htmlFor="email">Email</Label>
                      <Input id="email" type="email" placeholder="example@taleplotter.app" value={emailAddress} onChange={(e) => setEmailAddress(e.target.value)} />
                    </div>
                    <div className="flex flex-col space-y-1.5">
                      <Label htmlFor="password">Password</Label>
                      <div className="relative">
                        <Input id="password" type={showPassword ? "text" : "password"} placeholder="taleplotterIsBest@123" value={password} onChange={(e) => setPassword(e.target.value)} />
                        <Button type="button" variant="ghost" size="icon" className="absolute right-0 top-1/2 -translate-y-1/2" onClick={() => setShowPassword(!showPassword)} tabIndex={-1}>
                          {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </Button>
                      </div>
                    </div>
                  </div>
                  {error && <p className="text-red-700 text-center text-sm my-2">{error}</p>}
                  <div className="flex justify-between items-center">
                    <Button type="submit" disabled={loading}>
                      SignUp
                    </Button>
                    <Button variant="link" asChild>
                      <Link href="/sign-in">Already Signup?</Link>
                    </Button>
                  </div>
                </form>
              ) : (
                <form onSubmit={handleVerification}>
                  <div className="grid w-full items-center gap-4 mb-4">
                    <div className="flex flex-col space-y-1.5">
                      <Label htmlFor="code">Verification Code</Label>
                      <Input id="code" type="text" placeholder="Verification Code..." value={verificationCode} onChange={(e) => setVerificationCode(e.target.value)} />
                    </div>
                  </div>
                  <Button type="submit" disabled={loading}>
                    Verify
                  </Button>
                  {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
                </form>
              )}
            </CardContent>
            <CardFooter className="flex flex-col items-center">
              <div id="clerk-captcha" />
              <span className="text-sm">Or Sign Up with</span>
              <div className="flex mt-4 space-x-4">
                <Button
                  variant="outline"
                  type="button"
                  onClick={() =>
                    signUp.authenticateWithRedirect({
                      strategy: "oauth_google",
                      redirectUrl: "/sign-up/sso-callback",
                      redirectUrlComplete: "/",
                    })
                  }>
                  <Image src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Google_%22G%22_logo.svg/768px-Google_%22G%22_logo.svg.png" alt="google_icon" width={20} height={20} className="mr-2" />
                  Google
                </Button>
                <Button
                  variant="outline"
                  type="button"
                  onClick={() =>
                    signUp.authenticateWithRedirect({
                      strategy: "oauth_discord",
                      redirectUrl: "/sign-up/sso-callback",
                      redirectUrlComplete: "/",
                    })
                  }>
                  <Image src="https://static.vecteezy.com/system/resources/previews/006/892/625/non_2x/discord-logo-icon-editorial-free-vector.jpg" alt="discord_icon" width={20} height={20} className="rounded-full mr-2" />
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

export default Page;

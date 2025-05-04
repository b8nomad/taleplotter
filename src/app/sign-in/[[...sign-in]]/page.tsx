"use client";
import React, { useEffect, useState } from "react";

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import LoadingSpinner from "@/components/LoadingSpinner";

import { useSignIn, useSession } from "@clerk/nextjs";
import { OAuthStrategy } from "@clerk/types";

import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";

import { Eye, EyeOff } from "lucide-react";

const Page = () => {
  const { signIn, isLoaded, setActive } = useSignIn();
  const { isSignedIn } = useSession();

  const [loading, setLoading] = useState(false);

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const router = useRouter();

  type AuthErrorType = {
    code: string;
    message: string;
    longMessage?: string;
    meta?: Record<string, unknown>;
  };

  async function signInWith(provider: OAuthStrategy) {
    return signIn
      .authenticateWithRedirect({
        strategy: provider,
        redirectUrl: "/sign-in/sso-callback",
        redirectUrlComplete: "/",
      })
      .then((res) => {
        console.log(res);
      })
      .catch((err) => {
        console.log(err.errors);
        console.error(err, null, 2);
      });
  }

  async function submit(e: React.FormEvent) {
    setLoading(true);
    e.preventDefault();

    if (!isLoaded) return;

    try {
      const signInAttempt = await signIn.create({
        identifier: username,
        password,
      });

      if (signInAttempt.status === "complete") {
        await setActive({ session: signInAttempt.createdSessionId });
        alert("Logged In");
        router.push("/dashboard");
      } else {
        setError("Invalid Credentials");
      }

      setLoading(false);
    } catch (error) {
      const clerkError = error as AuthErrorType;
      setError(clerkError.message);
      setLoading(false);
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

  if (loading) return <LoadingSpinner />;

  return (
    <>
      {loading && <LoadingSpinner />}
      <main className="min-h-screen p-4 sm:p-8 bg-accent/20">
        <nav className="mb-4 sm:mb-8">
          <Link href="/" className="hover:text-primary/80 flex items-center gap-2 text-sm sm:text-base">
            <span>←</span> Back to Home
          </Link>
        </nav>
        <div className="flex items-center justify-center h-full">
          <Card className="w-[350px]">
            <CardHeader>
              <CardTitle>SignIn</CardTitle>
              <CardDescription>Collaborate, Create and Explore Stories Together</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={submit}>
                <div className="grid w-full items-center gap-4 mb-4">
                  <div className="flex flex-col space-y-1.5">
                    <Label htmlFor="username">Username</Label>
                    <Input type="username" id="username" placeholder="taleplotter" value={username} onChange={(e) => setUsername(e.target.value)} />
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
                  <Button>SignIn</Button>
                  <Button variant="link" asChild>
                    <Link href="/sign-up">Register Here</Link>
                  </Button>
                </div>
              </form>
            </CardContent>
            <CardFooter className="flex flex-col items-center">
              <div id="clerk-captcha" />
              <span className="text-sm">Or Sign In with</span>
              <div className="flex mt-4 space-x-4">
                <Button variant="outline" onClick={() => signInWith("oauth_google")}>
                  <Image src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Google_%22G%22_logo.svg/768px-Google_%22G%22_logo.svg.png" alt="google_icon" width={20} height={20} /> Google
                </Button>
                <Button variant="outline" onClick={() => signInWith("oauth_discord")}>
                  <Image src="https://static.vecteezy.com/system/resources/previews/006/892/625/non_2x/discord-logo-icon-editorial-free-vector.jpg" alt="google_icon" width={20} height={20} className="rounded-full" />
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

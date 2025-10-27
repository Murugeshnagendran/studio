import { ConnectAILogo } from "@/components/ConnectAILogo";
import Link from "next/link";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center bg-background p-4">
       <div className="w-full max-w-md">
        <div className="flex justify-center mb-6">
            <Link href="/" className="flex items-center gap-3">
                <ConnectAILogo className="w-10 h-10 text-primary"/>
                <h1 className="text-2xl font-headline font-bold">Connect AI</h1>
            </Link>
        </div>
        {children}
       </div>
    </main>
  );
}

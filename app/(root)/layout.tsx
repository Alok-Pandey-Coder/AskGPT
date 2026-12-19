import { onBoard } from "@/features/auth/action/onboard";
import { ChatShell } from "@/features/conversation/components/chat-shell";
import { auth } from "@clerk/nextjs/server";
import React, { Suspense } from "react";

async function AuthenticatedShell({
  children,
}: {
  children: React.ReactNode;
}) {
  await auth.protect();
  await onBoard();
  return <ChatShell>{children}</ChatShell>;
}

const RootGroupLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <Suspense fallback={<div className="min-h-svh w-full bg-background" />}>
      <AuthenticatedShell>{children}</AuthenticatedShell>
    </Suspense>
  );
};

export default RootGroupLayout;
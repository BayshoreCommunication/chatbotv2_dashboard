"use client";

import { verifyLeadEmailLinkAction } from "@/app/actions/lead-notifications";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { BiCheckCircle, BiEnvelope, BiLoaderAlt, BiXCircle } from "react-icons/bi";

type State = "loading" | "success" | "already" | "error" | "missing";

// Opened from the confirmation link in a "Confirm lead notifications" email.
// The person may have no account at all, so this page needs no sign-in.
export default function VerifyLeadEmailPage() {
  const searchParams = useSearchParams();
  const token = searchParams.get("token");

  const [state, setState] = useState<State>(token ? "loading" : "missing");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [email, setEmail] = useState<string | null>(null);
  const [company, setCompany] = useState<string | null>(null);

  useEffect(() => {
    if (!token) return;
    verifyLeadEmailLinkAction(token).then((res) => {
      if (res.ok && res.data) {
        setEmail(res.data.email);
        setCompany(res.data.company_name || null);
        setState(res.data.already_verified ? "already" : "success");
      } else {
        setErrorMsg(res.error ?? "Something went wrong.");
        setState("error");
      }
    });
  }, [token]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-10 text-center shadow-sm">
        {state === "loading" && (
          <>
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-gray-100">
              <BiLoaderAlt size={30} className="animate-spin text-gray-400" />
            </div>
            <h1 className="text-xl font-semibold text-gray-900">Confirming your email…</h1>
            <p className="mt-2 text-sm text-gray-500">Just a moment.</p>
          </>
        )}

        {(state === "success" || state === "already") && (
          <>
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-green-50">
              <BiCheckCircle size={36} className="text-green-500" />
            </div>
            <h1 className="text-xl font-semibold text-gray-900">Email successfully added</h1>
            <p className="mt-2 text-sm text-gray-500">
              {state === "already"
                ? "This email was already confirmed."
                : `From now on, new leads${company ? ` from ${company}` : ""} will be emailed to this address.`}
            </p>
            {email && (
              <div className="mt-5 flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-gray-50 px-4 py-3">
                <BiEnvelope size={15} className="shrink-0 text-gray-400" />
                <span className="text-sm font-medium text-gray-700 break-all">{email}</span>
              </div>
            )}
            <p className="mt-4 text-xs text-gray-400">You can close this page.</p>
          </>
        )}

        {state === "error" && (
          <>
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-red-50">
              <BiXCircle size={36} className="text-red-500" />
            </div>
            <h1 className="text-xl font-semibold text-gray-900">Couldn&apos;t confirm this email</h1>
            <p className="mt-2 text-sm text-gray-500">{errorMsg}</p>
            <p className="mt-1 text-xs text-gray-400">
              Ask the person who added you to send a new link.
            </p>
          </>
        )}

        {state === "missing" && (
          <>
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-yellow-50">
              <BiXCircle size={36} className="text-yellow-500" />
            </div>
            <h1 className="text-xl font-semibold text-gray-900">Invalid link</h1>
            <p className="mt-2 text-sm text-gray-500">
              This link is missing its confirmation code. Make sure you opened the full link
              from the email.
            </p>
          </>
        )}
      </div>
    </div>
  );
}

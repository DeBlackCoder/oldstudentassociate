'use client';

import Link from 'next/link';
import { X } from 'lucide-react';

interface ApplicationSubmissionNoticeProps {
  paymentVerificationPending?: boolean;
  onClose: () => void;
}

export default function ApplicationSubmissionNotice({
  paymentVerificationPending = false,
  onClose,
}: ApplicationSubmissionNoticeProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4 py-8" onClick={onClose}>
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="application-submitted-title"
        className="relative w-full max-w-md rounded-3xl bg-white p-7 shadow-2xl sm:p-8"
        onClick={event => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close application confirmation"
          className="absolute right-4 top-4 rounded-full p-2 text-neutral-500 hover:bg-neutral-100 hover:text-neutral-800"
        >
          <X className="h-5 w-5" />
        </button>
        <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
          <svg className="h-7 w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h2 id="application-submitted-title" className="text-xl font-bold text-[#121417]">
          Application submitted
        </h2>
        {paymentVerificationPending ? (
          <p className="mt-3 text-sm leading-6 text-neutral-600">
            Your application and in-person payment report have been sent. An administrator must confirm your payment before your application can be reviewed for approval. Check <strong>Registration payment</strong> in your dashboard for payment confirmation, then <strong>My Application</strong> for approval updates.
          </p>
        ) : (
          <p className="mt-3 text-sm leading-6 text-neutral-600">
            Your application is waiting for admin approval. Check the <strong>My Application</strong> section of your dashboard for status updates and confirmation.
          </p>
        )}
        <div className="mt-6 flex flex-col gap-3">
          <Link
            href="/members/dashboard?tab=application"
            className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#1a472a] px-5 py-3 text-sm font-semibold text-white hover:bg-[#2d5f3f]"
          >
            View My Application
          </Link>
          {paymentVerificationPending && (
            <Link
              href="/members/dashboard?tab=registration-payment"
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-[#1a472a] px-5 py-3 text-sm font-semibold text-[#1a472a] hover:bg-neutral-50"
            >
              Check Payment Confirmation
            </Link>
          )}
        </div>
      </section>
    </div>
  );
}

'use client';

import { useSearchParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function PaymentSuccessPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [countdown, setCountdown] = useState(10);

  const orderId = searchParams.get('orderId') || '';

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          router.push('/');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [router]);

  return (
    <div className="app-shell flex items-center justify-center px-4 py-10">
      <div className="card w-full max-w-md text-center">
        <div className="card-body">
        {/* Success Icon */}
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100">
          <svg className="h-9 w-9 text-emerald-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>

        {/* Success Message */}
        <h1 className="text-2xl font-semibold text-slate-950 mb-2">Paiement réussi</h1>
        <p className="text-slate-600 mb-6">
          Votre paiement a été traité avec succès. Votre demande de messe a été enregistrée.
        </p>

        {/* Order Details */}
        {orderId && (
          <div className="mb-6 rounded-xl border bg-slate-50/70 p-4">
            <p className="text-sm text-slate-600">
              <strong>Référence de paiement :</strong> {orderId}
            </p>
          </div>
        )}

        {/* Countdown */}
        <div className="badge-info mb-6">
          <p>
            Redirection automatique dans <span className="font-semibold">{countdown}</span> secondes…
          </p>
        </div>

        {/* Manual Redirect Button */}
        <button
          onClick={() => router.push('/')}
          className="btn-primary w-full"
        >
          Retour à l&apos;accueil
        </button>
      </div>
    </div>
    </div>
  );
}

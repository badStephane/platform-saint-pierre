'use client';

import { useSearchParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function PaymentErrorPage() {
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
        {/* Error Icon */}
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-red-100">
          <svg className="h-9 w-9 text-red-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </div>

        {/* Error Message */}
        <h1 className="text-2xl font-semibold text-slate-950 mb-2">Paiement échoué</h1>
        <p className="text-slate-600 mb-6">
          Une erreur est survenue lors du traitement de votre paiement. Votre demande de messe n&apos;a pas été enregistrée.
        </p>

        {/* Order Details */}
        {orderId && (
          <div className="mb-6 rounded-xl border bg-slate-50/70 p-4">
            <p className="text-sm text-slate-600">
              <strong>Référence de paiement :</strong> {orderId}
            </p>
          </div>
        )}

        {/* Help Text */}
        <div className="mb-6 rounded-xl border border-amber-200 bg-amber-50/70 p-4">
          <p className="text-amber-900/80 text-sm">
            Veuillez vérifier vos informations de paiement et réessayer. Si le problème persiste, contactez votre banque.
          </p>
        </div>

        {/* Countdown */}
        <div className="badge-info mb-6">
          <p>
            Redirection automatique dans <span className="font-semibold">{countdown}</span> secondes…
          </p>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">
          <button
            onClick={() => router.push('/')}
            className="btn-primary w-full"
          >
            Réessayer le paiement
          </button>
          
          <button
            onClick={() => router.push('/')}
            className="btn-secondary w-full"
          >
            Retour à l&apos;accueil
          </button>
        </div>
      </div>
    </div>
    </div>
  );
}

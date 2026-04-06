'use client';

import { useSearchParams } from 'next/navigation';
import { useState } from 'react';

export default function DemoNabooPayPage() {
  const searchParams = useSearchParams();
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState('');

  const orderId = searchParams.get('orderId') || '';
  const missingOrderId = !orderId;

  const handlePayment = async (method: 'success' | 'error') => {
    setIsProcessing(true);
    setError('');

    try {
      // Simulate processing delay
      await new Promise(resolve => setTimeout(resolve, 2000));

      if (method === 'success') {
        // Redirect to success page
        const successUrl = `${window.location.origin}/payment-success?orderId=${orderId}`;
        window.location.href = successUrl;
      } else {
        // Redirect to error page
        const errorUrl = `${window.location.origin}/payment-error?orderId=${orderId}`;
        window.location.href = errorUrl;
      }
    } catch {
      setError('Une erreur est survenue lors du traitement du paiement');
      setIsProcessing(false);
    }
  };

  if (missingOrderId) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="bg-white rounded-lg shadow-md p-6 max-w-md w-full">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-red-600 mb-4">Erreur</h1>
            <p className="text-gray-600">Order ID manquant</p>
            <button
              onClick={() => window.history.back()}
              className="mt-4 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700"
            >
              Retour
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-md mx-auto pt-12 pb-8 px-4">
        <div className="bg-white rounded-lg shadow-md p-6">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
              </svg>
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">NabooPay</h1>
            <p className="text-gray-600">Paiement sécurisé</p>
          </div>

          {/* Order Info */}
          <div className="bg-gray-50 rounded-lg p-4 mb-6">
            <h2 className="font-semibold text-gray-900 mb-2">Détails de la commande</h2>
            <div className="space-y-1 text-sm text-gray-600">
              <p><strong>Commande :</strong> {orderId}</p>
              <p><strong>Montant :</strong> 4 000 FCFA</p>
              <p><strong>Service :</strong> Demande de messe - Paroisse Saint-Pierre</p>
            </div>
          </div>

          {/* Payment Methods */}
          <div className="space-y-3 mb-6">
            <h3 className="font-semibold text-gray-900 mb-3">Choisissez le mode de paiement</h3>
            
            <button
              onClick={() => handlePayment('success')}
              disabled={isProcessing}
              className="w-full bg-green-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              {isProcessing ? 'Traitement...' : 'Simuler paiement réussi'}
            </button>

            <button
              onClick={() => handlePayment('error')}
              disabled={isProcessing}
              className="w-full bg-red-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
              {isProcessing ? 'Traitement...' : 'Simuler paiement échoué'}
            </button>
          </div>

          {/* Error Message */}
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4">
              {error}
            </div>
          )}

          {/* Footer */}
          <div className="text-center text-sm text-gray-500">
            <p>Ceci est une simulation de paiement pour démonstration</p>
            <p className="mt-1">En production, vous serez redirigé vers la vraie page NabooPay</p>
          </div>
        </div>
      </div>
    </div>
  );
}

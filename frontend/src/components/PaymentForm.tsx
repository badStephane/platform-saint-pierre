'use client';

import { useState } from 'react';

interface PaymentFormProps {
  paymentIntent: {
    checkout_url: string;
    order_id: string;
  };
  onCancel: () => void;
}

export default function PaymentForm({ paymentIntent, onCancel }: PaymentFormProps) {
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState('');

  const handlePayment = async () => {
    setIsProcessing(true);
    setError('');

    try {
      // Redirect to NabooPay checkout
      window.location.href = paymentIntent.checkout_url;
    } catch {
      setError('Une erreur est survenue lors de la redirection vers la page de paiement');
      setIsProcessing(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h3 className="text-lg font-semibold text-slate-950 mb-2">
          Paiement sécurisé
        </h3>
        <p className="text-slate-600">
          Vous allez être redirigé vers la page de paiement sécurisée de NabooPay
        </p>
      </div>

      <div className="badge-info">
        <p className="text-sm">
          <strong>Montant à payer :</strong> 4 000 FCFA
        </p>
        <p className="text-sm mt-1">
          <strong>Référence :</strong> {paymentIntent.order_id}
        </p>
      </div>
      
      {error && (
        <div className="alert-error">
          {error}
        </div>
      )}

      <div className="flex gap-4">
        <button
          type="button"
          onClick={onCancel}
          className="btn-secondary flex-1"
        >
          Annuler
        </button>
        
        <button
          type="button"
          onClick={handlePayment}
          disabled={isProcessing}
          className="btn-primary flex-1"
        >
          {isProcessing ? 'Redirection...' : 'Payer avec NabooPay'}
        </button>
      </div>

      <div className="text-center text-sm text-slate-500">
        <p>Powered by NabooPay</p>
        <p className="mt-1">Paiement 100% sécurisé</p>
      </div>
    </div>
  );
}

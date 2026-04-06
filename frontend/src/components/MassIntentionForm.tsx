'use client';

import { useState } from 'react';
import { CreateMassIntentionDto, MassIntention } from '@/types';
import { apiClient } from '@/lib/api';

interface MassIntentionFormProps {
  onSuccess: (intention: MassIntention, paymentIntent: { checkout_url: string; order_id: string }) => void;
}

export default function MassIntentionForm({ onSuccess }: MassIntentionFormProps) {
  const [formData, setFormData] = useState<CreateMassIntentionDto>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    intentionType: 'deceased',
    intentionNames: '',
    requestedDate: '',
    offeringAmount: 4000, // Montant fixe 4000 FCFA
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');

    try {
      const response = await apiClient.createMassIntention(formData);
      onSuccess(response.intention, response.paymentIntent);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Une erreur est survenue');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    
    setFormData(prev => ({
      ...prev,
      [name]: type === 'number' ? parseFloat(value) || 0 : value,
    }));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="firstName" className="block text-sm font-medium text-slate-700 mb-2">
            Prénom *
          </label>
          <input
            type="text"
            id="firstName"
            name="firstName"
            required
            value={formData.firstName}
            onChange={handleChange}
            className="input"
          />
        </div>
        
        <div>
          <label htmlFor="lastName" className="block text-sm font-medium text-slate-700 mb-2">
            Nom *
          </label>
          <input
            type="text"
            id="lastName"
            name="lastName"
            required
            value={formData.lastName}
            onChange={handleChange}
            className="input"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-2">
            Email *
          </label>
          <input
            type="email"
            id="email"
            name="email"
            required
            value={formData.email}
            onChange={handleChange}
            className="input"
          />
        </div>
        
        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-slate-700 mb-2">
            Téléphone *
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            required
            value={formData.phone}
            onChange={handleChange}
            className="input"
          />
        </div>
      </div>

      <div>
        <label htmlFor="intentionType" className="block text-sm font-medium text-slate-700 mb-2">
          Type d&apos;intention *
        </label>
        <select
          id="intentionType"
          name="intentionType"
          required
          value={formData.intentionType}
          onChange={handleChange}
          className="input"
        >
          <option value="deceased">Pour un défunt</option>
          <option value="thanksgiving">Action de grâce</option>
          <option value="sick">Pour un malade</option>
          <option value="other">Autre</option>
        </select>
      </div>

      <div>
        <label htmlFor="intentionNames" className="block text-sm font-medium text-slate-700 mb-2">
          Nom(s) concerné(s) *
        </label>
        <textarea
          id="intentionNames"
          name="intentionNames"
          required
          rows={3}
          value={formData.intentionNames}
          onChange={handleChange}
          className="input"
          placeholder="Ex: Jean Dupont, Marie Durand..."
        />
      </div>

      <div>
        <label htmlFor="requestedDate" className="block text-sm font-medium text-slate-700 mb-2">
          Date souhaitée (optionnel)
        </label>
        <input
          type="date"
          id="requestedDate"
          name="requestedDate"
          value={formData.requestedDate}
          onChange={handleChange}
          min={new Date().toISOString().split('T')[0]}
          className="input"
        />
        <p className="help">
          Laissez vide pour la prochaine messe disponible
        </p>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">
          Montant de l&apos;offrande
        </label>
        <div className="rounded-xl border bg-slate-50/70 px-4 py-3">
          <div className="flex justify-center">
            <span className="text-lg font-semibold text-slate-950">4 000 FCFA</span>
          </div>
        </div>
        <p className="help">
          L&apos;offrande est fixe et soutient la paroisse
        </p>
      </div>

      {error && (
        <div className="alert-error">
          {error}
        </div>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="btn-primary w-full"
      >
        {isSubmitting ? 'Traitement en cours...' : 'Payer 4000 FCFA'}
      </button>
    </form>
  );
}

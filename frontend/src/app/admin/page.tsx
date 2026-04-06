'use client';

import { useState, useEffect } from 'react';
import { MassIntention } from '@/types';
import { apiClient } from '@/lib/api';

export default function AdminDashboard() {
  const [intentions, setIntentions] = useState<MassIntention[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [token, setToken] = useState<string | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loginForm, setLoginForm] = useState({ email: '', password: '' });

  useEffect(() => {
    const storedToken = localStorage.getItem('adminToken');
    if (storedToken) {
      setToken(storedToken);
      setIsAuthenticated(true);
      fetchIntentions(storedToken);
    }
  }, []);

  const fetchIntentions = async (authToken: string) => {
    try {
      const data = await apiClient.getMassIntentions(authToken);
      setIntentions(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erreur lors du chargement');
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await apiClient.login(loginForm.email, loginForm.password);
      setToken(response.token);
      setIsAuthenticated(true);
      localStorage.setItem('adminToken', response.token);
      await fetchIntentions(response.token);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erreur de connexion');
      setIsAuthenticated(false);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    setToken(null);
    setIsAuthenticated(false);
    setIntentions([]);
  };

  const updateIntentionStatus = async (id: string, status: MassIntention['status']) => {
    if (!token) return;
    
    try {
      await apiClient.updateMassIntentionStatus(id, status, token);
      await fetchIntentions(token);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erreur lors de la mise à jour');
    }
  };

  const updateIntentionDate = async (id: string, requestedDate: string) => {
    if (!token) return;
    
    try {
      await apiClient.updateMassIntentionDate(id, requestedDate, token);
      await fetchIntentions(token);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erreur lors de la mise à jour');
    }
  };

  const getStatusColor = (status: MassIntention['status']) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'paid': return 'bg-blue-100 text-blue-800';
      case 'validated': return 'bg-purple-100 text-purple-800';
      case 'celebrated': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status: MassIntention['status']) => {
    switch (status) {
      case 'pending': return 'En attente';
      case 'paid': return 'Payé';
      case 'validated': return 'Validé';
      case 'celebrated': return 'Célébré';
      default: return status;
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="app-shell flex items-center justify-center px-4 py-10">
        <div className="card w-full max-w-md">
          <div className="card-body">
          <h2 className="text-2xl font-semibold text-slate-950 mb-6 text-center">
            Administration
          </h2>
          
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-2">
                Email
              </label>
              <input
                type="email"
                id="email"
                value={loginForm.email}
                onChange={(e) => setLoginForm(prev => ({ ...prev, email: e.target.value }))}
                className="input"
                required
              />
            </div>
            
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-slate-700 mb-2">
                Mot de passe
              </label>
              <input
                type="password"
                id="password"
                value={loginForm.password}
                onChange={(e) => setLoginForm(prev => ({ ...prev, password: e.target.value }))}
                className="input"
                required
              />
            </div>

            {error && (
              <div className="alert-error">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full py-3"
            >
              {loading ? 'Connexion...' : 'Se connecter'}
            </button>
          </form>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="app-shell">
      <header className="sticky top-0 z-10 border-b bg-white/70 backdrop-blur">
        <div className="mx-auto w-full max-w-7xl px-4 py-4 flex justify-between items-center">
          <div className="flex flex-col">
            <p className="text-xs font-medium tracking-wide text-slate-600">Administration</p>
            <h1 className="text-xl font-semibold text-slate-950">
            Tableau de bord - Administration
          </h1>
          </div>
          <button
            onClick={handleLogout}
            className="btn-secondary border-red-200 text-red-700 hover:bg-red-50"
          >
            Déconnexion
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {error && (
          <div className="alert-error mb-6">
            {error}
          </div>
        )}

        <div className="card">
          <div className="card-header">
            <h2 className="text-lg font-semibold text-slate-950">
              Demandes de messe ({intentions.length})
            </h2>
          </div>

          {loading ? (
            <div className="p-6 text-center text-slate-600">
              <p>Chargement…</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-slate-50/70">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                      Date
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                      Demandeur
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                      Intention
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                      Date souhaitée
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                      Offrande
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                      Statut
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y" style={{ borderColor: 'var(--border)' } as React.CSSProperties}>
                  {intentions.map((intention) => (
                    <tr key={intention.id}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-950">
                        {new Date(intention.createdAt).toLocaleDateString('fr-FR')}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-slate-950">
                          {intention.firstName} {intention.lastName}
                        </div>
                        <div className="text-sm text-slate-500">{intention.email}</div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm text-slate-950">{intention.intentionType}</div>
                        <div className="text-sm text-slate-500">{intention.intentionNames}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-950">
                        {intention.requestedDate ? (
                          <input
                            type="date"
                            value={new Date(intention.requestedDate).toISOString().split('T')[0]}
                            onChange={(e) => updateIntentionDate(intention.id, e.target.value)}
                            className="input px-2 py-1 text-xs"
                          />
                        ) : (
                          <button
                            onClick={() => {
                              const date = prompt('Entrez la date (YYYY-MM-DD):');
                              if (date) updateIntentionDate(intention.id, date);
                            }}
                            className="text-blue-700 hover:text-blue-900 underline underline-offset-4"
                          >
                            Définir
                          </button>
                        )}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-950">
                        {intention.offeringAmount}€
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(intention.status)}`}>
                          {getStatusText(intention.status)}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <select
                          value={intention.status}
                          onChange={(e) => updateIntentionStatus(intention.id, e.target.value as MassIntention['status'])}
                          className="input mr-2 px-2 py-1 text-xs"
                        >
                          <option value="pending">En attente</option>
                          <option value="paid">Payé</option>
                          <option value="validated">Validé</option>
                          <option value="celebrated">Célébré</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {intentions.length === 0 && (
                <div className="p-6 text-center text-slate-500">
                  Aucune demande de messe pour le moment
                </div>
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

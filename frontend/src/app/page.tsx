'use client';

import { useState } from 'react';
import MassIntentionForm from '@/components/MassIntentionForm';
import PaymentForm from '@/components/PaymentForm';
import { MassIntention } from '@/types';

export default function Home() {
  const [currentStep, setCurrentStep] = useState<'form' | 'payment' | 'success'>('form');
  const [intention, setIntention] = useState<MassIntention | null>(null);
  const [paymentIntent, setPaymentIntent] = useState<{ checkout_url: string; order_id: string } | null>(null);

  const handleFormSuccess = (intentionData: MassIntention, paymentIntentData: { checkout_url: string; order_id: string }) => {
    setIntention(intentionData);
    setPaymentIntent(paymentIntentData);
    setCurrentStep('payment');
  };

  const handlePaymentCancel = () => {
    setCurrentStep('form');
    setIntention(null);
    setPaymentIntent(null);
  };

  return (
    <div className="app-shell flex min-h-screen flex-col">
      <header className="border-b bg-gradient-warm/80 backdrop-blur">
        <div className="container-page flex items-center justify-between py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-sacred shadow-soft ornament-cross" />
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
                Paroisse Saint-Pierre
              </p>
              <p className="text-sm font-medium text-foreground">
                Plateforme de demandes de messe
              </p>
            </div>
          </div>
          <nav className="hidden gap-6 text-sm text-muted-foreground sm:flex">
            <button
              type="button"
              onClick={() =>
                document.getElementById('about-section')?.scrollIntoView({ behavior: 'smooth' })
              }
              className="hover:text-foreground"
            >
              À propos
            </button>
            <button
              type="button"
              onClick={() =>
                document.getElementById('demande-messe')?.scrollIntoView({ behavior: 'smooth' })
              }
              className="hover:text-foreground"
            >
              Demander une messe
            </button>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero */}
        <section className="container-page py-10 sm:py-14">
          <div className="grid gap-10 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] md:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground">
                Messe & intentions
              </p>
              <h1 className="mt-3 text-3xl sm:text-4xl md:text-5xl leading-tight">
                <span className="text-gradient-sacred">
                  Confier une intention de messe
                </span>
                <br />
                <span className="text-foreground">
                  en quelques instants.
                </span>
              </h1>
              <p className="mt-4 text-sm sm:text-base text-muted-foreground max-w-xl">
                Cette plateforme vous permet de déposer une intention (pour un défunt, un malade,
                une action de grâce…) et de régler l&apos;offrande en ligne, en lien direct avec
                la paroisse Saint-Pierre.
              </p>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
                <button
                  type="button"
                  onClick={() =>
                    document.getElementById('demande-messe')?.scrollIntoView({ behavior: 'smooth' })
                  }
                  className="btn-primary w-full sm:w-auto"
                >
                  Demander une messe
                </button>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <span className="inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                  <span>Processus sécurisé, suivi par l&apos;équipe paroissiale</span>
                </div>
              </div>
            </div>

            <div className="card shadow-elevated">
              <div className="card-body">
                <h2 className="text-lg">Offrande pour une messe</h2>
                <div className="mt-4 rounded-xl bg-secondary/60 p-4">
                  <p className="text-sm text-muted-foreground">
                    Montant de l&apos;offrande suggérée
                  </p>
                  <p className="mt-1 text-2xl font-semibold tracking-tight text-foreground">
                    4 000 FCFA
                  </p>
                  <p className="mt-3 text-xs text-muted-foreground">
                    Cette offrande soutient concrètement la vie de la paroisse et le ministère des
                    prêtres. Si vous avez des difficultés financières, n&apos;hésitez pas à
                    contacter le secrétariat.
                  </p>
                </div>
                <div className="mt-4 flex items-center gap-3 text-xs text-muted-foreground">
                  <div className="h-px flex-1 bg-gradient-to-r from-transparent via-amber-400 to-transparent" />
                  <span>✝</span>
                  <div className="h-px flex-1 bg-gradient-to-r from-transparent via-amber-400 to-transparent" />
                </div>
                <p className="mt-3 text-xs text-muted-foreground">
                  « Là où deux ou trois sont réunis en mon nom, je suis là, au milieu d&apos;eux. »
                  (Mt 18,20)
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* À propos */}
        <section
          id="about-section"
          className="container-page pb-12 sm:pb-16"
        >
          <div className="card">
            <div className="card-body grid gap-6 md:grid-cols-2">
              <div>
                <h2 className="text-2xl">Qu&apos;est-ce qu&apos;une intention de messe ?</h2>
                <p className="mt-3 text-sm text-muted-foreground">
                  Demander une messe, c&apos;est confier au Seigneur une personne, une situation,
                  une action de grâce. Le prêtre célèbre alors la messe à cette intention
                  particulière.
                </p>
              </div>
              <div className="space-y-2 text-sm text-muted-foreground">
                <p>
                  <strong>Pour un défunt :</strong> prier pour le repos de son âme.
                </p>
                <p>
                  <strong>Pour un malade :</strong> confier sa santé et sa paix.
                </p>
                <p>
                  <strong>Action de grâce :</strong> rendre grâce pour un événement, une grâce
                  reçue, un anniversaire, etc.
                </p>
                <p className="mt-3">
                  Votre intention est transmise à la paroisse et intégrée dans la célébration
                  d&apos;une messe à la date souhaitée, dans la mesure du possible.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Formulaire / étapes */}
        <section
          id="demande-messe"
          className="container-page pb-16"
        >
          {currentStep === 'form' && (
            <section className="card">
              <div className="card-header">
                <h2 className="text-lg">
                  Formulaire de demande de messe
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Renseignez les informations ci-dessous, puis vous serez redirigé vers la
                  plateforme de paiement sécurisée.
                </p>
              </div>
              <div className="card-body">
                <div className="badge-info mb-6">
                  <p>
                    <strong>Important :</strong> l&apos;offrande de <strong>4 000 FCFA</strong>{' '}
                    soutient la paroisse et contribue à la mission pastorale.
                  </p>
                </div>

                <MassIntentionForm onSuccess={handleFormSuccess} />
              </div>
            </section>
          )}

          {currentStep === 'payment' && paymentIntent && (
            <section className="card mt-8">
              <div className="card-header">
                <h2 className="text-lg">
                  Finaliser votre demande
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Vérifiez le récapitulatif, puis procédez au paiement.
                </p>
              </div>
              <div className="card-body">
                <div className="mb-6 rounded-xl border bg-secondary/60 p-4">
                  <h3 className="text-sm font-semibold text-foreground mb-2">
                    Récapitulatif de votre intention
                  </h3>
                  {intention && (
                    <div className="space-y-1 text-sm text-muted-foreground">
                      <p><strong>Demandeur :</strong> {intention.firstName} {intention.lastName}</p>
                      <p><strong>Type d&apos;intention :</strong> {intention.intentionType}</p>
                      <p><strong>Nom(s) concerné(s) :</strong> {intention.intentionNames}</p>
                      {intention.requestedDate && (
                        <p><strong>Date souhaitée :</strong> {new Date(intention.requestedDate).toLocaleDateString('fr-FR')}</p>
                      )}
                      <p><strong>Offrande :</strong> 4 000 FCFA</p>
                    </div>
                  )}
                </div>

                <PaymentForm
                  paymentIntent={paymentIntent}
                  onCancel={handlePaymentCancel}
                />
              </div>
            </section>
          )}

          {currentStep === 'success' && (
            <section className="card mt-8 text-center">
              <div className="card-body">
                <div className="mb-6">
                  <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100">
                    <svg className="h-7 w-7 text-emerald-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h2 className="text-2xl mb-2">
                    Merci, votre demande est enregistrée
                  </h2>
                  <p className="text-sm text-muted-foreground mb-6">
                    Votre demande de messe a été enregistrée et le paiement a été accepté.
                    Un email de confirmation vous sera envoyé.
                  </p>
                  {intention && (
                    <div className="mx-auto max-w-md rounded-xl border bg-secondary/60 p-4 text-left">
                      <h3 className="text-sm font-semibold text-foreground mb-2">Détails de votre demande</h3>
                      <div className="space-y-1 text-sm text-muted-foreground">
                        <p><strong>Référence :</strong> {intention.id.substring(0, 8)}</p>
                        <p><strong>Demandeur :</strong> {intention.firstName} {intention.lastName}</p>
                        <p><strong>Type d&apos;intention :</strong> {intention.intentionType}</p>
                        <p><strong>Nom(s) concerné(s) :</strong> {intention.intentionNames}</p>
                        {intention.requestedDate && (
                          <p><strong>Date souhaitée :</strong> {new Date(intention.requestedDate).toLocaleDateString('fr-FR')}</p>
                        )}
                        <p><strong>Statut :</strong> {intention.status === 'paid' ? 'Payé' : 'En attente'}</p>
                      </div>
                    </div>
                  )}
                </div>

                <button
                  onClick={() => {
                    setCurrentStep('form');
                    setIntention(null);
                    setPaymentIntent(null);
                  }}
                  className="btn-primary w-full sm:w-auto px-6"
                >
                  Faire une nouvelle demande
                </button>
              </div>
            </section>
          )}
        </section>
      </main>

      <footer className="mt-auto border-t bg-secondary/60">
        <div className="container-page py-6 text-center text-xs sm:text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Paroisse Saint-Pierre. Tous droits réservés.</p>
        </div>
      </footer>
    </div>
  );
}

# Configuration Supabase pour la Platform Saint-Pierre

## Étapes de configuration

### 1. Créer un projet Supabase

1. Allez sur [https://supabase.com](https://supabase.com)
2. Créez un nouveau projet
3. Choisissez une région proche de vos utilisateurs
4. Notez votre URL de projet et votre clé anon

### 2. Configurer les variables d'environnement

Dans le fichier `.env` du backend, remplacez les valeurs suivantes :

```env
# Supabase configuration
SUPABASE_URL=https://votre-projet-id.supabase.co
SUPABASE_ANON_KEY=votre-clé-anon-supabase
```

### 3. Exécuter le schéma SQL

1. Allez dans le dashboard Supabase
2. Cliquez sur "SQL Editor"
3. Copiez et collez le contenu du fichier `supabase-schema.sql`
4. Exécutez le script SQL

### 4. Créer un utilisateur admin

Le schéma inclut un utilisateur admin par défaut :
- Email: `admin@saint-pierre.org`
- Mot de passe: `admin123`

**Important**: Changez ce mot de passe en production !

### 5. Configurer Row Level Security (RLS)

Le schéma inclut des politiques RLS de base. Pour la production :

1. **Restreindre l'accès public** :
   - Modifiez les politiques pour n'autoriser que les utilisateurs authentifiés
   - Créez des politiques plus spécifiques selon vos besoins

2. **Exemple de politique restreinte** :
```sql
-- Remplacer la politique publique par une politique restreinte
DROP POLICY "Public read access to mass intentions" ON mass_intentions;
CREATE POLICY "Users can read their own intentions" ON mass_intentions
    FOR SELECT USING (auth.uid()::text = email::text);
```

### 6. Tester la connexion

Redémarrez le backend et testez l'API :

```bash
curl -X POST http://localhost:3001/api/mass-intentions \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "Jean",
    "lastName": "Dupont", 
    "email": "jean@example.com",
    "phone": "123456789",
    "intentionType": "deceased",
    "intentionNames": "Marie Dupont",
    "offeringAmount": 4000
  }'
```

### 7. Vérifier les données dans Supabase

1. Allez dans le dashboard Supabase
2. Cliquez sur "Table Editor"
3. Vérifiez que les données apparaissent dans les tables :
   - `mass_intentions`
   - `payments`

## Structure des tables

### mass_intentions
- `id`: UUID (primary key)
- `first_name`: Prénom de la personne
- `last_name`: Nom de famille
- `email`: Email de contact
- `phone`: Téléphone
- `intention_type`: Type d'intention (deceased, thanksgiving, sick, other)
- `intention_names`: Noms pour l'intention
- `requested_date`: Date souhaitée (optionnel)
- `offering_amount`: Montant de l'offrande
- `status`: Statut (pending, paid, validated, celebrated)
- `payment_id`: Référence au paiement
- `created_at`: Date de création
- `updated_at`: Date de mise à jour

### payments
- `id`: UUID (primary key)
- `mass_intention_id`: Référence à l'intention
- `stripe_payment_intent_id`: ID Stripe (optionnel)
- `naboo_pay_order_id`: ID NabooPay (optionnel)
- `amount`: Montant du paiement
- `status`: Statut (pending, succeeded, failed)
- `created_at`: Date de création
- `updated_at`: Date de mise à jour

### admins
- `id`: UUID (primary key)
- `username`: Nom d'utilisateur
- `email`: Email
- `password_hash`: Mot de passe hashé
- `created_at`: Date de création
- `updated_at`: Date de mise à jour

## Sécurité en production

1. **Désactivez l'accès public** aux tables sensibles
2. **Utilisez l'authentification Supabase** pour sécuriser l'accès
3. **Configurez des politiques RLS** appropriées
4. **Utilisez des clés service** pour les opérations serveur
5. **Activez les logs** pour surveiller l'activité

## Dépannage

### Erreur de connexion
- Vérifiez que l'URL et la clé anon sont correctes
- Assurez-vous que le projet Supabase est actif

### Erreur de permission
- Vérifiez les politiques RLS
- Assurez-vous que les tables existent

### Performance
- Ajoutez des index sur les colonnes fréquemment interrogées
- Utilisez les fonctions d'optimisation de Supabase

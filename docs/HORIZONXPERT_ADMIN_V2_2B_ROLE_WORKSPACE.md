# V2.2B — Role-aware Workspace

La V2.2B fait passer le shell V2.2A d'une navigation essentiellement commune à un espace de travail composé selon les rôles et les permissions effectives du compte.

## Principes

1. `hx_my_admin_capabilities()` est interrogée en parallèle avec le profil utilisateur.
2. Les permissions globales confirmées déterminent l'accès aux sections de l'administration.
3. Le rôle historique sert uniquement de repli si l'API de capacités n'est pas disponible.
4. Les rôles connus déterminent les familles d'outils et les cartes de workspace.
5. Plusieurs rôles connus sont combinés sans élargir les permissions globales.
6. Les espaces non implémentés restent non interactifs et portent un statut explicite.

## Profils couverts

- Super administrateur
- Administrateur général
- Administrateur financier
- Administrateur projets
- Relations investisseurs
- Communication
- Marketing
- Traduction
- Administration technique
- Auditeur

## Limites de cette étape

Les écrans métier Commerce, CRM, Finance, Marketing, IA et Intégrations ne sont pas créés par cette étape. Le patch prépare leur découverte et leur visibilité différenciée. Les permissions par périmètre géographique et par projet nécessitent une phase ultérieure avec vérification explicite des scopes et tests RLS.

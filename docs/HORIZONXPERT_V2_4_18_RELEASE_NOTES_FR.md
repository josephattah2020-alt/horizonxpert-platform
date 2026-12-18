# HORIZONXPERT V2.4.18 — Portail des écosystèmes numériques

## Objectif

Faire évoluer le portail public d'une présentation institutionnelle principalement éditoriale vers une porte d'entrée claire sur l'entreprise multisectorielle, ses activités commerciales et de services, ses plateformes indépendantes et ses 19 domaines fonctionnels.

## Modifications

- Nouvelle page `/ecosystems` présentant HORIZONXPERT, EQUIPMALL et NENYO.
- Répertoire réutilisable des écosystèmes, avec statuts et liens distincts.
- EQUIPMALL conserve son lien externe et son autonomie.
- NENYO est présenté comme un dossier en structuration, sans inventer un site public ou des capacités opérationnelles.
- Accueil réorganisé : commerce et services multisectoriels, écosystèmes, six pôles, 19 modules, partenariats à mobiliser.
- Le long bloc du fondateur est retiré de l'accueil et devient un encart court dans « Le groupe ».
- Navigation et recherche publique permettent de découvrir le répertoire des écosystèmes et le catalogue des 19 modules.
- Palette alignée sur le bleu nuit `#071b5a`, le bleu `#0750b7`, l'orange `#e8750a` et l'accent `#f59e0b`.

## Sécurité et données

- Aucune migration SQL ajoutée.
- Aucune modification RBAC, RLS, intégration, secret, compte, statut de module ou dépendance.
- Le répertoire public est configuré dans le code pour cette version. Il n'est pas encore alimenté par le registre privé `hx_ecosystems`.
- Les logos de partenaires et campagnes publicitaires ne sont pas simulés. Ils seront ajoutés après réception et validation de véritables éléments et autorisations.

## Limites

La page `/ecosystems` constitue une première couche de découverte. Le registre public dynamique, la gestion des domaines/sous-domaines, le SSO et les API communes nécessitent une phase d'audit Supabase et une conception de sécurité distincte.

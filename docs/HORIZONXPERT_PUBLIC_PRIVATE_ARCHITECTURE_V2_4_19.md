# HORIZONXPERT — Architecture public / interne V2.4.19

## 1. Principe directeur

HORIZONXPERT est une entreprise de commerce et de services multisectoriels qui développe un portail central et un portefeuille d’écosystèmes numériques. Le site public présente les activités, offres, services, projets, plateformes et parcours destinés aux visiteurs. L’administration pilote les données, les processus, les permissions, les intégrations et les opérations.

Les 19 modules sont une couche de gouvernance et d’exploitation. Ils ne constituent pas les 19 produits publics de l’entreprise.

## 2. Espace public

Le public peut découvrir :

- l’identité institutionnelle et la situation de l’entreprise ;
- les six pôles d’activité ;
- le catalogue des offres et services ;
- les plateformes et projets distincts ;
- les demandes de devis, d’information et de partenariat ;
- les actualités, bannières, campagnes et partenaires confirmés ;
- les espaces clients ou fournisseurs lorsqu’ils seront réellement opérationnels.

Les offres initiales sont marquées « En préparation ». Une fiche publique ne signifie pas que l’activité est déjà ouverte, qu’un stock existe ou qu’un contrat est signé.

## 3. Écosystèmes et autonomie

- **HORIZONXPERT** : entreprise centrale et portail institutionnel/commercial.
- **EQUIPMALL** : marketplace multisectorielle indépendante, avec identité, infrastructure, administration et finances distinctes.
- **NENYO** : projet/écosystème indépendant en structuration, avec la même séparation d’identité, d’administration, d’infrastructure et de finances.

Le portail central peut présenter des liens et des intégrations autorisées. Il ne fusionne pas les bases de données, les comptes financiers ou les administrations des entités indépendantes.

## 4. Espace interne

Les 19 modules restent dans le Control Center : gouvernance, CRM, projets, achats, opérations, finance, communication, médias, IA, intégrations, sécurité, CMS et autres fonctions de pilotage.

Le CMS des modules reste disponible aux administrateurs autorisés. Ses dossiers, KPI, médias, graphiques, FAQ et révisions ne sont plus publiés sur le site public. L’aperçu est privé.

## 5. CMS public

La table `hx_public_content_items` gère cinq types de contenu :

- `service` : offres et services publics ;
- `banner` : mises en avant du portail ;
- `announcement` : actualités et annonces ;
- `partner` : partenaires confirmés ;
- `campaign` : campagnes publicitaires réelles.

Chaque contenu possède un statut `draft`, `published` ou `archived`, un ordre d’affichage, des traductions FR/EN, une image, un lien cible et des métadonnées.

Les contenus partenaires et campagnes ne sont affichés que lorsqu’ils sont réellement créés et publiés. Aucun logo, annonceur ou partenariat fictif n’est préchargé.

## 6. Séparation des médias

- `hx-module-media` : bucket privé pour les médias du CMS interne.
- `hx-public-media` : bucket public pour les images expressément destinées au site public.

Ne jamais téléverser de document confidentiel, contrat, pièce d’identité ou dossier financier dans `hx-public-media`.

## 7. Frontières de sécurité

- Les visiteurs anonymes ne peuvent lire que les contenus publics publiés.
- Les utilisateurs autorisés par `content.manage` ou Super Admin peuvent administrer le CMS public.
- Les données du CMS des modules ne sont plus lisibles par `anon`.
- Le registre des modules, leurs statuts, leurs dépendances, les politiques RBAC/RLS et les intégrations ne sont pas réinitialisés par cette version.

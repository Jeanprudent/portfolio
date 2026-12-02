-- =============================================================================
-- 010 — Titre SEO des articles (balise <title> distincte du H1)
-- À exécuter dans le SQL Editor Supabase APRÈS 009_local_villes.sql.
--
-- Problème corrigé :
--   Le titre de l'article sert à la fois de H1 (gros titre affiché) ET de
--   balise <title>. Avec le gabarit « %s | Jean Prudent » (+15 caractères),
--   plusieurs articles dépassaient 70 caractères dans <title> et se faisaient
--   tronquer par Google.
--
--   `seo_title` porte désormais un titre court, optimisé pour les résultats de
--   recherche. Quand il est renseigné, il alimente la balise <title> ; sinon,
--   on retombe sur `title`. Le H1 affiché reste toujours `title`.
--
-- Contrainte de longueur : viser ≤ 55 caractères (le gabarit ajoute
--   « | Jean Prudent » = 15 → total ≤ 70).
--
-- Reprise de l'existant : on renseigne ci-dessous les 5 articles en ligne dont
--   le <title> dépassait 70 caractères. Les autres restent à NULL (leur `title`
--   tient déjà sous la limite).
--
-- Ce script est ré-exécutable sans risque.
-- =============================================================================

alter table blog_posts
  add column if not exists seo_title text;

comment on column blog_posts.seo_title is
  'Titre court pour la balise <title> (<= 55 car., le gabarit ajoute " | Jean Prudent"). NULL => on retombe sur title. N affecte pas le H1 affiche.';

-- Titres SEO des articles trop longs (renseignés par slug, ré-exécutable).
update blog_posts set seo_title = 'Migrer son site web sans perdre son référencement'
  where slug = 'changer-site-web-sans-perte-trafic';

update blog_posts set seo_title = 'SEO vs GEO : vos données avant les mots-clés'
  where slug = 'ia-image-marque-incoherente';

update blog_posts set seo_title = 'Site web lent : combien de clients perdez-vous ?'
  where slug = 'vitesse-site-web-performance';

update blog_posts set seo_title = '« AI Slop » : le contenu IA qui nuit à votre PME'
  where slug = 'contenu-ia-nuit-votre-pme';

update blog_posts set seo_title = 'Search Console + IA : vos ventes au Bénin'
  where slug = 'google-ia-ventes-pme';

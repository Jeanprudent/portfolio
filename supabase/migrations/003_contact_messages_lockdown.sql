-- =============================================================================
-- 003 — Verrouillage de contact_messages
-- À exécuter dans le SQL Editor Supabase APRÈS 002_security_hardening.sql.
--
-- Contexte : le formulaire de contact du site envoie un email via Resend
-- (app/api/contact) et n'écrit PAS dans contact_messages. Aucun code de l'app
-- ne lit ni n'écrit cette table. Or la migration 001 laissait `anon` l'insérer
-- librement (grant insert + policy "Anyone can send message" with check true).
--
-- Conséquence : un tiers muni de la clé anon publique (présente dans le bundle
-- navigateur, donc connue de tous) pouvait POSTer directement sur l'API REST
-- Supabase et insérer des lignes arbitraires à volonté — en contournant le
-- honeypot, le rate-limit et la validation du formulaire. Surface d'attaque
-- sans aucun usage légitime : on la ferme.
--
-- Réécriture seulement de ce qui doit l'être ; entièrement ré-exécutable.
-- =============================================================================

-- Retire le droit d'insertion publique et la policy permissive qui l'accompagne.
revoke insert on contact_messages from anon;
drop policy if exists "Anyone can send message" on contact_messages;

-- La lecture/màj restent réservées à l'admin (policies "Admin ..." de 002),
-- et le RLS reste actif : la table n'est plus accessible par personne via
-- l'API publique. Si un jour le formulaire doit persister les messages, le
-- faire passer par une route serveur avec la clé service_role (comme le
-- webhook blog), jamais en rouvrant l'insertion à anon.

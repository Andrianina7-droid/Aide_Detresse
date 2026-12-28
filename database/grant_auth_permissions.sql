-- À exécuter sur la base assistance_4x4 avec le propriétaire PostgreSQL
-- ou un rôle administrateur.
-- Le rôle applicatif assistance_user a uniquement besoin de lire et créer
-- des comptes pour les routes d'authentification.

GRANT USAGE ON SCHEMA public TO assistance_user;
GRANT SELECT, INSERT ON TABLE public.users TO assistance_user;
GRANT USAGE, SELECT ON SEQUENCE public.users_id_seq TO assistance_user;

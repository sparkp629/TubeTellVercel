-- Migration : schéma complet de la table 'leads'
-- À exécuter dans l'éditeur SQL de votre projet Supabase:
--   https://supabase.com/dashboard/project/rnytlkrizinddywlcqyb/sql
--
-- La table 'leads' existait déjà avec uniquement une colonne 'id'.
-- Cette migration ajoute toutes les colonnes nécessaires à la waitlist.

-- Colonnes principales
ALTER TABLE leads
ADD COLUMN IF NOT EXISTS email TEXT;

ALTER TABLE leads
ALTER COLUMN email SET NOT NULL;

ALTER TABLE leads
ADD COLUMN IF NOT EXISTS status TEXT DEFAULT 'pending';

ALTER TABLE leads
ADD COLUMN IF NOT EXISTS confirmation_token UUID;

ALTER TABLE leads
ADD COLUMN IF NOT EXISTS confirmed_at TIMESTAMPTZ;

ALTER TABLE leads
ADD COLUMN IF NOT EXISTS unsubscribed_at TIMESTAMPTZ;

-- Colonnes de suivi
ALTER TABLE leads
ADD COLUMN IF NOT EXISTS created_at TIMESTAMPTZ DEFAULT NOW();

ALTER TABLE leads
ADD COLUMN IF NOT EXISTS updated_at TIMESTAMPTZ DEFAULT NOW();

-- Contraintes
ALTER TABLE leads
ADD CONSTRAINT leads_email_unique UNIQUE (email);

-- Index pour performance
CREATE INDEX IF NOT EXISTS idx_leads_email ON leads(email);
CREATE INDEX IF NOT EXISTS idx_leads_confirmation_token ON leads(confirmation_token);

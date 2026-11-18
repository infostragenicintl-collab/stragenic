-- Operational hardening for the two public intake tables.
--
-- The original migration created good tables but nothing to triage with: `status`
-- only existed on appointments, neither table had an updated_at, and there were no
-- indexes for the queries a coordinator actually runs (open items, newest first,
-- or everything booked for a given day). It also let a row be written with
-- consent = false, which for medical intake is not a state the clinic may hold.

-- ---------------------------------------------------------------- contact ------
ALTER TABLE public.contact_enquiries
  ADD COLUMN IF NOT EXISTS status text NOT NULL DEFAULT 'new',
  ADD COLUMN IF NOT EXISTS updated_at timestamptz NOT NULL DEFAULT now();

-- Consent is the lawful basis for holding the enquiry at all, so it cannot be
-- optional at the storage layer either.
ALTER TABLE public.contact_enquiries
  ADD CONSTRAINT contact_enquiries_consent_granted CHECK (consent IS NOT DISTINCT FROM true);

ALTER TABLE public.contact_enquiries
  ADD CONSTRAINT contact_enquiries_status_known
  CHECK (status IN ('new', 'triaged', 'contacted', 'closed', 'spam'));

CREATE INDEX IF NOT EXISTS contact_enquiries_status_created_idx
  ON public.contact_enquiries (status, created_at DESC);

CREATE INDEX IF NOT EXISTS contact_enquiries_phone_idx
  ON public.contact_enquiries (phone);

-- -------------------------------------------------------------- appointments --
ALTER TABLE public.appointment_requests
  ADD COLUMN IF NOT EXISTS updated_at timestamptz NOT NULL DEFAULT now();

ALTER TABLE public.appointment_requests
  ADD CONSTRAINT appointment_requests_consent_granted
  CHECK (consent IS NOT DISTINCT FROM true);

ALTER TABLE public.appointment_requests
  ADD CONSTRAINT appointment_requests_status_known
  CHECK (status IN ('new', 'confirmed', 'visited', 'cancelled', 'no_show', 'spam'));

-- A coordinator's two real queries: the day board, and the unworked queue.
CREATE INDEX IF NOT EXISTS appointment_requests_preferred_date_idx
  ON public.appointment_requests (preferred_date, status);

CREATE INDEX IF NOT EXISTS appointment_requests_status_created_idx
  ON public.appointment_requests (status, created_at DESC);

CREATE INDEX IF NOT EXISTS appointment_requests_phone_idx
  ON public.appointment_requests (phone);

-- Keep updated_at honest without asking every writer to remember it.
CREATE OR REPLACE FUNCTION public.touch_updated_at()
RETURNS trigger
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS contact_enquiries_touch_updated_at ON public.contact_enquiries;
CREATE TRIGGER contact_enquiries_touch_updated_at
  BEFORE UPDATE ON public.contact_enquiries
  FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at();

DROP TRIGGER IF EXISTS appointment_requests_touch_updated_at ON public.appointment_requests;
CREATE TRIGGER appointment_requests_touch_updated_at
  BEFORE UPDATE ON public.appointment_requests
  FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at();

-- Row Level Security stays enabled with no policies: only service_role (the
-- server-side proxy in src/lib/booking.server.ts) can reach these tables, and the
-- anon/authenticated roles have no SELECT, INSERT or UPDATE path at all.

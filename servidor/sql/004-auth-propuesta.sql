-- Solo desarrollo: almacena el último paso TOTP aceptado para impedir reutilización.
ALTER TABLE movein.usuario ADD COLUMN totp_ultimo_paso bigint;

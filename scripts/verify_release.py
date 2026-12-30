"""Controlli aggiuntivi dopo apksigner verify. Blocca firme diverse."""
from pathlib import Path
import os, re, subprocess, sys
from apk_cert import certs

EXPECTED_CERT = "8fad025bb03ac4fd041324857ce9ddedea36ea35ed4092da74ae59b29fd0b261"
PACKAGE = "it.ricettivita.napoli.prontuario"
apk, aapt, cert_file = sys.argv[1:]
certs_text = Path(cert_file).read_text()
signers = re.findall(r"(?:Signer #\d+|V\d+(?:\.\d+)? Signer:) certificate SHA-256 digest: ([0-9a-fA-F]{64})", certs_text)
if set(s.lower() for s in signers) != {EXPECTED_CERT}:
    raise SystemExit("Firmatario inatteso: serve una migrazione esplicita, non pubblicare.")
if certs(Path(apk).read_bytes()) != [EXPECTED_CERT]:
    raise SystemExit("Certificato APK inatteso")
badging = subprocess.check_output([aapt, "dump", "badging", apk], text=True)
line = next((x for x in badging.splitlines() if x.startswith("package:")), "")
attrs = dict(re.findall(r"(\w+)='([^']*)'", line))
if (attrs.get("name") != PACKAGE or attrs.get("versionCode") != os.environ["EXPECTED_CODE"]
        or attrs.get("versionName") != os.environ["EXPECTED_VERSION"]):
    raise SystemExit("Identità o versione APK non corrispondente")
print("Firma e identità Android verificate")

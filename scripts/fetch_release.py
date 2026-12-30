"""Scarica solo l'APK pubblicato, verificando nome, dimensione e SHA-256."""
from pathlib import Path
from urllib.request import urlopen
from urllib.parse import urlsplit
import hashlib, json, os, re, sys

BASE = "https://prontuario-ricettivita-napoli.teal-vale-9285.chatgpt.site"
LIMIT = 100 * 1024 * 1024
def fetch(path, limit):
    with urlopen(BASE + path, timeout=90) as r:
        if urlsplit(r.url).netloc != urlsplit(BASE).netloc:
            raise ValueError("Origine inattesa")
        data = r.read(limit + 1)
    if len(data) > limit:
        raise ValueError("File troppo grande")
    return data

feed = json.loads(fetch("/android/latest.json", 8192))
code, version, name, digest = (feed[k] for k in ("versionCode", "versionName", "file", "sha256"))
if not (type(code) is int and code > 0 and re.fullmatch(r"\d{1,3}\.\d{1,3}\.\d{1,3}", version)
        and name == f"Prontuario_Ricettivita_Napoli_v{version}.apk"
        and re.fullmatch(r"[a-f0-9]{64}", digest)):
    raise ValueError("Feed non valido")
data = fetch("/android/" + name, LIMIT)
if hashlib.sha256(data).hexdigest() != digest:
    raise ValueError("SHA-256 APK non corrispondente")
Path(sys.argv[1]).write_bytes(data)
if os.environ.get("GITHUB_OUTPUT"):
    with open(os.environ["GITHUB_OUTPUT"], "a") as out:
        out.write(f"version={version}\ncode={code}\nsha256={digest}\n")
print("APK pubblico verificato:", version, digest)

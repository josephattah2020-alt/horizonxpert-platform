import base64, json, os, secrets, urllib.request, urllib.error, uuid
from pathlib import Path

REF = "wcwpvfizxzrbsydmqhhc"
TOKEN = os.environ.get("SUPABASE_ACCESS_TOKEN", "").strip()
if not TOKEN:
    raise SystemExit("SUPABASE_ACCESS_TOKEN manquant")

def api(method, path, body=None, content_type="application/json"):
    req = urllib.request.Request(f"https://api.supabase.com/v1/projects/{REF}{path}", data=body, method=method)
    req.add_header("Authorization", f"Bearer {TOKEN}")
    if content_type:
        req.add_header("Content-Type", content_type)
    try:
        with urllib.request.urlopen(req, timeout=45) as resp:
            return resp.status, resp.read().decode("utf-8", "ignore")
    except urllib.error.HTTPError as e:
        return e.code, e.read().decode("utf-8", "ignore")

enc_key = base64.b64encode(secrets.token_bytes(32)).decode()
origins = "http://127.0.0.1:5180,http://localhost:5180,https://horizonxpert.netlify.app,https://equipmall-horizonxpert.netlify.app"
st, res = api("POST", "/secrets", json.dumps([
    {"name": "HX_INTEGRATION_ENCRYPTION_KEY", "value": enc_key},
    {"name": "HX_ALLOWED_ORIGINS", "value": origins},
]).encode())
print("Secrets ->", st)

crypto_src = Path("supabase/functions/_shared/integration-crypto.ts").read_text()
crypto_src = crypto_src.replace("const encoder =", "const _cEnc =").replace("encoder.encode", "_cEnc.encode")
crypto_src = crypto_src.replace("const decoder =", "const _cDec =").replace("decoder.decode", "_cDec.decode")
crypto_src = crypto_src.replace("export ", "")

def bundle(fn_path):
    txt = Path(fn_path).read_text()
    lines = [l for l in txt.splitlines() if "integration-crypto.ts" not in l]
    return crypto_src + "\n" + "\n".join(lines)

funcs = [
    ("hx-integration-runtime", bundle("supabase/functions/hx-integration-runtime/index.ts"), False),
    ("hx-google-oauth", bundle("supabase/functions/hx-google-oauth/index.ts"), False),
    ("hx-ecosystem-gateway", Path("supabase/functions/hx-ecosystem-gateway/index.ts").read_text(), False),
]

for slug, code, verify_jwt in funcs:
    b = f"----HX{uuid.uuid4().hex}"
    meta = json.dumps({"entrypoint_path": "index.ts", "name": slug, "verify_jwt": verify_jwt})
    parts = [
        f"--{b}\r\nContent-Disposition: form-data; name=\"metadata\"\r\nContent-Type: application/json\r\n\r\n{meta}\r\n",
        f"--{b}\r\nContent-Disposition: form-data; name=\"file\"; filename=\"index.ts\"\r\nContent-Type: application/typescript\r\n\r\n{code}\r\n",
        f"--{b}--\r\n",
    ]
    body = "".join(parts).encode("utf-8")
    st, out = api("POST", f"/functions/deploy?slug={slug}", body, f"multipart/form-data; boundary={b}")
    print(f"Deploy {slug} -> HTTP {st}", out[:160])

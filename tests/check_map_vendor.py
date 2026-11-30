"""Verify the pinned, local reference-engine distribution byte for byte."""
from hashlib import sha1
from pathlib import Path
import json
root = Path(__file__).resolve().parents[1]
manifest = json.loads((root / "maps/vendor/SOURCES.json").read_text())
for item in manifest["files"]:
    data = (root / item["path"]).read_bytes()
    actual = sha1(b"blob " + str(len(data)).encode() + b"\0" + data).hexdigest()
    assert actual == item["git_blob_sha"], (item["path"], actual, item["git_blob_sha"])
print(f"Local map vendor files verified: {len(manifest['files'])}")

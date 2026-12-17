# Read image metadata and creates/ammends Json file
import json
from pathlib import Path
from iptcinfo3 import IPTCInfo

BASE = Path(__file__).resolve().parent.parent
IMG_PATH = BASE / "photos"
JSON_PATH = BASE / "imgs.json"

labels = set()
data = list()

for image in sorted(IMG_PATH.iterdir()):
    if not image.is_file():
        continue
    if image.suffix.lower() not in ((".jpg", ".jpeg")):
        continue

    info = IPTCInfo(str(image))

    raw_keywords = info["keywords"] or []
    keywords = []
    for label in raw_keywords:
        if label is None:
            continue
        if isinstance(label, bytes):
            label = label.decode("utf-8", errors="replace")
        else:
            label = str(label)
        label = label.strip()
        if label:
            keywords.append(label)
    labels.update(keywords)

    image_data = {
        "path": f"photos/{image.name}",
        "labels": keywords
    }
    data.append(image_data)

with JSON_PATH.open("w", encoding="utf-8") as f:
    json.dump(data, f, ensure_ascii=False, indent=2)

print("imgs.json updated")
print(f"Labels: {labels}")

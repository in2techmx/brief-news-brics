"""
Recolector RSS para Brief News: China y BRICS en el Mundo.
Consulta fuentes de China, BRICS y la Anglosfera usando solo la librería estándar de Python.
"""

import json
import urllib.request
import xml.etree.ElementTree as ET
from datetime import datetime, timezone
from pathlib import Path

FEEDS = {
    "china": [
        {"name": "South China Morning Post", "url": "https://www.scmp.com/rss/91/feed"},
        {"name": "Xinhua (World)", "url": "http://www.xinhuanet.com/english/rss/worldrss.xml"},
    ],
    "brics": [
        {"name": "Al Jazeera", "url": "https://www.aljazeera.com/xml/rss/all.xml"},
        {"name": "TASS", "url": "https://tass.com/rss/v2.xml"},
    ],
    "anglosfera": [
        {"name": "BBC World", "url": "http://feeds.bbci.co.uk/news/world/rss.xml"},
        {"name": "Reuters / CNBC World", "url": "https://www.cnbc.com/id/100727362/device/rss/rss.html"},
    ],
}

KEYWORDS = [
    "china", "beijing", "brics", "russia", "india", "brazil", "south africa",
    "yuan", "rmb", "tariff", "trade", "sanctions", "semiconductor", "belt and road",
    "dollar", "oil", "energy", "summit", "xi jinping", "putin", "lula", "modi",
]


def fetch_feed(url: str, limit: int = 10) -> list[dict]:
    """Descarga y parsea un feed RSS/Atom devolviendo una lista de ítems."""
    req = urllib.request.Request(
        url,
        headers={"User-Agent": "BriefNewsBRICS/1.0 (+https://github.com)"},
    )
    with urllib.request.urlopen(req, timeout=12) as resp:
        raw = resp.read()

    root = ET.fromstring(raw)
    items = []
    for item in root.findall(".//item")[:limit]:
        title = (item.findtext("title") or "").strip()
        link = (item.findtext("link") or "").strip()
        pub_date = (item.findtext("pubDate") or "").strip()
        desc = (item.findtext("description") or "").strip()
        items.append({
            "title": title,
            "link": link,
            "pubDate": pub_date,
            "summary": desc[:280],
        })
    return items


def matches_keywords(item: dict) -> bool:
    """Filtra noticias relevantes según palabras clave del nicho."""
    text = f"{item['title']} {item['summary']}".lower()
    return any(kw in text for kw in KEYWORDS)


def collect_all() -> dict:
    """Recopila noticias de los tres bloques y las agrupa."""
    result = {
        "generated_at": datetime.now(timezone.utc).isoformat(),
        "blocks": {},
    }
    for block, sources in FEEDS.items():
        block_items = []
        for src in sources:
            try:
                fetched = fetch_feed(src["url"], limit=15)
                relevant = [i for i in fetched if matches_keywords(i)]
                for entry in relevant[:5]:
                    entry["source"] = src["name"]
                    block_items.append(entry)
            except Exception as exc:
                block_items.append({
                    "source": src["name"],
                    "error": str(exc),
                })
        result["blocks"][block] = block_items
    return result


def main() -> None:
    base_dir = Path(__file__).resolve().parent.parent
    out_dir = base_dir / "collector" / "output"
    out_dir.mkdir(parents=True, exist_ok=True)

    date_tag = datetime.now(timezone.utc).strftime("%Y-%m-%d")
    data = collect_all()

    json_path = out_dir / f"brief_{date_tag}.json"
    json_path.write_text(json.dumps(data, indent=2, ensure_ascii=False), encoding="utf-8")
    print(f"Resumen guardado en: {json_path}")


if __name__ == "__main__":
    main()

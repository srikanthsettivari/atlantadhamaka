import os
import re
from pathlib import Path

t = Path(os.environ["TEMP"]).joinpath("gsearch.html").read_text(encoding="utf-8", errors="ignore")
print("len", len(t))
print("Atlanta Dhamaka", "Atlanta Dhamaka" in t)
print("ratings", re.findall(r"(\d\.\d)\((\d{1,4})\)", t)[:10])
print("Rated", re.findall(r"Rated ([\d.]+) out of 5", t)[:10])
# JSON-LD style
print("reviewCount", re.findall(r'"reviewCount"\s*:\s*"?(\d+)"?', t)[:5])
print("ratingValue", re.findall(r'"ratingValue"\s*:\s*"?([\d.]+)"?', t)[:5])
# Local pack review text often after · 
parts = re.findall(r"([A-Z][a-zA-Z .']{2,40})\s+(\d)\s+months? ago|([A-Z][a-zA-Z .']{2,40})\s+a year ago", t)
print("time authors sample", parts[:10])
# Look for knowledge panel
idx = t.find("Atlanta Dhamaka")
print(t[idx : idx + 800] if idx >= 0 else "missing")

"""Áp kết quả soát của Opus: nhap-<ten>.raw.txt + soat-<ten>.json → nhap-<ten>.json, in các vấn đề để Claude đọc lại.

    python ghi-chu/lop6/ap_soat.py p-1-2
"""
import json, re, sys
from pathlib import Path

DAY = Path(__file__).resolve().parent


def doc_json(p):
    t = p.read_text(encoding="utf-8").strip()
    t = re.sub(r"^```(?:json)?\s*|\s*```$", "", t)
    return json.loads(t)


def main(ten):
    muc = doc_json(DAY / f"nhap-{ten}.raw.txt")
    soat = doc_json(DAY / f"soat-{ten}.json")
    bo = set()
    for s in soat:
        x = muc[s["i"]]
        print(f"#{s['i']} U{x['unit']} {x['dang']}: {s['van_de']}")
        if s["sua"].get("bo"):
            bo.add(s["i"])
        else:
            x.update(s["sua"])
    ra = [x for i, x in enumerate(muc) if i not in bo]
    (DAY / f"nhap-{ten}.json").write_text(json.dumps(ra, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    print(f"{len(soat)} mục sửa/bỏ ({len(bo)} bỏ), còn {len(ra)} mục")


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    main(sys.argv[1])

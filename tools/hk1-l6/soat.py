"""Opus (agy) soát nháp bài luyện lớp 6 theo lô nhỏ (dòng lệnh Windows giới hạn ~32K ký tự).

    python ghi-chu/lop6/soat.py p-1-2 [--model claude-opus-5-5-high] [--lo 30]
Ra soat-<ten>.json (chỉ số i tính trên cả file nháp).
"""
import argparse, json, re, subprocess, sys
from pathlib import Path

DAY = Path(__file__).resolve().parent
AGY = Path.home() / ".gemini/bin/agy.exe"


def doc_json(t):
    t = re.sub(r"^```(?:json)?\s*|\s*```$", "", t.strip())
    return json.loads(t)


def main():
    a = argparse.ArgumentParser()
    a.add_argument("ten"); a.add_argument("--model", default="claude-opus-5-5-high"); a.add_argument("--lo", type=int, default=30); a.add_argument("--tu", type=int, default=0, help="bắt đầu từ mục này (soát tiếp sau khi lỗi)")
    a = a.parse_args()
    muc = doc_json((DAY / f"nhap-{a.ten}.raw.txt").read_text(encoding="utf-8"))
    dau = (DAY / "prompt-soat.txt").read_text(encoding="utf-8")
    ra = DAY / f"soat-{a.ten}.json"
    kq = [x for x in (json.loads(ra.read_text(encoding="utf-8")) if a.tu and ra.exists() else []) if x["i"] < a.tu]
    for bd in range(a.tu, len(muc), a.lo):
        lo = muc[bd:bd + a.lo]
        vao = dau + json.dumps(lo, ensure_ascii=False)
        r = subprocess.run([str(AGY), "-p", vao, "--model", a.model], capture_output=True, text=True, encoding="utf-8", timeout=900)
        if r.returncode != 0 or "429" in r.stderr or "RESOURCE_EXHAUSTED" in r.stderr:
            print(f"LỖI lô {bd}: exit {r.returncode} {r.stderr[-300:]}\nChạy tiếp: --tu {bd}"); sys.exit(1)
        ds = doc_json(r.stdout)
        for s in ds:
            s["i"] += bd
        kq += ds
        for s in ds:
            s["model"] = a.model
        ra.write_text(json.dumps(kq, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")  # lưu sau mỗi lô
        print(f"lô {bd}-{bd + len(lo) - 1}: {len(ds)} mục cần sửa", flush=True)


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    main()

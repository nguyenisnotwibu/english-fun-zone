"""Sinh dữ liệu trang Ôn thi HK1 lớp 6 (on-thi-hk1-lop6.html) từ nguồn đã soát.

    python tools/hk1-l6/tao_du_lieu.py

Đọc:  tools/hk1-l6/nguon/ly-thuyet.json, nguon/unit-1..6.json (từ vựng),
      tools/hk1-l6/nhap-*.json (bài luyện theo dạng, đã qua Opus soát: ap_soat.py), nhap-p-10.json (3 đề ôn).
Ghi:  data/hk1-l6.js (lý thuyết, từ vựng, bài luyện) và data/hk1-l6-de1..3.js.
Câu hỏi: t = "mc" (chọn A-D), "tf" (True/False), "text" (gõ câu; a = các đáp án chấp nhận).
Chữ trong q/o được phép có <u>…</u> (phần gạch chân); trang chỉ khôi phục đúng thẻ này sau khi esc.
"""
import json, re, sys
from pathlib import Path

DAY = Path(__file__).resolve().parent
GOC = DAY.parents[1]
NGUON = DAY / "nguon"
TEN_DANG = {"phat-am-khac": "Phát âm", "trong-am": "Trọng âm", "tu-vung-ngu-phap": "Trắc nghiệm từ vựng, ngữ pháp",
            "tim-loi-sai": "Tìm lỗi sai", "bien-bao": "Biển báo, thông báo", "dien-doan-van": "Điền từ vào đoạn văn",
            "doc-hieu": "Đọc hiểu", "sap-xep-cau": "Sắp xếp thành câu", "viet-lai-cau": "Viết lại câu"}
THU_TU = list(TEN_DANG)
BIEN = json.loads((DAY / "bien.json").read_text(encoding="utf-8"))  # kiểu biển + biểu tượng cho dạng biển báo
HUONG_DAN = {
    "phat-am-khac": "Chọn từ có phần gạch chân phát âm khác các từ còn lại.",
    "trong-am": "Chọn từ có trọng âm chính khác các từ còn lại.",
    "tu-vung-ngu-phap": "Chọn đáp án đúng A, B, C hoặc D.",
    "tim-loi-sai": "Chọn phần gạch chân bị sai.",
    "bien-bao": "Đọc biển báo / thông báo và chọn ý đúng.",
    "dien-doan-van": "Đọc đoạn văn, chọn từ đúng cho mỗi chỗ trống.",
    "doc-hieu": "Đọc đoạn văn rồi trả lời câu hỏi.",
    "sap-xep-cau": "Sắp xếp các từ thành câu đúng. Gõ cả câu.",
    "viet-lai-cau": "Viết tiếp câu thứ hai sao cho nghĩa không đổi.",
}


def doc(p):
    t = Path(p).read_text(encoding="utf-8").strip()
    return json.loads(re.sub(r"^```(?:json)?\s*|\s*```$", "", t))


def cau(x, dang):
    """Một mục nháp → câu của trang."""
    q = x.get("de_cau", x.get("de", "")) if not isinstance(x.get("de"), int) else x.get("de_cau", "")
    e = x["giai_thich"]
    if dang == "sap-xep-cau":
        return {"t": "text", "q": q, "a": x["dap_an"], "e": e}
    if dang == "viet-lai-cau":
        g = x["goi_y"].strip()
        con = []
        for d in x["dap_an"]:
            if not d.lower().startswith(g.lower()):
                raise ValueError(f"đáp án '{d}' không bắt đầu bằng '{g}'")
            con.append(d[len(g):].strip())
        return {"t": "text", "q": q, "pre": g, "a": con, "e": e}
    if dang == "tim-loi-sai":
        q = re.sub(r"\[([A-D])\](.*?)\[/\1\]", lambda m: f"<u>{m.group(2)}</u> ({m.group(1)})", q)
        if x.get("sua"):
            e = f"{e} Sửa: {x['sua']}."
    if x.get("kieu") == "dung-sai":
        return {"t": "tf", "q": q, "a": bool(x["dap_an"]), "e": e}
    c = {"t": "mc", "q": q, "o": x["lua_chon"], "a": x["dap_an"], "e": e}
    if x.get("bien"):
        b = BIEN.get(x["bien"])
        if not b:
            raise ValueError(f"thiếu hình biển trong tools/hk1-l6/bien.json: {x['bien']}")
        c["sign"], c["sk"], c["si"] = x["bien"], b["k"], b["i"]
    return c


def nhom_doan(x, dang):
    items = []
    for k, y in enumerate(x["cau"], 1):
        y = {**y}
        if dang == "dien-doan-van" and not y.get("de"):
            y["de"] = f"({k})"
        items.append(cau(y, dang))
    return {"passage": x["doan"], "items": items}


def luyen():
    muc = []
    for f in sorted(DAY.glob("nhap-p-*.json")):
        if f.stem != "nhap-p-10":
            muc += doc(f)
    ds = []
    for dang in THU_TU:
        for u in range(1, 7):
            cua = [x for x in muc if x["dang"] == dang and x["unit"] == u]
            if not cua:
                continue
            if dang in ("dien-doan-van", "doc-hieu"):
                for k, x in enumerate(cua, 1):
                    ds.append({"id": f"u{u}-{dang}-{k}", "u": u, "d": dang, **nhom_doan(x, dang)})
            else:
                ds.append({"id": f"u{u}-{dang}", "u": u, "d": dang, "items": [cau(x, dang) for x in cua]})
    return ds


def de_on():
    f = DAY / "nhap-p-10.json"
    if not f.exists():
        return []
    muc = doc(f)
    ra = []
    for k in sorted({x["de"] for x in muc}):
        phan = []
        for x in [x for x in muc if x["de"] == k]:
            dang = x["dang"]
            if dang in ("dien-doan-van", "doc-hieu"):
                phan.append({"d": dang, **nhom_doan(x, dang)})
            elif phan and phan[-1]["d"] == dang and "passage" not in phan[-1]:
                phan[-1]["items"].append(cau(x, dang))
            else:
                phan.append({"d": dang, "items": [cau(x, dang)]})
        so = sum(len(p["items"]) for p in phan)
        ra.append({"id": f"hk1-l6-de{k}", "title": f"Đề ôn tập số {k} – Unit 1–6", "parts": phan, "n": so})
    return ra


def main():
    lt = doc(NGUON / "ly-thuyet.json")
    vocab = []
    for u in range(1, 7):
        for t in doc(NGUON / f"unit-{u}.json"):
            v = {"u": u, "w": t["word"], "p": t["pos"], "ipa": t["ipa"], "vi": t["meaning_vi"], "ex": t["example"]}
            anh = f"assets/img/hk1-l6/u{u}-" + re.sub(r"[^a-z0-9]+", "-", t["word"].lower()).strip("-") + ".webp"
            if (GOC / anh).exists():  # tranh: thả file đúng tên vào assets/img/hk1-l6/ rồi chạy lại script này
                v["img"] = anh
            vocab.append(v)
    du_lieu = {
        "meta": {"subject": "Tiếng Anh 6", "book": "Global Success 6", "year": "2026 – 2027",
                 "units": {str(u["unit"]): u["ten"] for u in lt}, "dang": TEN_DANG, "huong_dan": HUONG_DAN},
        "theory": lt, "vocab": vocab, "practice": luyen(), "exams": [],
    }
    dau = "/* Ôn thi HK1 lớp 6 – Tiếng Anh 6 Global Success – Unit 1–6. SINH TỰ ĐỘNG bằng tools/hk1-l6/tao_du_lieu.py, đừng sửa tay.\n   Câu hỏi tự soạn (Gemini nháp, Claude Opus soát). t: mc | tf | text; a: chỉ số đáp án (0=A) | true/false | các câu chấp nhận. */\n"
    (GOC / "data/hk1-l6.js").write_text(dau + "window.HK1L6=" + json.dumps(du_lieu, ensure_ascii=False, separators=(",", ":")) + ";\n", encoding="utf-8")
    for de in de_on():
        (GOC / f"data/{de['id']}.js").write_text("(window.HK1L6=window.HK1L6||{exams:[]}).exams.push(" + json.dumps(de, ensure_ascii=False, separators=(",", ":")) + ");\n", encoding="utf-8")
        print(de["id"], de["n"], "câu")
    print("hk1-l6.js:", len(vocab), "từ (", sum("img" in v for v in vocab), "có tranh),", len(du_lieu["practice"]), "nhóm luyện,", sum(len(g["items"]) for g in du_lieu["practice"]), "câu")


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    main()

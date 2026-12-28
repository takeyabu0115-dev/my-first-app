#!/usr/bin/env python3
"""白抜き残りゲート（生産ライン常設版）。

スプライト化した PNG に対して、輪郭に囲まれた白ポケット（背景の抜き残し）を
機械検出する。通過しないスプライトは次工程（コア組み込み依頼）に進めない。

検出ロジックは全数走査で実績のある check-sheets/white-fullscan-20261218/scan.py
をそのまま使う（白＝alpha>=amin かつ RGB最小>=thr、8連結、外周接触の塊は除外）。
判定ルール：2つの閾値セット（235/200 と 220/160）のどちらかで、
size>=10 かつ r_ext<=0.05（周囲がほぼ完全に不透明＝囲まれたポケット）の塊が
1つでもあれば FAIL。それ未満の小さな塊は info として報告のみ（目視確認用）。

使い方: white_gate.py <png> [<png> ...]
出力: JSON（標準出力）。終了コード 0=全て通過 / 1=FAILあり / 2=使い方・読込エラー
"""
import importlib.util
import json
import sys

# ブリッジ版（オメガ移管試験用）：同梱の scan.py を優先し、無ければVM側の正パスを使う
import os
_SIBLING = os.path.join(os.path.dirname(os.path.abspath(__file__)), "scan.py")
SCAN_PATH = (_SIBLING if os.path.exists(_SIBLING) else
             "/home/hatch/workspace/goals/goal-2/hidden_files/"
             "check-sheets/white-fullscan-20261218/scan.py")
THRESHOLDS = [(235, 200), (220, 160)]
FAIL_MIN_SIZE = 10
FAIL_MAX_R_EXT = 0.05


def load_scan():
    spec = importlib.util.spec_from_file_location("white_scan", SCAN_PATH)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod.scan


def gate(scan_fn, path):
    report = {"file": path, "fail_blobs": [], "info_blobs": []}
    for thr, amin in THRESHOLDS:
        for b in scan_fn(path, thr, amin):
            entry = {"thr": thr, "amin": amin, **b}
            if b["size"] >= FAIL_MIN_SIZE and b["r_ext"] is not None \
                    and b["r_ext"] <= FAIL_MAX_R_EXT:
                report["fail_blobs"].append(entry)
            elif b["size"] >= 4:
                report["info_blobs"].append(entry)
    report["verdict"] = "FAIL" if report["fail_blobs"] else "PASS"
    return report


def main(argv):
    if len(argv) < 2:
        print("usage: white_gate.py <png> [<png> ...]", file=sys.stderr)
        return 2
    scan_fn = load_scan()
    results = []
    for path in argv[1:]:
        try:
            results.append(gate(scan_fn, path))
        except Exception as e:  # 読めない画像は門を通さない
            results.append({"file": path, "verdict": "FAIL",
                            "error": str(e), "fail_blobs": [], "info_blobs": []})
    print(json.dumps(results, ensure_ascii=False, indent=1))
    return 1 if any(r["verdict"] == "FAIL" for r in results) else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv))

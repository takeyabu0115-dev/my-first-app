# 監査15種の差替え案
現行の描画を保つため sprites/audit- 接頭辞で独立保存。JSONの種別エントリを丸ごと差し替える想定。原画の腹下を再分割し2px重ねた。手前と奥を逆相、四足は対角同相。各box・pivot・位相はJSONを参照。

- allo、abelisaurus は奥脚を分離。手前9°、奥5°。abelisaurus は13°/7°で分離が出たため接続位置も下げた。camarillasaurus は重なりに沿って斜めに分け、手前を独立。
- fafnir は奥後脚、mamenchi、changdusaurus、akainacephalus、glyptodon、invictarx、zaraapelta は奥前脚を加え4本化。
- 4本化保留の4種も露出3脚を切り直した。einio、olorotitan は奥前脚が判別困難。後脚2本と手前前脚を残し、olorotitan は3°に抑制。diabloceratops は奥後脚扱いの中央脚を前脚として試す。phuwiangosaurus は後脚の重なりを一体化。両種とも後脚1本と前脚2本。奥の輪郭は別原画が必要。
- cerberus の最小修正は奥後脚boxを [62,62,86,114] にすること。最下行は透明で接地は変わらない。ただし旧素材では非透明領域が原画と71px異なり、8相中3相で成分増。提出版では全脚を切り直し、手前5°、奥3°に抑制。

全案で bridge 5e5603f 白抜き門、box寸法、静止時非透明領域、ルートJS構文合格。proofs/ は左上から8相、6px以上の8連結成分数増加なし。振り切り一覧を目視。細かいずれ・接地滑りは未保証。本体統合・実機未実施。

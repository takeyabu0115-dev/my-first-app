# タスク13 羽ばたき第1弾

[検品シート](wing1-audit.csv) ｜ [今回分の登録案](parts-proposals.json) ｜ [8コマの検品画像](proofs/)

タスク9追補（8be0dd5）の GLIDE-STUDY.md と glide-study/audit.csv から W 55種を抽出。タスク10（eee75c1）の翼15種を除き40種を検査した。omega 各ブランチの登録案・胴体ファイルと照合し、提出35種は main 8532464 の index.html で glide・parts 空・寸法一致を確認した。

## 判定

- bridge 5e5603f の white_gate.py で原画40枚を検査。soseiryu、yog、griffin、pegasus、meganeura は白抜き残りで保留。原画の修正は行っていない。
- 合格35種の全94パーツでも白抜き門を通過。静止合成は原画のアルファと非透明画素のRGBが一致。全24位相の最近傍回転で6画素以上の8連結成分は各種1個を維持。
- proofs/種ID.png は左上から行順に3位相おき。上下の振り切りは3・7コマ目。翼が頭部に重なる thalassodromeus と nyctosaurus は奥翼の露出部に限定した。重なりの大きい revelation などは一束で動かす。

## 組み込み時の注意

タスク10と同じ種ID別の追加案。既存の登録案へID単位で追加する。motion は flap、手前7°・奥5°。翼の付け根には原画の不透明画素を最大3px重ねて隙間を抑えた。翼膜の折り畳みは含まない。本体組み込みと実機確認は未実施。特に頭部と翼の境界は実機で要確認。

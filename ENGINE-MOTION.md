# タスク11　glide のレース描画

## 変更と解釈

- main cda5195 の index.html で、glide に motion と空でない parts が揃う場合だけパーツを焼く。空配列・省略は従来の全体傾斜 ±2°。画像一覧も parts 省略に対応。歩行種の分岐、静止画、セーブ、ゲート、素材登録は変更なし。
- flap・paddle・glide4 は既存の回転式を共用。phase はラジアン、swing は度、正は時計回り。back（既存の明度0.8）→ body（原点に原寸）→ front、同層は配列順。デモ追補の胴の移動は仕様外として加えていない。
- wave の parent は同種の file。焼き込み前に親の列を作り、原画座標で根元から子へ順に Canvas に右乗算する。親の描画順には依存しない。親の欠落・循環は探索を打ち切る。通常の一枚絵には親探索もパーツの焼き込みもない。

## 検証

- index.html の script とルート全 *.js の node --check、git diff --check 合格。
- Playwright と Linux Chromium で先読みを止めた検証用ページにタスク9（f86f043）の parts-proposals.json と PNG をそのまま読み込み、ゲームの cvRasterSpriteArt を通常色・発光なし、240×160、DPR 1 で実行。24相から3相刻みで8枚ずつ抽出。全32枚に画素があり、描画回数は各パーツ数と一致。異なる画像は pteranodon 5、plesiosaurus 5、mosasaurus 8、microrap 8。正弦波で同じ角度に戻る相を含む。
- 描画時の変換と別計算の DOMMatrix を比較。成分の絶対差は最大 0.00000433 未満。参照行列を一括設定した画像とは最大16画素/枚の差があり、完全一致は未確認。
- 4種それぞれで motion なし・parts 空・parts 省略の出力を現行登録の whole と比較し、全24相で PNG 一致。
- node save_migration_test.js は初回、Playwright 付属ブラウザ欠落で終了2。既設 Chromium を一時パスに指定して再実行し、47件すべて合格（終了コード 0）。

## 未確認

実機、レース全体の目視、色違い・発光、量産素材、端末負荷は未検証。素材の組み込みと公開ゲート判定はネオ側。

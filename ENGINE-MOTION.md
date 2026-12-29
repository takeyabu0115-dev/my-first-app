# タスク11　glide のレース描画

## 変更と解釈

- main cda5195 の index.html で、glide に motion と空でない parts が揃う場合だけパーツを焼く。空配列・省略は従来の全体傾斜 ±2°。画像一覧も parts 省略に対応。歩行種の分岐、静止画、セーブ、ゲート、素材登録は変更なし。
- flap・paddle・glide4 は既存の回転式を共用。phase はラジアン、swing は度、正は時計回り。back（既存の明度0.8）→ body（原点に原寸）→ front、同層は配列順。胴体移動は下記の追補で追加。
- wave の parent は同種の file。焼き込み前に親の列を作り、原画座標で根元から子へ順に Canvas に右乗算する。親の描画順には依存しない。親の欠落・循環は探索を打ち切る。通常の一枚絵には親探索もパーツの焼き込みもない。

## 追補前の検証

- index.html の script とルート全 *.js の node --check、git diff --check 合格。
- Playwright と Linux Chromium で先読みを止めた検証用ページにタスク9（f86f043）の parts-proposals.json と PNG をそのまま読み込み、ゲームの cvRasterSpriteArt を通常色・発光なし、240×160、DPR 1 で実行。24相から3相刻みで8枚ずつ抽出。全32枚に画素があり、描画回数は各パーツ数と一致。異なる画像は pteranodon 5、plesiosaurus 5、mosasaurus 8、microrap 8。正弦波で同じ角度に戻る相を含む。
- 描画時の変換と別計算の DOMMatrix を比較。成分の絶対差は最大 0.00000433 未満。参照行列を一括設定した画像とは最大16画素/枚の差があり、完全一致は未確認。
- 4種それぞれで motion なし・parts 空・parts 省略の出力を現行登録の whole と比較し、全24相で PNG 一致。
- node save_migration_test.js は初回、Playwright 付属ブラウザ欠落で終了2。既設 Chromium を一時パスに指定して再実行し、47件すべて合格（終了コード 0）。

## 未確認

実機、レース全体の目視、色違い・発光、量産素材、端末負荷は未検証。素材の組み込みと公開ゲート判定はネオ側。

## タスク11追補　デモに合わせた胴体移動

タスク9追補（f86f043）の4種の提案に bodyShift を追加した。組み込み時は parts-proposals.json の各エントリを bodyShift ごと SPRITE_ART に登録する。JSON の実行時取得や PNG の本番登録は行わない。

1周期を t = 0〜2π とし、原画座標で (x, y) × sin(t + phase) だけ全層を移動してから、各パーツの支点回転を合成する。x は右、y は下が正。phase はラジアン。既存のレース全体の上下動は維持する。

| 種 | x (px) | y (px) | phase | デモとの対応 |
|---|---:|---:|---:|---|
| pteranodon | 0 | 4 | π/2 | 翼と同周期の上下動 |
| plesiosaurus | 0 | 2 | π/2 | 前後のヒレの逆相を維持 |
| microrap | 0 | 2 | π/2 | 前後の翼の位相差を維持 |
| mosasaurus | 2 | 0 | 0 | 尾の根元と同期、尾先は1/4周期遅れ |

### 追補の検証と範囲

- node glide_motion_test.js 合格。4種×24相の移動・回転・描画順、bodyShift 省略時の胴体、motion なし・parts 空・省略時の全体傾斜を確認。ルート全 JS と index.html 内のスクリプトの構文検査に合格。
- Linux Chromium で試作 PNG を読み、原寸・通常色・発光なしで cvRasterSpriteArt とデモの式による参照描画を比較。基準位置と奥の明度処理を本家に統一した条件で全96枚が非空、RGBA 差分は全て0画素。
- デモの64相・20ms刻みは移植せず、本家の24相とレースの再生速度を維持。発光と色違いは本家の既存処理を維持し、比較対象外。歩行の比較例、実機での見え方、レース全体での体感は未検証。
- 追補後の node save_migration_test.js は既設 Chromium で47/47件合格（終了コード 0）。git diff --check 合格。

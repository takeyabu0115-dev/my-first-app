# タスク19　滑空・その他の検品シート

タスク9追補の glide.csv（8be0dd5）に基づく。提出21種、保留4種。原画と書き出し後の全コマを白抜き門で検査。FAIL件数は2閾値の延べ検出数で、白抜き忘れの確定数ではない。保留は原画を再確認してから再検査する。

原寸で1周期を見て、翼・尾・ヒレは根元の隙間と残像、微動は足滑りと揺れ幅を確認する。微動は全身の傾きのみ。多脚類は歩行表現が必要なら別途脚の描き分けを検討する。水面や炎も原画に含むため揺れに追従する。

|分類|種|候補と振幅|判定と見る箇所|白抜き門・試作|
|---|---|---|---|---|
|G|ミクロラプトル（microrap）|翼 ±6°|広げた奥の前翼を肩で振る。後翼と頭は固定|PASS ![microrap](microrap.webp)|
|G|アンキオルニス（anchiornis）|翼 ±4°|脚を接地させたまま手前の長い風切羽を振る|保留 FAIL（4件）|
|G|チャンギュラプトル（changyuraptor）|尾 ±5°|腕羽は脚に重なるため、左に張り出す尾羽を使う|PASS ![changyuraptor](changyuraptor.webp)|
|G|ウーロン（wulong）|尾 ±5°|二股の長い尾羽を一束で振り、短い脚を隠さない|PASS ![wulong](wulong.webp)|
|G|アウロルニス（aurornis）|尾 ±4°|立ち姿を保ち、弓なりの尾羽の先に動きを出す|PASS ![aurornis](aurornis.webp)|
|G|アンボプテリクス（ambopteryx）|翼 ±5°|下向きの膜翼を小さく開閉し、後脚は固定|PASS ![ambopteryx](ambopteryx.webp)|
|O|ヒドラ（hydra）|微動 ±1°|首が交差し尾は水面と一体。水際を軸に全身を揺らす|PASS ![hydra](hydra.webp)|
|O|クラーケン（kraken）|微動 ±1°|触腕と飛沫が重なるため腕を分けず水面付近で傾ける|保留 FAIL（1件）|
|O|テュフォン（typhon）|翼 ±4°|蛇の下半身から離れた左の翼端だけを振る|PASS ![typhon](typhon.webp)|
|O|スルト（surtr）|微動 ±0.8°|炎と四肢の境界が曖昧。足元を軸に重心を移す|保留 FAIL（21件）|
|O|アノマロカリス（anomalocaris）|ヒレ ±6°|側葉は重なるため独立した尾扇をヒレとして振る|保留 FAIL（2件）|
|O|アンモナイト（ammonite）|微動 ±1.6°|触腕の根元が殻の縁に密着。殻を中心に漂わせる|PASS ![ammonite](ammonite.webp)|
|O|ペリスフィンクテス（perisphinctes）|微動 ±1.5°|長い触腕が扇状に広がるため小傾斜でも先端が動く|PASS ![perisphinctes](perisphinctes.webp)|
|O|ドウビレイセラス（douvilleiceras）|微動 ±1.3°|太い触腕と殻口を一体に保ち、重い殻をゆっくり傾ける|PASS ![douvilleiceras](douvilleiceras.webp)|
|O|プラセンティセラス（placenticeras）|微動 ±1.2°|細い触腕の隙間を保ち、殻の中心で揺らす|PASS ![placenticeras](placenticeras.webp)|
|O|バキュリテス（baculites）|微動 ±1.8°|直線状の硬い殻は曲げず両端を上下させる|PASS ![baculites](baculites.webp)|
|O|カメロケラス（cameroceras）|微動 ±1.4°|直殻と頭部の継ぎ目を固定し、長い殻先を上下させる|PASS ![cameroceras](cameroceras.webp)|
|O|三葉虫（trilobite）|微動 ±0.9°|背面図で脚が見えないため甲板全体を小さく振る|PASS ![trilobite](trilobite.webp)|
|O|ファコプス（phacops）|微動 ±0.8°|脚先が腹縁と重なり個別に踏み出せない。低く揺らす|PASS ![phacops](phacops.webp)|
|O|パラドキシデス（paradoxides）|微動 ±0.8°|細脚と甲板の棘が密集。接地線付近で揺らす|PASS ![paradoxides](paradoxides.webp)|
|O|アースロプレウラ（arthropleura）|微動 ±0.7°|短い多数の脚を二群に分けると波状歩行が失われるため小さく傾ける|PASS ![arthropleura](arthropleura.webp)|
|O|ユーリプテルス（eurypterus）|尾 ±6°|はさみを固定し、細長い尾節を左右に振る|PASS ![eurypterus](eurypterus.webp)|
|O|ウミサソリ（eurypterid）|尾 ±5°|歩脚から離れた尖った尾を振り、前のはさみを残す|PASS ![eurypterid](eurypterid.webp)|
|O|トゥリモンストゥルム（tullimonstrum）|ヒレ ±8°|口吻と眼柄を固定し、上下に広い尾ビレで推進を示す|PASS ![tullimonstrum](tullimonstrum.webp)|
|O|プテリゴトゥス（pterygotus）|ヒレ ±7°|はさみと区別できる手前の遊泳脚をパドルとして振る|PASS ![pterygotus](pterygotus.webp)|

## 再現
リポジトリ直下で `python study19/render.py /path/to/bridge/scripts` を実行する。Pillow（WebP対応）、NumPy、SciPy と omega/bridge-tooling（5e5603f）の scripts を使用。原画の矩形内で指定した多角形を支点回転する比較用試作。24位相、微動は約2.9秒、それ以外は約2秒。保留種は一時生成のみ。ゲームへの登録や量産用の分割は行わない。

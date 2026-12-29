# オメガ 7B 二足組30種
main e7804ff の原画を使用。30種分の案、PNG 128点、proofs-biped/ に各8ポーズのシート30枚。生成未達はなし。二足26種、接地姿勢から四足4種。腕の独立追加なし。condorraptor と magnosaurus は長い腕が接地せず、根元が胴や脚に重なるため固定。

## 種別結果
秒は最終実行の種別実測（入力準備、抽出、補整、24位相合成・検査、シート保存）。境界決定・再調整・目視・提出の時間は含まない。可は素材案としての判定。補完ありは奥脚が隠れるため手前脚の画素を暗くして奥に敷いたもの。特に koreanosaurus は独立した奥脚が見えず全体を複製。重なる脚の輪郭は推定を含む。

|種・検品シート|判定|秒|構成|奥／手前／尾（度）|奥脚補完|
|---|---|---:|---|---|---|
|[koreanosaurus](proofs-biped/koreanosaurus.png)|可|0.142|二足|9／13／3|あり|
|[atlascopcosaurus](proofs-biped/atlascopcosaurus.png)|可|0.145|二足|9／13／3|なし|
|[qantassaurus](proofs-biped/qantassaurus.png)|可|0.160|二足|9／13／3|あり|
|[draconyx](proofs-biped/draconyx.png)|可|0.164|四足|7／11／3|なし|
|[theiophytalia](proofs-biped/theiophytalia.png)|可|0.118|四足|7／11／3|なし|
|[talenkauen](proofs-biped/talenkauen.png)|可|0.106|二足|9／13／3|なし|
|[colepiocephale](proofs-biped/colepiocephale.png)|可|0.130|二足|9／13／3|あり|
|[acrotholus](proofs-biped/acrotholus.png)|可|0.089|二足|9／13／3|あり|
|[efraasia](proofs-biped/efraasia.png)|可|0.090|四足|7／11／3|なし|
|[ilokelesia](proofs-biped/ilokelesia.png)|可|0.081|二足|9／13／3|なし|
|[xenotarsosaurus](proofs-biped/xenotarsosaurus.png)|可|0.104|二足|9／13／3|あり|
|[kryptops](proofs-biped/kryptops.png)|可|0.134|二足|9／13／3|なし|
|[indosaurus](proofs-biped/indosaurus.png)|可|0.154|二足|9／13／3|なし|
|[indosuchus](proofs-biped/indosuchus.png)|可|0.138|二足|9／13／3|なし|
|[rahiolisaurus](proofs-biped/rahiolisaurus.png)|可|0.159|二足|9／13／3|なし|
|[thanos](proofs-biped/thanos.png)|可|0.131|二足|9／13／3|あり|
|[niebla](proofs-biped/niebla.png)|可|0.110|二足|9／13／3|なし|
|[koleken](proofs-biped/koleken.png)|可|0.118|二足|9／13／3|あり|
|[viavenator](proofs-biped/viavenator.png)|可|0.135|二足|9／13／3|あり|
|[llukalkan](proofs-biped/llukalkan.png)|可|0.138|二足|9／13／3|あり|
|[juratyrant](proofs-biped/juratyrant.png)|可|0.104|二足|9／13／3|なし|
|[timurlengia](proofs-biped/timurlengia.png)|可|0.113|二足|9／13／3|あり|
|[suskityrannus](proofs-biped/suskityrannus.png)|可|0.113|二足|9／13／3|なし|
|[kileskus](proofs-biped/kileskus.png)|可|0.103|二足|9／13／3|なし|
|[bagaraatan](proofs-biped/bagaraatan.png)|可|0.215|二足|9／13／3|あり|
|[condorraptor](proofs-biped/condorraptor.png)|可|0.198|二足|9／13／3|なし|
|[shidaisaurus](proofs-biped/shidaisaurus.png)|可|0.194|二足|9／13／3|あり|
|[duriavenator](proofs-biped/duriavenator.png)|可|0.200|二足|9／13／3|あり|
|[magnosaurus](proofs-biped/magnosaurus.png)|可|0.135|二足|9／13／3|あり|
|[aardonyx](proofs-biped/aardonyx.png)|可|0.177|四足|7／11／3|なし|

## 工程と検査
bridge-tooling 98d18ca の extract_parts.py を一時領域で使用。PG を /tmp/pg/ に置換し、原画を -sprite.png 名で入力。固定切断行と矩形を種別指定。横向きの尾は左端からの列で再マスクし、脚は連結成分に加えて爪先を回収。重なる脚は行ごとの境界で分割。胴体を再構成し、手前脚と尾は最大3pxの重なり、奥脚は上方へ最大4px延長。奥脚はゲームの0.8倍描画に合わせて明度補正。四足は tricera の対角位相・振幅、二足は tyranno 準拠。尾は位相π。検査による振幅引き下げなし。

proof_parts.py の2姿勢出力に代えて、余白付きの独自合成で Canvas の回転方向・描画順・奥の減光を再現。0から3刻みで21までの8位相を掲載。全30種で位相0の不透明画素位置が原画と一致、24位相すべてで各可動部と胴体の画素重複あり。両振り端を一覧で目視し、足先の残留や隣の脚の混入を修正。JSONの参照・寸法とルート全JSの node --check 合格。全シート各コマの個別目視、実ゲームへの組み込み、セーブ・ゲーム進行テストは未実施。index.html と既存素材は変更なし。

## 次回の課題
画素重複だけでは継ぎ目の色や足先の自然さを保証できない。特に補完ありの種はゲーム倍率での確認を推奨。量産では行別の境界、尾の横切断、隠れた奥脚の補完設定を共通ツールに保存できるようにしたい。

## 会議室
開始・完了とも未投稿。AGENT_ROOM_TOKEN は存在したが、omega 席の投稿先と送信手順、専用コマンドが確認できず、agent-room リポジトリの参照も403。

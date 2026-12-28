# 第147バッチ 選定・物差し（2026-12-28、ネオ生産ライン）

起点＝origin/main e962e9c（この起動で実測。SPRITE_ART 598件・DESC_BY_NAME 1250件）。選定方式＝DINOS順で前バッチ最終種 antetonitrus の次の未登録9種。全9種とも SPRITE_ART 未登録・pixel-gen に sprite なしを実測確認。

| id | 日本語名 | レア度 | タイプ | 基準色 |
|---|---|---|---|---|
| fukui | フクイサウルス | N | ornitho | #c0785a |
| edmonto | エドモントニア | N | ankylo | #6a6a5a |
| lirainosaurus | リライノサウルス | N | sauropod | #9a8a7a |
| cedarosaurus | セダロサウルス | N | sauropod | #8a9a72 |
| vagaceratops | ヴァガケラトプス | N | ceratops | #a08a62 |
| arrhinoceratops | アリノケラトプス | N | ceratops | #7a7a5a |
| agujaceratops | アグハケラトプス | N | ceratops | #8a8a6a |
| nedoceratops | ネドケラトプス | N | ceratops | #9a8a7a |
| aquilops | アクイロプス | N | ceratops | #8a8a52 |

## 物差し（TPL引数から。共通NG＝左向き・マスコット顔・全身が切れる）
1. fukui：TPL.ornitho({rx:16, ry:10, hl:16, hh:8, beak:1, quad:1, thumb:1, pat:["m"], crest:"none"}) ※ハドロサウルス類（イグアノドン類寄り）。幅広のカモノハシ状の口先・トサカなし・親指。四足気味で描く
2. edmonto：TPL.ankylo({top:36, rows:3, cols:4, knob:2, spikes:4, spikeH:9, tail:10, hl:12, side:5, beak:1, plateShape:"spike"}) ※ノドサウルス類。肩の大きなトゲが最大の特徴。尾のこん棒は無い（アンキロサウルス類と混同しない）。装甲と肩トゲを省略しない
3. lirainosaurus：TPL.sauropod({cx:44,rx:14,ry:9,hx:74,hy:28,nt:5.5,tail:6,tdy:5,lw:6,hl:9,hh:6,scutes:5,pat:["m"]}) ※小型のティタノサウルス類。背の皮骨板。四足歩行で描く。本バッチでは小さめ
4. cedarosaurus：TPL.sauropod({cx:48,rx:18,ry:12,hx:84,hy:26,nt:7,tail:6,tdy:6,lw:7.5,hl:11,hh:7,pat:["m"],bodyLen:1.1,legLen:1.05}) ※大型の竜脚類（約15m）。長い首と長い前脚、胴を大きく長く
5. vagaceratops：TPL.ceratops({frill:"chasmo", rx:16, ry:10, fw:20, fh:24, cy:46, pat:["s",3], cheek:1, browHorn:"short", frillPat:"hook"}) ※カスモサウルス類。フリル上端の鉤状の突起と短い眉角。フリルと角を省略しない
6. arrhinoceratops：TPL.ceratops({frill:"short", rx:16, ry:10, fw:19, fh:22, cy:46, pat:["m"], cheek:1, browHorn:"long", noseHorn:"none"}) ※名前のとおり鼻角が無いのが最大の特徴。長い眉角2本＋短めのフリル。鼻角を描かない
7. agujaceratops：TPL.ceratops({frill:"chasmo", rx:16, ry:10, fw:20, fh:25, cy:46, pat:["s",4], cheek:1, browHorn:"long", noseHorn:"short"}) ※カスモサウルス類。長い眉角と大きなフリル、フリルの斑点4
8. nedoceratops：TPL.ceratops({frill:"long", rx:17, ry:11, fw:21, fh:26, cy:46, pat:["m"], cheek:1, browHorn:"long", noseHorn:"none", frillPat:"holes"}) ※トリケラトプス類。長いフリルに開口（穴）があるのが特徴。鼻角は無い〜痕跡程度
9. aquilops：TPL.ceratops({frill:"tiny", rx:8, ry:5, fw:9, fh:10, cy:44, pat:["s",3], beak:"hook", noseHorn:"none"}) ※基盤的な角竜の極小種（約0.6m）。小さなフリルと鉤状のくちばし。二足気味の小柄な体つき。大きく描かない

次工程：各種のドット絵生成（右向き・全身・白背景）→ scripts/spritize.py でスプライト化 → white_gate.py の白抜き門 → 9種グリッド目視確認 → バッチ記録（SHA-256つき）→ 在庫入り。

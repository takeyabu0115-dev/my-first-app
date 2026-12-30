# 歩行1
cda5195 の B 30種を検査し27種（108枚）提案。次回対象はB残131・Q107、別途下記3種保留。以前の提出と重複しにくい登録順41〜80番から選択。各種の腹下で連結領域を切り、2px重ねて腰と足を接続。手前12°、奥8°逆相、尾3°。eustrepto・eoabelisaurus は分離を避け7°/5°。
buitre・stokesosaurus・tanycolagreus は尾の支点を矩形内の下端に移動。
未達は piatnitzkysaurus（前肢を奥脚と誤認。独立した後脚が見えず除外）、 micropachycephalosaurus（縮小後も第3コマで分離）、sinosauropteryx（原画と胴が白抜き門FAIL、尾の白帯付近）。baptornis は今回対象外、分離注意。
全提案PNGは bridge 5e5603f の white_gate 通過。box寸法・静止時の非透明領域一致、proofs/ 各8相（左上から行順、奥20%減光）で6px以上の8連結成分数の増加なし。振り切り一覧を目視。微小なずれ、接地滑り、連続再生は未保証。JS構文合格。本体統合・実機試験なし。

## 追加レビュー対応（e3c4a89 以降）
- 全27種の尾を front に変更。20%減光は奥脚のみ。尾の支点は全て不透明部分に設定。tawa・eoraptor・agilisaurus のほか pisanosaurus・buitre・proceratosaurus・stokesosaurus・tanycolagreus も調整。
- caudipteryx は翼先を胴に戻し、尾羽を斜めに切り出して胴と重ね、支点を [54,64] に変更。tanycolagreus の腕側と thescelo・microceratus の腹線は脚から除いて胴に保持。
- main de18d3e と種ID・寸法を照合。108枚の白抜き門合格。静止合成は減光前に原画のアルファと可視色が一致。描画式を再現した27種×24相で6px以上の8連結成分数の増加なし。尾の切断線付近で静止輪郭を2px縮めた内側に新しい透けなし。シートは0相から3相刻み。実機と本体統合は未実施。

# 翼15・ヒレ10・尾10
タスク9のJSON仕様を維持。file は sprites/ 相対で、ヒレは fin-hind-near / fin-front-near、波は tail / tip。親の回転に子の回転を合成。翼は左右逆相（奥4〜7°、手前5〜8°）、ヒレは前後逆相（6〜11°）、尾は5°に先端10°を1/4周期遅らせる。輪郭の混入を減らすため翼は露出部中心、ヒレは手前2枚に限定。pteranodon と plesiosaurus は試作から再切断。後者で4枚を優先するならタスク9版を使用。
白抜き門で除外したのは marmornectes、nichollssaura、megalodon、helicoprion、mixosaurus、pegasus。分離で ludodactylus、temnodontosaurus を除外。
提出105PNGは bridge 5e5603f 白抜き門通過、box寸法・静止時非透明領域一致。proofs/ 左上から行順8相、6px以上の8連結成分数増加なし。振り切り一覧目視。重なった翼と頭の境界の揺れは実機要確認。ルートJS構文合格。本体組込・実機未実施。

# タスク20　旧スプライト品質点検 第1弾

200種中、**要再構成 55種**（高 13・中 21・低 21）、問題なし 145種。最初に確認したいのは No.163 ドリオサウルス。図鑑の小型草食恐竜に対し、画像はワニ型の四足動物に見える。

基準は 8532464 の index.html にある SPRITE_ART の登録順。図鑑番号とは別。各行のIDから点検した完成PNGを開ける。200枚を同じ背景に並べ、輪郭、頭部・四肢の特徴、近い種との見分けやすさを目視で比較した。静止画のみが対象。

最優先は「その種らしさ」。色や描き込みの差だけでは再構成に含めない。伝説種はゲーム内の造形と図鑑を参照。化石が断片的な種の体形は、近縁種を含めた見分けやすさの評価であり、復元の正誤を断定しない。

**高**は別の生物に見えるか、決め手が欠ける。**中**は仲間までは分かるが種の特徴が弱い。**低**は局所的な読みづらさ。問題なしの深刻度も三段階の下限「低」とし、再構成の対象から除外した。

## 再構成の優先リスト

深刻度順、同じ深刻度では登録順。番号は下表と共通。

### 高（13種）

- No.22 ヨグ＝ソトース
- No.58 タルボサウルス
- No.63 アベリサウルス
- No.69 アーケオプテリクス
- No.92 ゴルゴサウルス
- No.95 マプサウルス
- No.120 ハツェゴプテリクス
- No.132 テノントサウルス
- No.154 ジュチェンゴサウルス
- No.159 メンドサウルス
- No.163 ディロサウルス
- No.174 カロノサウルス
- No.178 コンカヴェナトル

### 中（21種）

- No.6 ケツァルコアトルス
- No.18 黙示録の龍
- No.27 アロサウルス
- No.72 プテロダクティルス
- No.81 アルバートサウルス
- No.86 アクロカントサウルス
- No.87 サウロファガナクス
- No.90 イリタトル
- No.101 バロサウルス
- No.103 エオトリケラトプス
- No.104 オルニトケイルス
- No.106 ハイノサウルス
- No.108 マメンチサウルス
- No.115 スーパーサウルス
- No.127 ネオヴェナトル
- No.139 フタバサウルス
- No.151 シアッツ
- No.156 ルヤンゴサウルス
- No.180 エイニオサウルス
- No.192 トゥリアサウルス
- No.200 エオカルカリア

### 低（21種）

- No.12 クラーケン
- No.26 ヴェロキラプトル
- No.28 ディロフォサウルス
- No.37 マイアサウラ
- No.38 エドモントサウルス
- No.45 ケルベロス
- No.52 ギガノトサウルス
- No.62 ボレアロペルタ
- No.99 ティラノティタン
- No.124 バリオニクス
- No.138 ギラファティタン
- No.145 カムイサウルス
- No.150 メラクセス
- No.157 ブルハトカヨサウルス
- No.161 イクチオティタン
- No.165 オーストロポセイドン
- No.169 ヘリコプリオン
- No.177 ヤンチュアノサウルス
- No.186 ツィンタオサウルス
- No.189 ペンタケラトプス
- No.199 オクサライア

## 登録順の判定表

No.|種名|ID・実画像|判定|深刻度|目視所見
---:|---|---|---|---|---
1|ティラノサウルス|[tyranno](sprites/tyranno.png)|問題なし|低|大顎と小さな前肢、太い後脚が明瞭
2|トリケラトプス|[tricera](sprites/tricera.png)|問題なし|低|長い眉角二本と短い鼻角が分離
3|プテラノドン|[pteranodon](sprites/pteranodon.png)|問題なし|低|後方の長い冠と無歯の嘴が対になる
4|モササウルス|[mosasaurus](sprites/mosasaurus.png)|問題なし|低|長い歯列と太い尾びれで海生の大トカゲと読める
5|プレシオサウルス|[plesiosaurus](sprites/plesiosaurus.png)|問題なし|低|小頭から伸びる首と四枚のひれが明瞭
6|ケツァルコアトルス|[quetzalcoatlus](sprites/quetzalcoatlus.png)|要再構成|中|長い嘴に対し首が細く短く見え、No.3との違いを冠の有無に頼る
7|フェニックス|[phoenix](sprites/phoenix.png)|問題なし|低|炎状の尾羽と冠羽がつながる
8|ミクロラプトル|[microrap](sprites/microrap.png)|問題なし|低|後脚の羽と尾端の扇が明瞭
9|ヨルムンガンド|[jormungandr](sprites/jormungandr.png)|問題なし|低|波をまたいでとぐろを巻く大蛇
10|ヒドラ|[hydra](sprites/hydra.png)|問題なし|低|水面から扇状に蛇の首が分かれる
11|ディモルフォドン|[dimorphodon](sprites/dimorphodon.png)|問題なし|低|歯の出た短い顎と菱形の尾端
12|クラーケン|[kraken](sprites/kraken.png)|要再構成|低|巻いた腕は明瞭だが波の下端が水平に切れ、台座のように目立つ
13|黄龍|[kouryu](sprites/kouryu.png)|問題なし|低|金色の長い胴と雲を貫く四肢
14|バハムート|[bahamut](sprites/bahamut.png)|問題なし|低|青い鱗と金の棘に魚尾を合わせた竜姿
15|ファフニール|[fafnir](sprites/fafnir.png)|問題なし|低|緑の長胴に金の腹甲、低い四足姿勢
16|アジ・ダハーカ|[azidahaka](sprites/azidahaka.png)|問題なし|低|紫の三頭が上下に分かれる
17|テュフォン|[typhon](sprites/typhon.png)|問題なし|低|黒い翼の下で蛇状の下半身が絡む
18|黙示録の龍|[revelation](sprites/revelation.png)|要再構成|中|赤い多頭龍とは読めるが頭が翼の前で重なり、七頭と冠を追えない
19|創世龍|[soseiryu](sprites/soseiryu.png)|問題なし|低|星を散らした翼と光の環が一体
20|ベヒーモス|[behemoth](sprites/behemoth.png)|問題なし|低|重い前躯に岩のような背と巨角
21|スルト|[surtr](sprites/surtr.png)|問題なし|低|黒い角獣の背に炎の剣が立つ
22|ヨグ＝ソトース|[yog](sprites/yog.png)|要再構成|高|白金の翼が大半を占め、球体の集合や門を読み取れず天馬に近い
23|ドラゴン|[dragon](sprites/dragon.png)|問題なし|低|緑の西洋竜型の体に腹甲と巻き尾
24|デイノニクス|[deinonychus](sprites/deinonychus.png)|問題なし|低|跳びかかる足の鉤爪と長い腕
25|スピノサウルス|[spino](sprites/spino.png)|問題なし|低|背の高い帆と細長い顎
26|ヴェロキラプトル|[velo](sprites/velo.png)|要再構成|低|細い顎と足爪は見えるが前腕が裸で、No.24と羽の輪郭で区別できない
27|アロサウルス|[allo](sprites/allo.png)|要再構成|中|眼上の隆起が頭の線に埋もれ、平滑な頭の小型獣脚類に見える
28|ディロフォサウルス|[dilo](sprites/dilo.png)|要再構成|低|頭上の扇が一枚に重なり、対の冠の奥行きが弱い
29|カルノタウルス|[carno](sprites/carno.png)|問題なし|低|短い顔に角と極小の腕
30|イグアノドン|[iguano](sprites/iguano.png)|問題なし|低|伸ばした前肢に親指の突起が見える
31|オヴィラプトル|[ovirap](sprites/ovirap.png)|問題なし|低|嘴と冠、扇状の腕羽
32|ガリミムス|[galli](sprites/galli.png)|問題なし|低|長いすねと小頭で疾走姿勢が明瞭
33|パキケファロサウルス|[pachy](sprites/pachy.png)|問題なし|低|丸い頭頂と縁のこぶが分離
34|コリトサウルス|[corytho](sprites/corytho.png)|問題なし|低|半円の冠が頭を包む
35|ランベオサウルス|[lambeo](sprites/lambeo.png)|問題なし|低|後ろへ張り出す斧形の冠
36|パラサウロロフス|[parasau](sprites/parasau.png)|問題なし|低|後方へ曲がる長い管状の冠
37|マイアサウラ|[maia](sprites/maia.png)|要再構成|低|丸い顔に対し目の上の低い隆起が薄く、No.71と似る
38|エドモントサウルス|[edmontosaurus](sprites/edmontosaurus.png)|要再構成|低|幅広い嘴が細い先端に縮み、首から顔まで直線的
39|せなかの いた|[stego](sprites/stego.png)|問題なし|低|大きな背板と尾の棘が分離
40|よろい|[ankylo](sprites/ankylo.png)|問題なし|低|低い装甲と尾のハンマーが明瞭
41|ブラキオサウルス|[brachio](sprites/brachio.png)|問題なし|低|高い肩から立ち上がる首
42|ディプロドクス|[diplo](sprites/diplo.png)|問題なし|低|低い胴の両側に伸びる鞭尾と細首
43|ディメトロドン|[dimetrodon](sprites/dimetrodon.png)|問題なし|低|大きな帆と横に張る脚
44|プロトケラトプス|[proto](sprites/proto.png)|問題なし|低|短い襟と角のない大きな嘴
45|ケルベロス|[cerberus](sprites/cerberus.png)|要再構成|低|黒い三頭の顎がたてがみに溶け、奥の顔が追いにくい
46|キメラ|[chimera](sprites/chimera.png)|問題なし|低|獅子と山羊の頭に蛇尾
47|キリン|[kirin](sprites/kirin.png)|問題なし|低|一本角と青い鱗、金のたてがみ
48|テリジノサウルス|[therizino](sprites/therizino.png)|問題なし|低|羽毛の胴から長い鎌爪が離れて見える
49|グリフィン|[griffin](sprites/griffin.png)|問題なし|低|鷲の頭と翼に獅子の後躯
50|ペガサス|[pegasus](sprites/pegasus.png)|問題なし|低|白馬の左右に羽翼が開く
51|フェンリル|[fenrir](sprites/fenrir.png)|問題なし|低|厚い首毛と大きな狼の口
52|ギガノトサウルス|[giga](sprites/giga.png)|要再構成|低|長い頭は読めるが眼上から鼻筋の凹凸が弱くNo.53に近い
53|カルカロドントサウルス|[carcharo](sprites/carcharo.png)|問題なし|低|深い上顎と連続した歯列が目立つ
54|ユタラプトル|[utah](sprites/utah.png)|問題なし|低|太い羽腕と大きな足爪
55|アルゼンチノサウルス|[argentino](sprites/argentino.png)|問題なし|低|幅のある腹と柱状の脚に長い首
56|エラスモサウルス|[elasmosaurus](sprites/elasmosaurus.png)|問題なし|低|細く長い首が胴の上へ反る
57|デイノスクス|[deinosuchus](sprites/deinosuchus.png)|問題なし|低|幅のある顎と厚い背鱗
58|タルボサウルス|[tarbo](sprites/tarbo.png)|要再構成|高|首が長く細く、小さな頭と長い腕で大型ティラノ類の重さが消える
59|パタゴティタン|[patagotitan](sprites/patagotitan.png)|問題なし|低|立った首と腰の高さ、太い脚がまとまる
60|リオプレウロドン|[liopleurodon](sprites/liopleurodon.png)|問題なし|低|短い首から大きな歯のある顎が伸びる
61|ブロントサウルス|[bronto](sprites/bronto.png)|問題なし|低|太い首の付け根と長い尾
62|ボレアロペルタ|[borealopelta](sprites/borealopelta.png)|要再構成|低|肩の棘が背中の装甲列に重なり、横への張り出しが弱い
63|アベリサウルス|[abelisaurus](sprites/abelisaurus.png)|要再構成|高|No.1と胴・脚・腕の形がほぼ同じで、アベリサウルス類を思わせる深い顔と小さな腕が出ない
64|セイスモサウルス|[seismo](sprites/seismo.png)|問題なし|低|水平に長い尾と低く伸びる首
65|スティラコサウルス|[styraco](sprites/styraco.png)|問題なし|低|襟の長い棘と鼻角が分離
66|スティギモロク|[stygimoloch](sprites/stygimoloch.png)|問題なし|低|低い頭頂から後頭の棘が目立つ
67|アンフィセリアス|[amphicoelias](sprites/amphicoelias.png)|問題なし|低|小頭に対し首と尾が極端に長い
68|ランフォリンクス|[rhamphorhynchus](sprites/rhamphorhynchus.png)|問題なし|低|歯のある嘴と細長い尾の先のひし形
69|アーケオプテリクス|[archaeopteryx](sprites/archaeopteryx.png)|要再構成|高|翼を畳んだ鳥の丸い胴が支配的で、長い骨質尾や翼の爪が読めない
70|アパトサウルス|[apato](sprites/apato.png)|問題なし|低|太い首と低い肩、頑丈な胴
71|ハドロサウルス|[hadrosaurus](sprites/hadrosaurus.png)|問題なし|低|厚い胴と幅のある鴨嘴
72|プテロダクティルス|[pterodactylus](sprites/pterodactylus.png)|要再構成|中|後方に尖る冠と開いた嘴がNo.3に近く、小型で低い頭の印象が弱い
73|マンモス|[mammuthus](sprites/mammuthus.png)|問題なし|低|曲がった長い牙と背の毛
74|メガロドン|[megalodon](sprites/megalodon.png)|問題なし|低|大きく開く三角の顎と太いサメの胴
75|ダンクレオステウス|[dunkleosteus](sprites/dunkleosteus.png)|問題なし|低|頭の装甲板と刃状の顎
76|バシロサウルス|[basilosaurus](sprites/basilosaurus.png)|問題なし|低|蛇のように長い体と小さな後肢
77|リヴァイアサン|[livyatan](sprites/livyatan.png)|問題なし|低|巨大な四角い頭と上下の歯
78|アノマロカリス|[anomalocaris](sprites/anomalocaris.png)|問題なし|低|柄の先の目と左右の捕獲肢
79|アンモナイト|[ammonite](sprites/ammonite.png)|問題なし|低|渦巻く殻と開口部の触腕
80|コンプソグナトゥス|[compso](sprites/compso.png)|問題なし|低|細い体と長い尾で走る姿
81|アルバートサウルス|[albertosaurus](sprites/albertosaurus.png)|要再構成|中|短く丸い吻に眉の突起も薄く、No.92との違いが曖昧
82|トルヴォサウルス|[torvosaurus](sprites/torvosaurus.png)|問題なし|低|厚い吻と大きな前肢の爪
83|アランボウルギアニア|[arambourgiania](sprites/arambourgiania.png)|問題なし|低|極端に長く細い嘴と首
84|サルコスクス|[sarcosuchus](sprites/sarcosuchus.png)|問題なし|低|鼻先のふくらみと長いワニの体
85|テムノドントサウルス|[temnodontosaurus](sprites/temnodontosaurus.png)|問題なし|低|大きな目と歯を並べた細い吻
86|アクロカントサウルス|[acro](sprites/acro.png)|要再構成|中|首から腰の高い背が細かな鋸歯に縮み、胴の高さが平凡
87|サウロファガナクス|[saurophaganax](sprites/saurophaganax.png)|要再構成|中|頭が短く胴が深い一方、眼上の稜が弱くNo.82に近い
88|シンラプトル|[sinraptor](sprites/sinraptor.png)|問題なし|低|眉の張り出しと細い胴が見える
89|クリョロフォサウルス|[kryo](sprites/kryo.png)|問題なし|低|横に広がった波形の冠
90|イリタトル|[irritator](sprites/irritator.png)|要再構成|中|細い上下顎が背景に溶け、鼻筋の稜と顎先の膨らみが弱い
91|シャントゥンゴサウルス|[shantungo](sprites/shantungo.png)|問題なし|低|大きな腹と低い鼻の隆起
92|ゴルゴサウルス|[gorgosaurus](sprites/gorgosaurus.png)|要再構成|高|頭が極端に小さく首と脚が細いためNo.80に近い
93|ダスプレトサウルス|[daspletosaurus](sprites/daspletosaurus.png)|問題なし|低|深く頑丈な顎と太い首
94|ディノケイルス|[deinocheirus](sprites/deinocheirus.png)|問題なし|低|盛り上がる背と巨大な両腕に平たい嘴
95|マプサウルス|[mapusaurus](sprites/mapusaurus.png)|要再構成|高|狭い顎と細い胴、長い前腕で大型肉食種より小型の走者に見える
96|プリオサウルス|[pliosaurus](sprites/pliosaurus.png)|問題なし|低|太い短首と深い顎、大きなひれ
97|ショニサウルス|[shonisaurus](sprites/shonisaurus.png)|問題なし|低|太い魚体に小さな目と細い吻
98|ティロサウルス|[tylosaurus](sprites/tylosaurus.png)|問題なし|低|上顎先端の突起が歯列より前に出る
99|ティラノティタン|[tyrannotitan](sprites/tyrannotitan.png)|要再構成|低|頑丈な顎は見えるが頭上の稜が地色に紛れNo.93に近い
100|ラジャサウルス|[rajasaurus](sprites/rajasaurus.png)|問題なし|低|丸い頭頂に一本の突起と短い腕
101|バロサウルス|[barosaurus](sprites/barosaurus.png)|要再構成|中|首が立つ一方で尾が短く、長大な首尾の釣り合いがNo.61より弱い
102|プエルタサウルス|[puertasaurus](sprites/puertasaurus.png)|問題なし|低|太い柱脚と大きな胴が目立つ
103|エオトリケラトプス|[eotriceratops](sprites/eotriceratops.png)|要再構成|中|円い襟に対し眉角が一本の槍に重なり、短い鼻角との位置関係が曖昧
104|オルニトケイルス|[ornithocheirus](sprites/ornithocheirus.png)|要再構成|中|嘴の先の上下の丸い塊が強く、間に並ぶ歯が読みづらい
105|タラッソドロメウス|[thalassodromeus](sprites/thalassodromeus.png)|問題なし|低|高く尖った赤い冠が嘴と連続
106|ハイノサウルス|[hainosaurus](sprites/hainosaurus.png)|要再構成|中|太い頭は見えるが尾が細い弧で終わり、泳ぐ海生爬虫類より陸のトカゲに近い
107|タラソメドン|[thalassomedon](sprites/thalassomedon.png)|問題なし|低|丸い胴と反った長い首に四ひれ
108|マメンチサウルス|[mamenchi](sprites/mamenchi.png)|要再構成|中|首の長さが胴と同程度に見え、極端な長頸がNo.41から際立たない
109|サイカニア|[saichania](sprites/saichania.png)|問題なし|低|棘の並ぶ幅広の背に小さな尾槌
110|スコミムス|[scomimus](sprites/scomimus.png)|問題なし|低|長いワニ型の顎と大きな手爪
111|エウオプロケファルス|[euoplo](sprites/euoplo.png)|問題なし|低|丸い装甲に大きく節のある尾槌
112|トロサウルス|[torosaurus](sprites/torosaurus.png)|問題なし|低|長く傾いた襟と前へ伸びる眉角
113|ヒパクロサウルス|[hypacrosaurus](sprites/hypacrosaurus.png)|問題なし|低|高い冠が嘴の上に立つ
114|ダコタラプトル|[dakotaraptor](sprites/dakotaraptor.png)|問題なし|低|尾端の羽と腕羽、持ち上がる足爪
115|スーパーサウルス|[supersaurus](sprites/supersaurus.png)|要再構成|中|真横の首に比べ尾が短く、No.64と並ぶと長大な体の印象が弱い
116|ズール|[zuul](sprites/zuul.png)|問題なし|低|頬の棘と角張った背板、重い尾槌
117|ドレッドノータス|[dreadnoughtus](sprites/dreadnoughtus.png)|問題なし|低|太い首の基部と力強い肩
118|ニクトサウルス|[nyctosaurus](sprites/nyctosaurus.png)|問題なし|低|枝分かれした細い冠が翼から突出
119|タペヤラ|[tapejara](sprites/tapejara.png)|問題なし|低|丸い大冠と反り上がる嘴
120|ハツェゴプテリクス|[hatzegopteryx](sprites/hatzegopteryx.png)|要再構成|高|頭から嘴まで細く直線的で、頑丈な頭骨の印象がなくNo.6に近い
121|イクチオサウルス|[ichthyosaurus](sprites/ichthyosaurus.png)|問題なし|低|大きな眼と細い歯列、魚型の胴
122|クロノサウルス|[kronosaurus](sprites/kronosaurus.png)|問題なし|低|太い胴と大きな頭を短い首がつなぐ
123|ドロマエオサウルス|[dromaeosaurus](sprites/dromaeosaurus.png)|問題なし|低|扇状の腕羽と鎌状の足爪
124|バリオニクス|[baryonyx](sprites/baryonyx.png)|要再構成|低|長い顎は明瞭だが親指の鉤爪が他の指と重なりNo.110より弱い
125|パキリノサウルス|[pachyrhino](sprites/pachyrhino.png)|問題なし|低|鼻上の厚いこぶと曲がる襟飾り
126|アマルガサウルス|[amarga](sprites/amarga.png)|問題なし|低|頸部に長い棘の列が立つ
127|ネオヴェナトル|[neovenator](sprites/neovenator.png)|要再構成|中|頭と背が平滑で、細長い腕と走る姿勢に比べ大型肉食種の顎が弱い
128|ケラトサウルス|[cerato](sprites/cerato.png)|問題なし|低|鼻角と眼上の角が分離
129|ギガントラプトル|[gigantoraptor](sprites/gigantoraptor.png)|問題なし|低|長い脚と首に冠と大きな腕羽
130|コエロフィシス|[coelophysis](sprites/coelophysis.png)|問題なし|低|細い首が曲がり低い頭へ続く
131|マジュンガサウルス|[majunga](sprites/majunga.png)|問題なし|低|丸く深い顔と非常に短い腕
132|テノントサウルス|[tenonto](sprites/tenonto.png)|要再構成|高|太く長い尾が短く収まり、長い爪の腕と前傾姿勢で肉食種に見える
133|ステゴケラス|[stegoceras](sprites/stegoceras.png)|問題なし|低|頭頂ドームの縁に粒状の突起
134|トゥオジャンゴサウルス|[tuojiang](sprites/tuojiang.png)|問題なし|低|低い頭と背板から尾の棘へ続く輪郭
135|ニジェールサウルス|[niger](sprites/niger.png)|問題なし|低|地面すれすれの幅広い口
136|ストルティオミムス|[struthio](sprites/struthio.png)|問題なし|低|小頭と長い脚で軽い走りが読める
137|ドラコレックス|[dracorex](sprites/dracorex.png)|問題なし|低|平らな頭から後方に長い棘
138|ギラファティタン|[giraffatitan](sprites/giraffatitan.png)|要再構成|低|肩の高さは読めるが頭が細く鼻の盛り上がりがNo.41より弱い
139|フタバサウルス|[futabasaurus](sprites/futabasaurus.png)|要再構成|中|胴と奥のひれが同じ明度で重なり、四ひれと首の境界が曖昧
140|ケントロサウルス|[kentro](sprites/kentro.png)|問題なし|低|前半の板から後半の長い棘へと変化
141|カマラサウルス|[camara](sprites/camara.png)|問題なし|低|箱形の顔と短い太首
142|トロオドン|[troodon](sprites/troodon.png)|問題なし|低|長い脚の蹴りと尾の羽束が明瞭
143|プシッタコサウルス|[psittaco](sprites/psittaco.png)|問題なし|低|オウム状の嘴と尾の剛毛
144|ヒプシロフォドン|[hypsilo](sprites/hypsilo.png)|問題なし|低|小さな嘴と長いすねが分離
145|カムイサウルス|[kamui](sprites/kamui.png)|要再構成|低|後頭の突起が細く、嘴の上下が平行な棒に見える
146|シノケラトプス|[sinocera](sprites/sinocera.png)|問題なし|低|短い鼻角と襟の縁飾り
147|ムッタブラサウルス|[mutta](sprites/mutta.png)|問題なし|低|丸く張り出した鼻と太い前肢
148|ヅンガリプテルス|[dsungaripterus](sprites/dsungaripterus.png)|問題なし|低|上に反る嘴の先と頭上の冠
149|ミラガイア|[miragaia](sprites/miragaia.png)|問題なし|低|長い首に沿う小板と肩の棘
150|メラクセス|[meraxes](sprites/meraxes.png)|要再構成|低|眼の上の凹凸が弱く、長い歯列がNo.53との差を隠す
151|シアッツ|[siats](sprites/siats.png)|要再構成|中|首から頭が細く、小さな腕以外に大型の捕食者らしい重さが乏しい
152|スコサウルス|[suchosaurus](sprites/suchosaurus.png)|問題なし|低|細い顎先の膨らみと大きな手爪
153|アーケオルニトミムス|[archaeornithomimus](sprites/archaeornithomimus.png)|問題なし|低|走鳥型の長い脚に腕と尾の羽
154|ジュチェンゴサウルス|[zhuchengosaurus](sprites/zhuchengosaurus.png)|要再構成|高|嘴が高く鉤状で前肢も小さく、No.91に近い大型鴨嘴類の輪郭が崩れる
155|シンジャンティタン|[xinjiangtitan](sprites/xinjiangtitan.png)|問題なし|低|長く直線的な首と高い肩
156|ルヤンゴサウルス|[ruyangosaurus](sprites/ruyangosaurus.png)|要再構成|中|首と尾がともに短く先細りし、長頸類の中でも胴だけが大きく目立つ
157|ブルハトカヨサウルス|[bruhathkayosaurus](sprites/bruhathkayosaurus.png)|要再構成|低|大きな胴に対して足と顔の陰影が淡く、No.158との区別が色に偏る
158|アルギロサウルス|[argyrosaurus](sprites/argyrosaurus.png)|問題なし|低|太い首から肩、腹に続く重い体
159|メンドサウルス|[mendozasaurus](sprites/mendozasaurus.png)|要再構成|高|頭が地面近くで胴とほぼ直結し、長頸類より甲竜のように見える
160|ティタノケラトプス|[titanoceratops](sprites/titanoceratops.png)|問題なし|低|長い眉角と大きな襟が上向きに開く
161|イクチオティタン|[ichthyotitan](sprites/ichthyotitan.png)|要再構成|低|巨大な魚体は明瞭だが尾びれが小さく背景と重なると消えやすい
162|タラットアルコン|[thalattoarchon](sprites/thalattoarchon.png)|問題なし|低|短い首と深く裂けた大顎
163|ディロサウルス|[dyrosaurus](sprites/dyrosaurus.png)|要再構成|高|鼻先から尾までワニ型で脚が横に開き、小型二足草食種と読めない
164|ゲオステルンベルギア|[geosternbergia](sprites/geosternbergia.png)|問題なし|低|直立する尖った冠と細長い嘴
165|オーストロポセイドン|[austroposeidon](sprites/austroposeidon.png)|要再構成|低|首と胴は大きいが尾の先細りが早く、No.55と同じ外形に寄る
166|スミロドン|[smilodon](sprites/smilodon.png)|問題なし|低|上顎から長い二本の牙が下がる
167|ドエディクルス|[doedicurus](sprites/doedicurus.png)|問題なし|低|丸い甲羅と棘の尾槌が分離
168|エラスモテリウム|[elasmotherium](sprites/elasmotherium.png)|問題なし|低|巨大な一本角に肩のこぶ
169|ヘリコプリオン|[helicoprion](sprites/helicoprion.png)|要再構成|低|下顎の歯の渦が白い点の塊になり、口から離れて見える
170|三葉虫|[trilobite](sprites/trilobite.png)|問題なし|低|頭盾と三列の節が明瞭
171|シーラカンス|[coelacanth](sprites/coelacanth.png)|問題なし|低|三つに分かれる尾と肉厚のひれ
172|パラリティタン|[paralititan](sprites/paralititan.png)|問題なし|低|肩より長く伸びる首と小頭
173|アキレオバートル|[achillobator](sprites/achillobator.png)|問題なし|低|太い足の鉤爪と尾の羽束
174|カロノサウルス|[charonosaurus](sprites/charonosaurus.png)|要再構成|高|丸い後頭部で終わり、図鑑にある後方へ伸びる長い冠が見えない
175|ブラカウケニウス|[brachauchenius](sprites/brachauchenius.png)|問題なし|低|短首に大きな顎と長いひれ
176|カスモサウルス|[chasmo](sprites/chasmo.png)|問題なし|低|窓の大きな襟が後方へ開く
177|ヤンチュアノサウルス|[yangchuano](sprites/yangchuano.png)|要再構成|低|鼻筋の突起が小さく、No.152に似た長い吻が目立ちすぎる
178|コンカヴェナトル|[conca](sprites/conca.png)|要再構成|高|腰のこぶが低い段差にとどまり、頭と脚はNo.1に酷似
179|ナーストケラトプス|[nasuto](sprites/nasuto.png)|問題なし|低|大きく前へ曲がる眉角
180|エイニオサウルス|[einio](sprites/einio.png)|要再構成|中|襟の棘が強い一方で前向きの鼻角が細く顔の線と重なる
181|セントロサウルス|[centro](sprites/centro.png)|問題なし|低|一本の大きな鼻角と短い襟
182|オウラノサウルス|[ourano](sprites/ourano.png)|問題なし|低|高い背の列と平たい嘴
183|タルキア|[tarchia](sprites/tarchia.png)|問題なし|低|棘のある装甲と尾の先の塊
184|アカントフォリス|[acanthopholis](sprites/acanthopholis.png)|問題なし|低|首と肩の棘が低い背を縁取る
185|オロロティタン|[olorotitan](sprites/olorotitan.png)|問題なし|低|扇形の大冠が後頭に広がる
186|ツィンタオサウルス|[tsintao](sprites/tsintao.png)|要再構成|低|頭頂の長い冠が一本の細線で、縮小すると角に見える
187|アルティリヌス|[altirhinus](sprites/altirhinus.png)|問題なし|低|鼻上の大きな隆起と幅広い嘴
188|シュノサウルス|[shuno](sprites/shuno.png)|問題なし|低|長い首と尾端の丸い槌
189|ペンタケラトプス|[pentaceratops](sprites/pentaceratops.png)|要再構成|低|襟は高いが頬角が顎に重なり、眉角以外の突起が読みにくい
190|サウロポセイドン|[sauroposeidon](sprites/sauroposeidon.png)|問題なし|低|高い前躯と長く傾斜する首
191|メガラプトル|[megaraptor](sprites/megaraptor.png)|問題なし|低|長い前肢の巨大な鉤爪が独立
192|トゥリアサウルス|[turiasaurus](sprites/turiasaurus.png)|要再構成|中|頭と首が細く、胴も浅いため大型で頑丈な四肢より軽さが勝る
193|ディアブロケラトプス|[diabloceratops](sprites/diabloceratops.png)|問題なし|低|襟から上へ反る二本の角
194|トロペオグナトゥス|[tropeognathus](sprites/tropeognathus.png)|問題なし|低|上下の嘴に黄色い竜骨状の突起
195|ズケンティラヌス|[zuchengtyrannus](sprites/zuchengtyrannus.png)|問題なし|低|深い顔と太い首、短い腕
196|シノティラヌス|[sinotyrannus](sprites/sinotyrannus.png)|問題なし|低|羽毛の縁取りと長い手指
197|チランタイサウルス|[chilantaisaurus](sprites/chilantaisaurus.png)|問題なし|低|大きな前爪と細長い頭が分離
198|スコルピオヴェナトル|[skorpiovenator](sprites/skorpiovenator.png)|問題なし|低|ごつごつした短い顔と極小の腕
199|オクサライア|[oxalaia](sprites/oxalaia.png)|要再構成|低|細い顎は読めるが帆の縦縞が強く、No.25との差が色に偏る
200|エオカルカリア|[eocarcharia](sprites/eocarcharia.png)|要再構成|中|長く平行な上下顎に歯が埋もれ、前顎の鋭い歯と眼上の張りが弱い

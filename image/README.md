# 画像の差し替え方

このフォルダの画像を、自分の画像に入れかえると、ゲームの絵が変わります。
**同じ名前で上書きするだけ**です。最初から入っているのは、今のドット絵から作った見本です。

## 置き場所
`image` フォルダごと、ゲームの `index.html` と同じ場所に置きます（Ver. 3.6.1 から使えます）。

```
てのひらどうぶつ図鑑/
├ index.html
└ image/
   ├ face_adult/   大人の顔（オスとメスで同じ画像）
   │  └ lion/      happy.png  calm.png  hungry.png  lonely.png
   ├ face_child/   赤ちゃん・子どもの顔
   │  └ lion/      happy.png  calm.png  hungry.png  lonely.png
   ├ place/        動物の後ろの背景
   ├ map/          マップ全体の背景
   └ check.html    入れた画像を一覧で確かめるページ
```

## 1. 動物の顔（1種類に8枚）
動物をたたいたとき、上の画面に出ます。

| ファイル名 | 気持ち | 機嫌の数 |
|---|---|---|
| `happy.png` | ごきげん | 85〜100 |
| `calm.png` | おちついている | 60〜84 |
| `hungry.png` | おなかがすいた | 35〜59 |
| `lonely.png` | さびしい | 0〜34 |

- 大きさは**正方形**がおすすめです（256×256 〜 512×512 くらい）。
- 背景を**透明**にした PNG にすると、後ろに「動物の後ろの背景」が見えます。
- 4枚のうち一部だけでもかまいません。画像がない気持ちのときは、今までの動くドット絵が出ます。

## 2. 動物の後ろの背景（place）
動物の顔の後ろと、図鑑の絵の後ろに出ます。エリアごとに1枚です。
- 例：森なら `place/forest.png`。大きさは 600×450 くらい。枠に合わせて、はしが切れることがあります。
- 季節で変えたいときは `forest_spring.png` `forest_summer.png` `forest_autumn.png` `forest_winter.png` も使えます。

## 3. マップ全体の背景（map）
動物が歩く場所の絵です。
- 大きさは **720×520**。ちがう大きさの画像は、この大きさに合わせて縮めます。ゲームの中ではドット絵のような、あらい表示になります。
- 四季で変わるエリアは `forest_spring.png` のように4枚あります。1枚だけにしたいときは、**4枚を消して** `forest.png` を入れます。
- 池や川、海の場所は、見本と同じ位置に描いてください。動物は、見本の水の場所で泳ぎます。
- ひろば（`plaza.png`）も入れられますが、入れると「模様替え」の地面・さく・明かりは出なくなります。まん中のかざりは出ます。

## 使える画像の種類
`.png` `.webp` `.jpg` の3つです。同じ名前の画像がいくつもあるときは、png、webp、jpg の順で使います。

## GitHub にアップロードするとき
- GitHub のページから一度に送れるのは **100個まで**です。見本を全部送る必要はありません。**変えた画像だけ**を、同じフォルダの形のまま送れば大丈夫です。
- 全部送りたいときは、GitHub Desktop を使うと一度に送れます。
- 送ったあと、反映まで数分かかることがあります。

## うまく変わらないとき
- `check.html` を開くと、入っている画像が一覧で見られます。
- 名前は**すべて半角の小文字**です（`Happy.PNG` は使えません）。
- ゲームを開いたままのときは、一度読み直してください。
- パソコンで `index.html` を直接開いているときは、差し替えたマップの写真は撮れません。GitHub などに置くと撮れます。

## エリアの名前

| エリア | ファイル名 | マップの見本 |
|---|---|---|
| 森 | `forest` | 4枚（季節ごと） |
| 草原 | `savanna` | 4枚（季節ごと） |
| 水辺 | `waterside` | 4枚（季節ごと） |
| 雪原 | `snowfield` | 4枚（季節ごと） |
| 里山 | `satoyama` | 4枚（季節ごと） |
| 砂漠 | `desert` | 4枚（季節ごと） |
| 高山 | `alpine` | 4枚（季節ごと） |
| ジャングル | `jungle` | 1枚 |
| アマゾン | `amazon` | 1枚 |
| オセアニア | `oceania` | 1枚 |
| 海 | `sea` | 1枚 |
| 南極 | `antarctic` | 1枚 |
| 牧場 | `farm` | 4枚（季節ごと） |
| 大平原 | `prairie` | 4枚（季節ごと） |
| ステップ | `steppe` | 4枚（季節ごと） |
| アフリカの森 | `congo` | 1枚 |
| マダガスカル | `madagascar` | 1枚 |
| 地下の世界 | `underground` | 1枚 |
| マングローブ | `mangrove` | 1枚 |
| 深海 | `deepsea` | 1枚 |
| ガラパゴス | `galapagos` | 1枚 |
| ニュージーランド | `newzealand` | 1枚 |
| ひろば | `plaza` | 見本なし |

## 動物のフォルダの名前

### 森（forest）

| 動物 | フォルダの名前 |
|---|---|
| リス | `squirrel` |
| シカ | `deer` |
| キツネ | `fox` |
| クマ | `bear` |
| フクロウ | `owl` |
| オオカミ | `wolf` |
| アライグマ | `raccoon` |
| ヘラジカ | `moose` |
| ハリネズミ | `hedgehog` |
| オオヤマネコ | `lynx` |

### 草原（savanna）

| 動物 | フォルダの名前 |
|---|---|
| ウサギ | `rabbit` |
| シマウマ | `zebra` |
| キリン | `giraffe` |
| ゾウ | `elephant` |
| ライオン | `lion` |
| チーター | `cheetah` |
| クロサイ | `rhino` |
| ミーアキャット | `meerkat` |
| ダチョウ | `ostrich` |
| リカオン | `wilddog` |

### 水辺（waterside）

| 動物 | フォルダの名前 |
|---|---|
| カピバラ | `capybara` |
| カワウソ | `otter` |
| フラミンゴ | `flamingo` |
| カバ | `hippo` |
| ワニ | `crocodile` |
| ビーバー | `beaver` |
| ハシビロコウ | `shoebill` |
| ハクチョウ | `swan` |
| ペリカン | `pelican` |
| カワセミ | `kingfisher` |

### 雪原（snowfield）

| 動物 | フォルダの名前 |
|---|---|
| ペンギン | `penguin` |
| アザラシ | `seal` |
| トナカイ | `reindeer` |
| ホッキョクギツネ | `arcticfox` |
| ホッキョクグマ | `polarbear` |
| セイウチ | `walrus` |
| シロフクロウ | `snowyowl` |
| ホッキョクウサギ | `arctichare` |
| ジャコウウシ | `muskox` |
| クズリ | `wolverine` |

### 里山（satoyama）

| 動物 | フォルダの名前 |
|---|---|
| タヌキ | `tanuki` |
| ニホンザル | `macaque` |
| イノシシ | `boar` |
| ニホンアナグマ | `badger` |
| ムササビ | `musasabi` |
| ホンドテン | `marten` |
| ツシマヤマネコ | `leopardcat` |
| コウノトリ | `stork` |
| ヤマネ | `dormouse` |
| キジ | `pheasant` |

### 砂漠（desert）

| 動物 | フォルダの名前 |
|---|---|
| フェネック | `fennec` |
| ヒトコブラクダ | `dromedary` |
| フタコブラクダ | `bactrian` |
| トビネズミ | `jerboa` |
| スナネコ | `sandcat` |
| アラビアオリックス | `oryx` |
| ケヅメリクガメ | `tortoise` |
| オオミチバシリ | `roadrunner` |
| アルマジロトカゲ | `armadillolizard` |
| プロングホーン | `pronghorn` |

### 高山（alpine）

| 動物 | フォルダの名前 |
|---|---|
| ユキヒョウ | `snowleopard` |
| レッサーパンダ | `redpanda` |
| ジャイアントパンダ | `panda` |
| ライチョウ | `ptarmigan` |
| ニホンカモシカ | `serow` |
| オコジョ | `stoat` |
| ゴールデンターキン | `takin` |
| ビクーニャ | `vicuna` |
| コンドル | `condor` |
| ナキウサギ | `pika` |

### ジャングル（jungle）

| 動物 | フォルダの名前 |
|---|---|
| マレーバク | `tapir` |
| トラ | `tiger` |
| オランウータン | `orangutan` |
| チンパンジー | `chimpanzee` |
| ゴリラ | `gorilla` |
| オカピ | `okapi` |
| ビントロング | `binturong` |
| サイチョウ | `hornbill` |
| テングザル | `proboscis` |
| ウンピョウ | `cloudedleopard` |

### アマゾン（amazon）

| 動物 | フォルダの名前 |
|---|---|
| リスザル | `squirrelmonkey` |
| ジャガー | `jaguar` |
| ナマケモノ | `sloth` |
| オオアリクイ | `anteater` |
| オオハシ | `toucan` |
| コンゴウインコ | `macaw` |
| アルマジロ | `armadillo` |
| ヤドクガエル | `dartfrog` |
| キンカジュー | `kinkajou` |
| ヤブイヌ | `bushdog` |

### オセアニア（oceania）

| 動物 | フォルダの名前 |
|---|---|
| カンガルー | `kangaroo` |
| コアラ | `koala` |
| ウォンバット | `wombat` |
| カモノハシ | `platypus` |
| タスマニアデビル | `devil` |
| クオッカ | `quokka` |
| ハリモグラ | `echidna` |
| エミュー | `emu` |
| ワライカワセミ | `kookaburra` |
| フクロモモンガ | `sugarglider` |

### 海（sea）

| 動物 | フォルダの名前 |
|---|---|
| イルカ | `dolphin` |
| シャチ | `orca` |
| ラッコ | `seaotter` |
| アシカ | `sealion` |
| ウミガメ | `seaturtle` |
| ジンベエザメ | `whaleshark` |
| マンタ | `manta` |
| ザトウクジラ | `humpback` |
| タコ | `octopus` |
| カクレクマノミ | `clownfish` |

### 南極（antarctic）

| 動物 | フォルダの名前 |
|---|---|
| アデリーペンギン | `adelie` |
| ヒゲペンギン | `chinstrap` |
| ジェンツーペンギン | `gentoo` |
| イワトビペンギン | `rockhopper` |
| オウサマペンギン | `kingpenguin` |
| ウェッデルアザラシ | `weddell` |
| ヒョウアザラシ | `leopardseal` |
| ゾウアザラシ | `elephantseal` |
| トウゾクカモメ | `skua` |
| ワタリアホウドリ | `albatross` |

### 牧場（farm）

| 動物 | フォルダの名前 |
|---|---|
| ヒツジ | `sheep` |
| ウマ | `horse` |
| ウシ | `cow` |
| ブタ | `pig` |
| ヤギ | `goat` |
| ニワトリ | `chicken` |
| アヒル | `duck` |
| ロバ | `donkey` |
| アルパカ | `alpaca` |
| ボーダーコリー | `collie` |

### 大平原（prairie）

| 動物 | フォルダの名前 |
|---|---|
| プレーリードッグ | `prairiedog` |
| アメリカバイソン | `bison` |
| コヨーテ | `coyote` |
| アメリカアナグマ | `amebadger` |
| クロアシイタチ | `ferret` |
| アナホリフクロウ | `burrowowl` |
| シマスカンク | `skunk` |
| シチメンチョウ | `turkey` |
| ピューマ | `puma` |
| ハクトウワシ | `eagle` |

### ステップ（steppe）

| 動物 | フォルダの名前 |
|---|---|
| ジャンガリアンハムスター | `hamster` |
| タルバガン | `tarbagan` |
| マヌルネコ | `manul` |
| モウコノウマ | `takhi` |
| サイガ | `saiga` |
| コサックギツネ | `corsac` |
| クーラン | `kulan` |
| アネハヅル | `demoiselle` |
| ノガン | `bustard` |
| イヌワシ | `goldeneagle` |

### アフリカの森（congo）

| 動物 | フォルダの名前 |
|---|---|
| ショウガラゴ | `galago` |
| マンドリル | `mandrill` |
| ボンゴ | `bongo` |
| コビトカバ | `pygmyhippo` |
| ヨウム | `greyparrot` |
| ヒョウ | `leopard` |
| ボノボ | `bonobo` |
| アビシニアコロブス | `colobus` |
| ゴライアスガエル | `goliathfrog` |
| カンムリエボシドリ | `turaco` |

### マダガスカル（madagascar）

| 動物 | フォルダの名前 |
|---|---|
| ワオキツネザル | `ringtail` |
| ベローシファカ | `sifaka` |
| アイアイ | `ayeaye` |
| インドリ | `indri` |
| フォッサ | `fossa` |
| パンサーカメレオン | `chameleon` |
| エダハヘラオヤモリ | `leafgecko` |
| ホウシャガメ | `radiated` |
| シマテンレック | `tenrec` |
| ハイイロネズミキツネザル | `mouselemur` |

### 地下の世界（underground）

| 動物 | フォルダの名前 |
|---|---|
| アズマモグラ | `mole` |
| ハダカデバネズミ | `molerat` |
| ホシバナモグラ | `starmole` |
| キクガシラコウモリ | `horsebat` |
| ホライモリ | `olm` |
| ブラインドケーブフィッシュ | `blindfish` |
| アブラヨタカ | `oilbird` |
| ツチブタ | `aardvark` |
| センザンコウ | `pangolin` |
| チスイコウモリ | `vampire` |

### マングローブ（mangrove）

| 動物 | フォルダの名前 |
|---|---|
| トビハゼ | `mudskipper` |
| シオマネキ | `fiddler` |
| カブトガニ | `horseshoecrab` |
| コツメカワウソ | `smallotter` |
| スナドリネコ | `fishingcat` |
| カニクイザル | `crabmacaque` |
| ミズオオトカゲ | `monitor` |
| アメリカマナティー | `manatee` |
| イリオモテヤマネコ | `iriomotecat` |
| クロツラヘラサギ | `spoonbill` |

### 深海（deepsea）

| 動物 | フォルダの名前 |
|---|---|
| メンダコ | `mendako` |
| ダイオウグソクムシ | `isopod` |
| タカアシガニ | `spidercrab` |
| チョウチンアンコウ | `anglerfish` |
| デメニギス | `barreleye` |
| コウモリダコ | `vampsquid` |
| ラブカ | `frillshark` |
| リュウグウノツカイ | `oarfish` |
| ダイオウイカ | `giantsquid` |
| マッコウクジラ | `spermwhale` |

### ガラパゴス（galapagos）

| 動物 | フォルダの名前 |
|---|---|
| ガラパゴスゾウガメ | `gtortoise` |
| ウミイグアナ | `marineiguana` |
| アオアシカツオドリ | `booby` |
| ガラパゴスペンギン | `galapenguin` |
| ガラパゴスリクイグアナ | `landiguana` |
| ダーウィンフィンチ | `finch` |
| ガラパゴスコバネウ | `cormorant` |
| アメリカグンカンドリ | `frigatebird` |
| ガラパゴスアシカ | `gsealion` |
| サリーライトフットクラブ | `sallycrab` |

### ニュージーランド（newzealand）

| 動物 | フォルダの名前 |
|---|---|
| キーウィ | `kiwi` |
| カカポ | `kakapo` |
| ケア | `kea` |
| タカヘ | `takahe` |
| ムカシトカゲ | `tuatara` |
| コガタペンギン | `littlepenguin` |
| エリマキミツスイ | `tui` |
| ジャイアントウェタ | `weta` |
| ツギホコウモリ | `shortbat` |
| セグロミヤコドリ | `oystercatcher` |

# BGMのファイルを入れるフォルダ

ここに音声ファイルを入れると、ゲームの曲が変わります。**1曲だけでも大丈夫です。** 入れていない場所は、内蔵の曲が流れます。

## 入れ方
1. 曲をダウンロードし、下の表の名前に変える（例：森の曲なら `forest.mp3`。すべて半角の小文字）
2. このフォルダに入れる（GitHubの場合は、このフォルダを開いて「Add file → Upload files」）
3. ゲームを開き直す。メインメニュー → 設定 →「ファイルを確かめる」で、見つかったファイルが出る

内蔵の曲に戻したいときは、ファイルを消すだけです。

## ファイルの名前
| 場所 | 昼（ふだん） | 夜（なくてもよい） |
|---|---|---|
| タイトル画面 | `title.mp3` |  |
| メインメニュー | `menu.mp3` |  |
| 森 | `forest.mp3` | `forest_night.mp3` |
| 草原 | `savanna.mp3` | `savanna_night.mp3` |
| 水辺 | `waterside.mp3` | `waterside_night.mp3` |
| 雪原 | `snowfield.mp3` | `snowfield_night.mp3` |
| 里山 | `satoyama.mp3` | `satoyama_night.mp3` |
| 牧場 | `farm.mp3` | `farm_night.mp3` |
| 大平原 | `prairie.mp3` | `prairie_night.mp3` |
| 砂漠 | `desert.mp3` | `desert_night.mp3` |
| 高山 | `alpine.mp3` | `alpine_night.mp3` |
| ジャングル | `jungle.mp3` | `jungle_night.mp3` |
| アマゾン | `amazon.mp3` | `amazon_night.mp3` |
| オセアニア | `oceania.mp3` | `oceania_night.mp3` |
| 海 | `sea.mp3` | `sea_night.mp3` |
| 南極 | `antarctic.mp3` | `antarctic_night.mp3` |
| ステップ | `steppe.mp3` | `steppe_night.mp3` |
| アフリカの森 | `congo.mp3` | `congo_night.mp3` |
| マダガスカル | `madagascar.mp3` | `madagascar_night.mp3` |
| 地下の世界 | `underground.mp3` | `underground_night.mp3` |
| マングローブ | `mangrove.mp3` | `mangrove_night.mp3` |
| 深海 | `deepsea.mp3` | `deepsea_night.mp3` |
| ガラパゴス | `galapagos.mp3` | `galapagos_night.mp3` |
| ニュージーランド | `newzealand.mp3` | `newzealand_night.mp3` |
| ひろば | `plaza.mp3` | `plaza_night.mp3` |

牧場・大平原と、それより後に追加した場所は、`list.js` に行がなくても、上の名前のファイルを入れるだけで鳴ります（Ver. 3.1.0 から後に追加した場所）。ほかの形式（ogg など）を使うときは、`list.js` に `farm: 'farm.ogg',` のような行を足してください。

## ファイルの目安
- 形式は **MP3** がおすすめ（ogg・wav・m4a も使えます。そのときは `list.js` の名前も直す）
- 1曲 1〜3分、5MB以下。長い曲は、スマホで始まるまで時間がかかります
- くり返して流れるので、「ループ」と書かれた曲が向いています

## 音量と作者名
`list.js` をメモ帳などで開いて書きます。

```js
  volume: {
    'bgm/forest.mp3': 0.7,
    'env/rain.mp3': 0.5,
  },
  credits: [
    'Music by Yanni Ziangos a.k.a. YannZ（CC BY 4.0）',
  ],
```

- 音量は 1 がふつう、0.5 で半分です
- 作者名は、ゲームの設定に表示されます
- 直したあとに曲が変わらなくなったら、`'` や `,` が消えていないか確かめてください（書きまちがいがあっても、内蔵の曲で遊べます）

## 気をつけること
GitHubで公開すると、音声ファイルもだれでもダウンロードできる状態になります。使う前に、配布サイトの規約で「ゲームへの組み込み」と「ファイルがそのまま見える形での公開」ができるかを確かめてください。

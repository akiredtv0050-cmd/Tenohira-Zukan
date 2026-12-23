# 環境音のファイルを入れるフォルダ

森のさえずり、波、風などの音を入れると、BGMと重なって流れます。**なくても遊べます。** 入れていない場所では、環境音は鳴りません。

| 場所 | 昼（ふだん） | 夜（なくてもよい） |
|---|---|---|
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
| 雨の日（海のほかの全エリア） | `rain.mp3` | |

- 雨の日は、エリアの音の代わりに `rain.mp3` が流れます。入れていなければ、内蔵の雨の音です
- 音の大きさは、設定の「効果音（SE）」に合わせて変わります。1つずつ直すときは `bgm/list.js` の volume に書きます
- 入れ方とファイルの目安は、`bgm` フォルダの README.md と同じです

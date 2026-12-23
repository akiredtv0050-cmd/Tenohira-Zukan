// ===== BGM・環境音のリスト =====
// ふだんは、このファイルを書きかえる必要はありません。
// 下に書いてある名前の音声ファイルを「bgm」「env」フォルダに入れるだけで、その曲に変わります。
// ファイルがない場所は、ゲームに内蔵の曲が流れます。
//
// 書きかえるとき：' ' の中だけを直し、行の終わりの , は消さないでください。
// MP3 のほかに ogg・wav・m4a も使えます（例：'forest.ogg'）。iPhone でも確実に鳴らすなら MP3 がおすすめです。
window.BGM_LIST = {

  // BGM（「bgm」フォルダに入れる）
  bgm: {
    title: 'title.mp3',           // タイトル画面
    menu: 'menu.mp3',             // メインメニュー
    forest: 'forest.mp3',         // 森
    forest_night: 'forest_night.mp3',       // 森（夜）なければ昼と同じ
    savanna: 'savanna.mp3',       // 草原
    savanna_night: 'savanna_night.mp3',     // 草原（夜）なければ昼と同じ
    waterside: 'waterside.mp3',   // 水辺
    waterside_night: 'waterside_night.mp3', // 水辺（夜）なければ昼と同じ
    snowfield: 'snowfield.mp3',   // 雪原
    snowfield_night: 'snowfield_night.mp3', // 雪原（夜）なければ昼と同じ
    satoyama: 'satoyama.mp3',     // 里山
    satoyama_night: 'satoyama_night.mp3',   // 里山（夜）なければ昼と同じ
    desert: 'desert.mp3',         // 砂漠
    desert_night: 'desert_night.mp3',       // 砂漠（夜）なければ昼と同じ
    alpine: 'alpine.mp3',         // 高山
    alpine_night: 'alpine_night.mp3',       // 高山（夜）なければ昼と同じ
    jungle: 'jungle.mp3',         // ジャングル
    jungle_night: 'jungle_night.mp3',       // ジャングル（夜）なければ昼と同じ
    amazon: 'amazon.mp3',         // アマゾン
    amazon_night: 'amazon_night.mp3',       // アマゾン（夜）なければ昼と同じ
    oceania: 'oceania.mp3',       // オセアニア
    oceania_night: 'oceania_night.mp3',     // オセアニア（夜）なければ昼と同じ
    sea: 'sea.mp3',               // 海
    sea_night: 'sea_night.mp3',             // 海（夜）なければ昼と同じ
    antarctic: 'antarctic.mp3',   // 南極
    antarctic_night: 'antarctic_night.mp3', // 南極（夜）なければ昼と同じ
    plaza: 'plaza.mp3',           // ひろば
    plaza_night: 'plaza_night.mp3',         // ひろば（夜）なければ昼と同じ
  },

  // 環境音（「env」フォルダに入れる）。BGMと重なって流れます
  env: {
    forest: 'forest.mp3',         // 森
    forest_night: 'forest_night.mp3',       // 森（夜）なければ昼と同じ
    savanna: 'savanna.mp3',       // 草原
    savanna_night: 'savanna_night.mp3',     // 草原（夜）なければ昼と同じ
    waterside: 'waterside.mp3',   // 水辺
    waterside_night: 'waterside_night.mp3', // 水辺（夜）なければ昼と同じ
    snowfield: 'snowfield.mp3',   // 雪原
    snowfield_night: 'snowfield_night.mp3', // 雪原（夜）なければ昼と同じ
    satoyama: 'satoyama.mp3',     // 里山
    satoyama_night: 'satoyama_night.mp3',   // 里山（夜）なければ昼と同じ
    desert: 'desert.mp3',         // 砂漠
    desert_night: 'desert_night.mp3',       // 砂漠（夜）なければ昼と同じ
    alpine: 'alpine.mp3',         // 高山
    alpine_night: 'alpine_night.mp3',       // 高山（夜）なければ昼と同じ
    jungle: 'jungle.mp3',         // ジャングル
    jungle_night: 'jungle_night.mp3',       // ジャングル（夜）なければ昼と同じ
    amazon: 'amazon.mp3',         // アマゾン
    amazon_night: 'amazon_night.mp3',       // アマゾン（夜）なければ昼と同じ
    oceania: 'oceania.mp3',       // オセアニア
    oceania_night: 'oceania_night.mp3',     // オセアニア（夜）なければ昼と同じ
    sea: 'sea.mp3',               // 海
    sea_night: 'sea_night.mp3',             // 海（夜）なければ昼と同じ
    antarctic: 'antarctic.mp3',   // 南極
    antarctic_night: 'antarctic_night.mp3', // 南極（夜）なければ昼と同じ
    plaza: 'plaza.mp3',           // ひろば
    plaza_night: 'plaza_night.mp3',         // ひろば（夜）なければ昼と同じ
    rain: 'rain.mp3',             // 雨の日（どのエリアでも、エリアの音の代わりに流れる）
  },

  // 音の大きさを変えたいファイル。1 がふつう、0.5 で半分、最大 2
  volume: {
    // 'bgm/forest.mp3': 0.7,
    // 'env/rain.mp3': 0.5,
  },

  // 作者の名前。ゲームの「設定」に表示されます（CC BY の曲は、必ず書いてください）
  credits: [
    // '曲名／作者名（CC BY 4.0）https://…',
  ],
};

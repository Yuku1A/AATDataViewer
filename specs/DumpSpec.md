## この文書について

「ダンプ」はAATからデータを出力すること、およびこの文書内において出力されたデータを指します。

## トップレベル構造

ダンプは概ね次のトップレベルキーを持ちます。これは構造を示す概略であり、値の完全なYAML表現を保証するスキーマではありません。

```yaml
optimer: ...
lspawn: ...
trainrecord: ...
trainpreset: ...
route: ...
cStationListTemplate: ...
```

| キー | 内容 |
| --- | --- |
| `optimer` | ダンプ時に指定されたOPTimer本体 |
| `lspawn` | 指定OPTimerを参照するスポーンリスト |
| `trainrecord` | 対象となった列車の運行記録 |
| `trainpreset` | 対象列車のTrainPreset |
| `route` | 対象列車のTrainPresetが参照するTrainCarts Route (このアプリでは使用されません) |
| `cStationListTemplate` | 対象列車のTrainPresetが参照するCStationListテンプレート |

## 項目の詳細

### `optimer`

ダンプ時に指定されたOPTimerのデータです。ダンプには次のキーが出力されます。

| キー | 内容 |
| --- | --- |
| `Interval` | 周期。ミリ秒単位の数値を文字列として保存 |
| `DiffTime` | 保存時点の周期内経過時間。ミリ秒単位の数値を文字列として保存 |

これらは実行中の絶対時刻やUnix時刻ではありません。OPTimerの周期・基準に関する値として扱ってください。

### `lspawn`

`lspawn`直下のキーはスポーンリスト名です。各リストの値には、OPTimerキーとアクション一覧が含まれます。

```yaml
lspawn:
  <スポーンリスト名>:
    timer: <OPTimer名>
    list:
      - scheduleTime: "..."
        spawnTrainName: <列車名またはnull>
```

| キー | 内容 |
| --- | --- |
| `timer` | スポーンリストが基準にするOPTimer名 |
| `list` | スケジュールされたスポーンアクションの一覧 |
| `scheduleTime` | 周期内の予定時刻。ミリ秒単位の数値を文字列として保存 |
| `spawnTrainName` | スポーンする列車名。`null`の場合がある |

ダンプ対象になるのは、スポーンリストが参照する`timer`が指定されたOPTimer名と一致するものです。

### `trainrecord`

直下のキーは列車名です。列車ごとの値は記録エントリーの`list`を持ちます。

```yaml
trainrecord:
  <列車名>:
    list:
      - recordedAt: "..."
        trainRecord:
          location: ...
          signName: ...
          signType: ...
          actionType: ...
          acted: true
```

| キー | 内容 |
| --- | --- |
| `recordedAt` | 列車のスポーンした時刻からイベントまでの相対時間。ミリ秒単位の数値を文字列として保存 |
| `trainRecord.location` | イベント発生位置。Bukkitの`Location`シリアライズ形式 |
| `trainRecord.signName` | イベントを発火した看板の名前 |
| `trainRecord.signType` | 看板機能の種類 |
| `trainRecord.actionType` | 列車に対する看板の動作 |
| `trainRecord.acted` | 看板が列車に対して動作したかどうか |


`location`の具体的なYAML表現はBukkitのシリアライズ形式に従います。座標やワールドの表現を独自に決め打ちせず、サンプルを確認してください。イベントの`location`、`signName`はnullになりえます。  
`location` の実データ例は以下の通りです
```yaml
==: org.bukkit.Location
world_key: minecraft:overworld
x: -24.5
y: 82.5
z: -1050.5
pitch: 0.0
yaw: 0.0
```


### `trainpreset`

直下のキーは対象列車名です。値には次のフィールドが含まれます。

| キー | 内容 |
| --- | --- |
| `trainName` | 列車につける、または現在ついている名前 |
| `cstationListName` | CStationListテンプレート名 |
| `routeName` | DestinationRoute名 |
| `tag` | 列車につけるタグのリスト |
| `savedTrainName` | TrainCartsにおける保存済み列車名 |

設定されていないフィールドはnullになりえます。RouteとCStationListテンプレートの参照を解決するときは、それぞれ`routeName`と`cstationListName`を使います。

### `cStationListTemplate`

各セクションの直下のキーは、TrainPresetが参照しているCStationListテンプレート名です。値はテンプレートのデータです。

```yaml
cStationListTemplate:
  <テンプレート名>:
    - <CStationInfo>
```

CStationListの要素はCStationInfoです。`Name`はStationを指定する名前、`SignText`は看板の2～4行目に対応する3要素のリスト、`Announce`はStationに入るとき乗客に送信するメッセージです。これらの値や型は実際の入力サンプルで確認してください。  
看板の内容はTrainCartsの仕様に従い、
看板の2行目は、 `station (加速度)`
3行目は、停車時間(整数秒)
4行目は、 `route continue (発車後の目標速度)` と表記されます。  
`route continue` は設定した通りに列車を走らせるのに必要な表記で、発車後の目標速度は、特記がなければm(メートル)/t(Minecraft tick)です。  
CStationの挙動を実現するために動的に生成する看板の内容をあらかじめ生成したものになります。

## 対象列車と関連データ

対象列車についてTrainRecordとTrainPresetが出力され、TrainPresetが参照するRouteとCStationListテンプレートも追加で出力されます。したがって、同じRouteやCStationListテンプレートが複数列車から参照されていても、これらの名前を使って関連づけてください。

## 外部アプリ実装時の注意

- このYAMLはBukkit/TrainCartsを使うサーバープラグインのシリアライズ結果です。一般的なJSONスキーマとして扱わず、YAMLの型・マップ・リストを読み取ってください。
- ここに記載した例は概略です。実際のファイルで、型タグ、数値文字列、null、依存ライブラリ固有の形式を確認してください。
- 未知のキーは無視または保持できるようにし、フィールドの追加でアプリが失敗しないようにしてください。必須の前提にするフィールドが欠落している場合も、エラーを明示して安全に処理してください。
- 列車名、OPTimer名、リスト名、Route名などは、YAML上のキーおよび参照値をそのまま識別子として扱ってください。
- ダンプ形式に明示的なスキーマバージョンはありません。入力ファイルを受け取る際は、AdvancedAutoTrainおよびTrainCartsのバージョンが分かる場合に記録し、未知のバージョンでも安全に処理してください。
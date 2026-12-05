<!-- intent-skills:start -->
### Skill Loading

Use the repository’s installed Intent. If it is unavailable, report the missing dependency instead of downloading a replacement.
Before editing files for a substantial task:
- Run `npm exec --no -- intent list` from the workspace root to see available local skills.
- If a listed skill matches the task, run `npm exec --no -- intent load <package>#<skill>` before changing files.
- Use the loaded `SKILL.md` guidance while making the change.
- Monorepos: when working across packages, run the skill check from the workspace root and prefer the local skill for the package being changed.
- Multiple matches: prefer the most specific local skill for the package or concern you are changing; load additional skills only when the task spans multiple packages or concerns.
<!-- intent-skills:end -->

### このソフトウェアについて
AdvancedAutoTrain（AAT）は、MinecraftでTrainCartsが導入された環境内でのプラグインで、高度な列車の運行管理を行うソフトウェアです。  
このリポジトリはAATの出力データを扱うビューアおよびシミュレーターで、AATが出力するYAMLデータを読み込み、表示・運行シミュレーションを行い、アプリ内でシミュレーション用のダイヤを設定できます。設定内容は本アプリ内のシミュレーションにのみ使われ、Minecraft上のAATやTrainCartsの実運行設定には反映されません。
主な利用者はゲーム内での鉄道管理者で、基本的な利用手順はデータを入力し、TrainPreset画面やLSpawn画面で適切に設定し、その後CStation画面などから列車の動きについて確認するような形です。

### 用語について
| 用語 | 意味 |
| --- | --- |
| OPTimer | LSpawnなど時刻ベースでイベントを設定するときの基準 |
| LSpawn | いつどの列車をスポーンさせるかの設定、場所ごとにリストがある |
| CStation | 駅および計測ポイント |
| CStationInfo | 列車が駅にどのぐらいの時間停車し、どう発車するかの設定 |
| CStationList | CStationInfoの配列で、列車がどのような停車パターンを取るかの設定 |
| TrainPreset | 列車がどのCStationListなどを参照、使用するかの設定 |
| TrainRecord | 列車のCStationなどとの相互作用についての記録で、スポーンからの時刻とともに記録される |


### 仕様や前提について
`specs` ディレクトリ以下にあるテキストに記載されています。  
必要な情報が見つからない場合は、関連する実装やサンプルデータも確認してください。  
コードから動作を確認できても、意図する仕様まで判断できない場合は推測で補わず、確認してください。

### 入力データの取り扱い

- 入力はAdvancedAutoTrainのダンプ機能が出力したYAMLファイルである。固定された外部APIや正規化済みJSONとして扱わず、YAMLの型タグやTrainCarts由来のデータを含むものとして読むこと。
- 入力データの仕様については、[`specs/DumpSpec.md`](specs/DumpSpec.md)を参照し、そこに記載された取得方法・データ項目・選択規則に従うこと。
- 想定されるトップレベルキーは`optimer`、`lspawn`、`trainrecord`、`trainpreset`、`route`、`cStationListTemplate`。各項目の意味と関連づけは、提供されたダンプ仕様書と実際の入力サンプルで確認すること。
- YAMLパーサーで型タグ、マップ、リスト、文字列、数値、boolean、nullを適切に処理すること。未知のキーや欠落項目に耐え、必須データが不足している場合は安全にエラーを扱うこと。
- `Interval`、`DiffTime`、`scheduleTime`、`recordedAt`はミリ秒単位。`recordedAt`はイベント記録内の相対時間であり、日時やUnix時刻ではない。
- 列車名、リスト名などは識別子として扱い、大文字小文字や文字列を勝手に変更しないこと。

### コマンドについて
- リントや型チェックを行うときは `npm run lint` を使う。
- `npm run build` は本番ファイルがビルドされるため使わない。

### コードについて
- 適宜コメントを記述する。
- コード中のコメントは日本語で記述する。

### 仕様を変更するときは
仕様変更を伴う実装を完了したら、該当する `specs` ディレクトリ以下のファイルも同時に更新すること

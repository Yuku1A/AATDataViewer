## アプリ自体の利用方法
AATから出力されたファイルをD&Dなどの手段で読み込み、LSpawnとCStationList(TrainRecordのウインドウから)、場合によってはTrainPresetの設定を、  
実際に組みたいダイヤに基づいてユーザーが行い(AATから出力されたデータの時点で行われている場合も多い)、  
それに基づくシミュレーション結果をCStationのウインドウ(CStationSimulateに含まれる)やOverlapCheckerなどを見て確認し、  
ユーザーがユーザーにとって問題がないことや、CStation基準で希望の時刻に列車の発着があるかなどを確認する。  

## 細かめな仕様

### Intervalについて
OPTimerは、`Interval` の長さごとに繰り返す周期です。  
LSpawnでは `scheduleTime` を周期内のスポーン時刻、  
TrainRecordでは `recordedAt` をスポーンからイベント発生までの経過時間とし、  
シミュレーション上のイベント時刻は両者の合計を `Interval` で剰余した値として扱います。  
`eventTime = (scheduleTime + recordedAt) mod Interval`  
したがって、イベントがスポーン時刻の周期を越えて発生しても、周期内の対応する時刻に割り当てられます。これらの時刻は実日時ではなく、周期内の位置を表します。時刻の値はミリ秒単位です。

### TrainRecordについて
actedがfalseでかつcstation_leaveがある場合、その列車がそのCStationを通過したものとする。  
cstation_enterがあってもcstation_leaveがない場合などは、想定をしないし検出も行わない。

### セッションについて
セッションはTrainRecordやLSpawnなどAAT由来のデータと、このアプリで計算にのみ使われるのPathMutexなどのデータをもとに構成される  
基本的にユーザーから入力され、計算できないデータはすべてセッションに保存する  

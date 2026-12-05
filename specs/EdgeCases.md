### CStationのイベントの順序について
ソートは時刻をベースに行うが、同じ時刻に別々の列車のイベントがある場合はその部分を未定義とする。  
`src/CStationSimulate/CStationOverlap.ts`の`checkOverlap`はこれをOverlapとして検出することができるので支障はない。


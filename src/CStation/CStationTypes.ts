export type CStationInfo = {
  /** (index基準) 0がstation (加速度)、1がdelay(整数文字列)、2が発車方法 */
  SignText: string[];
  Announce: string | null;
  Name: string;
};

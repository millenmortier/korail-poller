import { ScheduleResponseEntry } from "./types/api.js";

export class TrainScheduleEntry {
  dptStationName: string;
  arvStationName: string;
  trainNumber: string;
  trainTypeName: string;
  trainDate: string;
  dptDate: string;
  dptTime: string;
  arvDate: string;
  arvTime: string;
  runDuration: string;
  stdSeatCount: number;
  fstSeatCount: number;

  constructor(data: ScheduleResponseEntry) {
    this.dptStationName = data.h_dpt_rs_stn_nm;
    this.arvStationName = data.h_arv_rs_stn_nm;
    this.trainNumber = data.h_trn_no;
    this.trainTypeName = data.h_trn_clsf_nm;
    this.trainDate = data.h_run_dt;
    this.dptDate = data.h_dpt_dt;
    this.dptTime = data.h_dpt_tm;
    this.arvDate = data.h_arv_dt;
    this.arvTime = data.h_arv_tm;
    this.runDuration = data.h_rd_run_tm;
    this.stdSeatCount = parseInt(data.h_std_rest_seat_cnt, 10);
    this.fstSeatCount = parseInt(data.h_fst_rest_seat_cnt, 10);
  }

  get hasAvailableSeats(): boolean {
    return this.stdSeatCount > 0 || this.fstSeatCount > 0;
  }
}

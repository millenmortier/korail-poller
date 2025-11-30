import { ScheduleResponse } from "./types/api";
import { TrainScheduleEntry } from "./TrainScheduleEntry";

export class TrainSchedule {
  hasNextPage: boolean;
  entries: TrainScheduleEntry[];

  constructor(data: ScheduleResponse) {
    this.entries = data.resultData.aentity.map(
      (entry) => new TrainScheduleEntry(entry)
    );
    this.hasNextPage = data.resultData.h_next_pg_flg === "Y";
  }

  get lastEntryTime(): string {
    if (this.entries.length === 0) {
      return "000000";
    }
    return this.entries[this.entries.length - 1].dptTime;
  }
}

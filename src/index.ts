import ora from "ora";
import { fetchAllDayTrainSchedule } from "./api.js";

const TRAIN_NUMBER = "221";
const DATE = "2025-12-07";

const spinner = ora("Loading schedule").start();

const schedule = await fetchAllDayTrainSchedule(DATE);

spinner.stop();

const train = schedule.find((entry) =>
  entry.trainNumber.endsWith(TRAIN_NUMBER)
);

if (train) {
  console.log("Train found:");
  console.log(`Train Number: ${train.trainNumber}`);
  console.log(`Departure: ${train.dptStationName} at ${train.dptTime}`);
  console.log(`Arrival: ${train.arvStationName} at ${train.arvTime}`);

  if (train.hasAvailableSeats) {
    console.log("Seats are available!");
  } else {
    console.log("No seats available.");
  }
} else {
  console.log("Train not found");
}

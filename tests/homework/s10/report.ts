import type { ServiceRequest } from './types.ts';

// This is an absolute mess but it works. Dont have the time to refactor it now. I will do it later if I have time.
export function buildReport(valid: ServiceRequest[]) {
    const reportOne: ServiceRequest[] = [];
    const reportTwo: ServiceRequest[] = [];
    const reportThree: ServiceRequest[] = [];
    const reportFour: ServiceRequest[] = [];
    let hoursOne: number = 0;
    let hoursTwo: number = 0;
    let hoursThree: number = 0;
    let hoursFour: number = 0;
    let countOne: number = 0;
    let countTwo: number = 0;
    let countThree: number = 0;
    let countFour: number = 0;
    for (let obj of valid) {
      if (obj.category === 'Lighting'){
        reportOne.push(obj);
      } else if (obj.category === 'Roads'){
        reportTwo.push(obj);
      } else if (obj.category === 'Waste'){
        reportThree.push(obj);
      } else {
        reportFour.push(obj);
      }
    }
    for (let r of reportOne) {
      hoursOne = hoursOne + r.hoursOpen;
      countOne++;
    }
    hoursOne = hoursOne / countOne;
    for (let i of reportTwo) {
      hoursTwo = hoursTwo + i.hoursOpen;
      countTwo++;
    }
    hoursTwo = hoursTwo / countTwo;
    for (let j of reportThree) {
      hoursThree = hoursThree + j.hoursOpen;
      countThree++;
    }
    hoursThree = hoursThree / countThree;
    for (let k of reportFour) {
      hoursFour = hoursFour + k.hoursOpen;
      countFour++;
    }
    hoursFour = hoursFour / countFour;
    return { Lighting: reportOne, LightingAvgHours: hoursOne, Roads: reportTwo, RoadsAvgHours: hoursTwo, Waste: reportThree, WasteAvgHours: hoursThree, Other: reportFour, OtherAvgHours: hoursFour };
}



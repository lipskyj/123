import { dayOfYear, solarPosition, sunDirection, type SolarPosition } from '../math/solar';

export class Clock {
  hours: number;
  dayIndex = 0;
  frozen = false;
  speed: number; // game seconds per real second
  constructor(public year: number, public month: number, public day: number, startHour: number, speed: number) {
    this.hours = startHour; this.speed = speed;
  }
  get doy() { return dayOfYear(this.year, this.month, this.day) + this.dayIndex; }
  tick(dtReal: number, mult = 1) {
    if (this.frozen) return;
    this.hours += (dtReal * this.speed * mult) / 3600;
    if (this.hours >= 24) { this.hours -= 24; this.dayIndex++; }
  }
  sun(): SolarPosition { return solarPosition(this.doy, this.hours); }
  sunDir(): [number, number, number] { return sunDirection(this.sun()); }
  label(): string {
    const h = Math.floor(this.hours), m = Math.floor((this.hours - h) * 60);
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
  }
  dateLabelHe(): string {
    const months = ['ינואר', 'פברואר', 'מרץ', 'אפריל', 'מאי', 'יוני', 'יולי', 'אוגוסט', 'ספטמבר', 'אוקטובר', 'נובמבר', 'דצמבר'];
    const d = new Date(Date.UTC(this.year, this.month - 1, this.day + this.dayIndex));
    return `${d.getUTCDate()} ב${months[d.getUTCMonth()]} ${this.year}`;
  }
}

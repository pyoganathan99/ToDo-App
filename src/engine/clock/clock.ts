export default interface Clock {
    setTimeout(callback: Function, ms: number): number;
    now(): number;
}
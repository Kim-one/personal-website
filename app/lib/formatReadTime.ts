export const formatReadTime = (minutes: number | string) => {
    const n = Number(minutes);
    if(!Number.isFinite(n) || n <= 0) return '';
    return `${Math.max(1, Math.round(n))} ${n > 1 ? 'mins' : 'min'} read`;
}
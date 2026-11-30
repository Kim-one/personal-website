export const formatReadTime = (minutes: number | string) => {
    const n = Number(minutes);
    if(!Number.isFinite(n) || n <= 0) return '';
    const rounded = Math.max(1, Math.round(n));
    return `${rounded} ${rounded > 1 ? 'mins' : 'min'} read`;
}
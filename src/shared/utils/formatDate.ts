export function formatDate(timestamp: number): string {
    const date = new Date(timestamp);
    const now = new Date();

    const dateOnly = new Date(
        date.getFullYear(),
        date.getMonth(),
        date.getDate()
    );
    const nowOnly = new Date(now.getFullYear(), now.getMonth(), now.getDate());

    const diffMs = nowOnly.getTime() - dateOnly.getTime();
    const diffDays = diffMs / (1000 * 60 * 60 * 24);

    if (diffDays === 0) return 'сегодня';
    if (diffDays === 1) return 'вчера';

    return date.toLocaleDateString('ru-RU', {
        day: 'numeric',
        month: 'long',
    });
}

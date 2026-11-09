export default {
  harvestIsPast: ({ harvest }, now = new Date()) => {
    if (!harvest.date) return false;
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: harvest.timezone,
      year: 'numeric', month: '2-digit', day: '2-digit',
    }).formatToParts(now);
    const value = type => parts.find(part => part.type === type).value;
    const today = `${value('year')}-${value('month')}-${value('day')}`;
    return (harvest.endDate || harvest.date) < today;
  },
};

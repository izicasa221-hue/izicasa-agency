export function mapStatistic(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  statistic: any
) {
  return {
    id: statistic.id,

    value:
      statistic.value,

    label:
      statistic.label,

    order:
      statistic.order,
  };
}
export function useTransformHour (hour) {
  const hourRef = hour.toLocaleTimeString().split(':')
  const transformedHour = hourRef[0] + ':' + hourRef[1]
  return transformedHour
}

export function useTransformDate (date) {
  const transformedDate = date.getDate() + '/' + (date.getMonth() + 1) + '/' + date.getFullYear()
  return transformedDate
}

import { useQuery } from '@tanstack/react-query'
import { getGrandmotherOfMonth, getPopularBoxes } from '../api/homeApi'

export function useHome() {
  const date = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Damascus', year: 'numeric', month: 'numeric',
  }).formatToParts(new Date())
  const year = Number(date.find((part) => part.type === 'year').value)
  const month = Number(date.find((part) => part.type === 'month').value)

  const grandmother = useQuery({
    queryKey: ['grandma-of-month', year, month],
    queryFn: ({ signal }) => getGrandmotherOfMonth(year, month, signal),
    retry: false,
  })
  const boxes = useQuery({
    queryKey: ['boxes', 'popular'],
    queryFn: ({ signal }) => getPopularBoxes(signal),
    retry: false,
  })
  return { grandmother, boxes }
}

import type { Wedding } from '@/shared/types/wedding'
import { downloadFile } from './share'
type WeddingEvent = Wedding['events'][number]
const stamp = (value: string | number) => new Date(value).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z')
const escapeText = (value: string) => value.replace(/\\/g, '\\\\').replace(/\r?\n/g, '\\n').replace(/,/g, '\\,').replace(/;/g, '\\;')
// RFC 5545 lines fold at 75 UTF-8 octets, without splitting a multibyte character.
function foldLine(line: string) {
  const encoder = new TextEncoder()
  let output = '', bytes = 0
  for (const char of line) {
    const length = encoder.encode(char).length
    if (bytes + length > 75) { output += '\r\n '; bytes = 1 }
    output += char; bytes += length
  }
  return output
}
export function calendarFile(wedding: Wedding, event: WeddingEvent, index: number) {
  const start = Date.parse(event.date)
  const end = event.endDate ? Date.parse(event.endDate) : start + 2 * 60 * 60 * 1000
  const title = event.name + ' – ' + wedding.groom.name + ' & ' + wedding.bride.name
  return ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Vowly//Wedding//VI','CALSCALE:GREGORIAN','BEGIN:VEVENT',
    'UID:' + wedding.slug + '-' + index + '-' + stamp(event.date) + '@vowly',
    'DTSTAMP:' + stamp(Date.now()), 'DTSTART:' + stamp(start), 'DTEND:' + stamp(end),
    'SUMMARY:' + escapeText(title), 'LOCATION:' + escapeText(event.venue + ', ' + event.address),
    'DESCRIPTION:' + escapeText('Trân trọng kính mời bạn đến dự lễ cưới.' + (event.endDate ? '' : ' Thời lượng lịch mặc định: 2 giờ.')),
    'END:VEVENT','END:VCALENDAR',''].map(foldLine).join('\r\n')
}
export function addToCalendar(wedding: Wedding, event: WeddingEvent, index: number) {
  downloadFile(calendarFile(wedding, event, index), wedding.slug + '-' + (index + 1) + '.ics', 'text/calendar;charset=utf-8')
}

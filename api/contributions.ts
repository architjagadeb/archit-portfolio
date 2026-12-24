const USER = 'architjagadeb'

/** Reads the public GitHub profile calendar, so no token is needed. Cached for an hour. */
export async function GET(): Promise<Response> {
  try {
    const page = await fetch(`https://github.com/users/${USER}/contributions`, {
      signal: AbortSignal.timeout(8000),
    })
    if (!page.ok) throw new Error(`GitHub answered ${page.status}`)
    const days = parseCalendar(await page.text())
    if (days.length < 300) throw new Error('The calendar could not be read')

    return Response.json(
      { user: USER, days },
      {
        headers: {
          'Cache-Control': 'public, max-age=0, s-maxage=3600, stale-while-revalidate=86400',
        },
      }
    )
  } catch (error) {
    console.error('contributions:', error)
    return Response.json(
      { error: 'Contributions are not available right now' },
      { status: 502, headers: { 'Cache-Control': 'no-store' } }
    )
  }
}

function parseCalendar(html: string) {
  const counts = new Map<string, number>()
  for (const [, id, text] of html.matchAll(/<tool-tip[^>]*\bfor="([^"]+)"[^>]*>([^<]*)</g)) {
    // "No contributions on…" has no leading number and becomes 0.
    counts.set(id, parseInt(text.trim().replace(/,/g, ''), 10) || 0)
  }

  const days: { date: string; level: number; count: number }[] = []
  for (const [cell] of html.matchAll(/<td[^>]*\bdata-date="[^>]*>/g)) {
    const attribute = (name: string) => cell.match(new RegExp(`\\b${name}="([^"]*)"`))?.[1] ?? ''
    days.push({
      date: attribute('data-date'),
      level: Number(attribute('data-level')),
      count: counts.get(attribute('id')) ?? 0,
    })
  }
  return days.sort((a, b) => a.date.localeCompare(b.date))
}

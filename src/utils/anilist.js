const ANILIST_URL = 'https://graphql.anilist.co'

export async function fetchAniList(query, variables = {}) {
  const res = await fetch(ANILIST_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ query, variables }),
  })
  if (!res.ok) throw new Error(`AniList error: ${res.status}`)
  const { data } = await res.json()
  return data
}

export const QUERIES = {
  trending: `
    query ($page: Int, $perPage: Int) {
      Page(page: $page, perPage: $perPage) {
        media(sort: TRENDING_DESC, type: ANIME, status: RELEASING) {
          id title { romaji english } coverImage { extraLarge color }
          bannerImage genres averageScore episodes status format
          description(asHtml: false)
          nextAiringEpisode { episode timeUntilAiring }
          studios(isMain: true) { nodes { name } }
          seasonYear season
        }
      }
    }`,

  popular: `
    query ($page: Int, $perPage: Int) {
      Page(page: $page, perPage: $perPage) {
        media(sort: POPULARITY_DESC, type: ANIME) {
          id title { romaji english } coverImage { extraLarge color }
          bannerImage genres averageScore episodes format
          description(asHtml: false) season seasonYear
        }
      }
    }`,

  topRated: `
    query ($page: Int, $perPage: Int) {
      Page(page: $page, perPage: $perPage) {
        media(sort: SCORE_DESC, type: ANIME, format_in: [TV, MOVIE]) {
          id title { romaji english } coverImage { extraLarge color }
          bannerImage genres averageScore episodes format
          description(asHtml: false) season seasonYear
        }
      }
    }`,

  hotPicks: `
    query ($page: Int, $perPage: Int) {
      Page(page: $page, perPage: $perPage) {
        media(sort: [TRENDING_DESC, POPULARITY_DESC], type: ANIME, status_in: [RELEASING, FINISHED]) {
          id title { romaji english } coverImage { extraLarge color }
          bannerImage genres averageScore episodes format
          description(asHtml: false) season seasonYear
          trending
        }
      }
    }`,

  seasonal: `
    query ($season: MediaSeason, $year: Int) {
      Page(perPage: 20) {
        media(season: $season, seasonYear: $year, type: ANIME, sort: POPULARITY_DESC) {
          id title { romaji english } coverImage { extraLarge color }
          genres averageScore episodes status bannerImage seasonYear season
        }
      }
    }`,

  search: `
    query ($search: String, $page: Int, $perPage: Int) {
      Page(page: $page, perPage: $perPage) {
        media(search: $search, type: ANIME) {
          id title { romaji english } coverImage { extraLarge color }
          genres averageScore episodes format status
        }
      }
    }`,

  detail: `
    query ($id: Int) {
      Media(id: $id, type: ANIME) {
        id title { romaji english native }
        coverImage { extraLarge color }
        bannerImage genres averageScore episodes status format
        description(asHtml: false) season seasonYear duration popularity
        studios(isMain: true) { nodes { name } }
        characters(sort: ROLE, perPage: 12) {
          nodes { name { full } image { medium } }
        }
        recommendations(sort: RATING_DESC, perPage: 6) {
          nodes { mediaRecommendation {
            id title { romaji } coverImage { large } averageScore
          }}
        }
        tags { name rank isMediaSpoiler }
        trailer { id site }
      }
    }`,
}

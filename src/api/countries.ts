/** An App Store storefront. `code` is a lowercase ISO 3166-1 alpha-2 code. */
export interface Country {
  code: string
  name: string
  /** Extra terms the country can be found by, e.g. "UK". */
  aliases?: readonly string[]
}

export const DEFAULT_COUNTRY = 'us'

/** Every App Store storefront, sorted by name. */
export const COUNTRIES: readonly Country[] = [
  { code: 'af', name: 'Afghanistan' },
  { code: 'al', name: 'Albania' },
  { code: 'dz', name: 'Algeria' },
  { code: 'ao', name: 'Angola' },
  { code: 'ai', name: 'Anguilla' },
  { code: 'ag', name: 'Antigua and Barbuda' },
  { code: 'ar', name: 'Argentina' },
  { code: 'am', name: 'Armenia' },
  { code: 'au', name: 'Australia' },
  { code: 'at', name: 'Austria' },
  { code: 'az', name: 'Azerbaijan' },
  { code: 'bs', name: 'Bahamas' },
  { code: 'bh', name: 'Bahrain' },
  { code: 'bb', name: 'Barbados' },
  { code: 'by', name: 'Belarus' },
  { code: 'be', name: 'Belgium' },
  { code: 'bz', name: 'Belize' },
  { code: 'bj', name: 'Benin' },
  { code: 'bm', name: 'Bermuda' },
  { code: 'bt', name: 'Bhutan' },
  { code: 'bo', name: 'Bolivia' },
  { code: 'ba', name: 'Bosnia and Herzegovina' },
  { code: 'bw', name: 'Botswana' },
  { code: 'br', name: 'Brazil' },
  { code: 'vg', name: 'British Virgin Islands' },
  { code: 'bn', name: 'Brunei' },
  { code: 'bg', name: 'Bulgaria' },
  { code: 'bf', name: 'Burkina Faso' },
  { code: 'kh', name: 'Cambodia' },
  { code: 'cm', name: 'Cameroon' },
  { code: 'ca', name: 'Canada' },
  { code: 'cv', name: 'Cape Verde', aliases: ['Cabo Verde'] },
  { code: 'ky', name: 'Cayman Islands' },
  { code: 'td', name: 'Chad' },
  { code: 'cl', name: 'Chile' },
  { code: 'cn', name: 'China' },
  { code: 'co', name: 'Colombia' },
  { code: 'cd', name: 'Congo (Democratic Republic)', aliases: ['DRC', 'DR Congo', 'Kinshasa'] },
  { code: 'cg', name: 'Congo (Republic)', aliases: ['Brazzaville'] },
  { code: 'cr', name: 'Costa Rica' },
  { code: 'ci', name: 'Côte d’Ivoire', aliases: ['Ivory Coast'] },
  { code: 'hr', name: 'Croatia' },
  { code: 'cy', name: 'Cyprus' },
  { code: 'cz', name: 'Czechia', aliases: ['Czech Republic'] },
  { code: 'dk', name: 'Denmark' },
  { code: 'dm', name: 'Dominica' },
  { code: 'do', name: 'Dominican Republic' },
  { code: 'ec', name: 'Ecuador' },
  { code: 'eg', name: 'Egypt' },
  { code: 'sv', name: 'El Salvador' },
  { code: 'ee', name: 'Estonia' },
  { code: 'sz', name: 'Eswatini', aliases: ['Swaziland'] },
  { code: 'fj', name: 'Fiji' },
  { code: 'fi', name: 'Finland' },
  { code: 'fr', name: 'France' },
  { code: 'ga', name: 'Gabon' },
  { code: 'gm', name: 'Gambia' },
  { code: 'ge', name: 'Georgia' },
  { code: 'de', name: 'Germany', aliases: ['Deutschland'] },
  { code: 'gh', name: 'Ghana' },
  { code: 'gr', name: 'Greece' },
  { code: 'gd', name: 'Grenada' },
  { code: 'gt', name: 'Guatemala' },
  { code: 'gw', name: 'Guinea-Bissau' },
  { code: 'gy', name: 'Guyana' },
  { code: 'hn', name: 'Honduras' },
  { code: 'hk', name: 'Hong Kong' },
  { code: 'hu', name: 'Hungary' },
  { code: 'is', name: 'Iceland' },
  { code: 'in', name: 'India', aliases: ['Bharat'] },
  { code: 'id', name: 'Indonesia' },
  { code: 'iq', name: 'Iraq' },
  { code: 'ie', name: 'Ireland' },
  { code: 'il', name: 'Israel' },
  { code: 'it', name: 'Italy' },
  { code: 'jm', name: 'Jamaica' },
  { code: 'jp', name: 'Japan' },
  { code: 'jo', name: 'Jordan' },
  { code: 'kz', name: 'Kazakhstan' },
  { code: 'ke', name: 'Kenya' },
  { code: 'xk', name: 'Kosovo' },
  { code: 'kw', name: 'Kuwait' },
  { code: 'kg', name: 'Kyrgyzstan' },
  { code: 'la', name: 'Laos' },
  { code: 'lv', name: 'Latvia' },
  { code: 'lb', name: 'Lebanon' },
  { code: 'lr', name: 'Liberia' },
  { code: 'ly', name: 'Libya' },
  { code: 'lt', name: 'Lithuania' },
  { code: 'lu', name: 'Luxembourg' },
  { code: 'mo', name: 'Macao', aliases: ['Macau'] },
  { code: 'mg', name: 'Madagascar' },
  { code: 'mw', name: 'Malawi' },
  { code: 'my', name: 'Malaysia' },
  { code: 'mv', name: 'Maldives' },
  { code: 'ml', name: 'Mali' },
  { code: 'mt', name: 'Malta' },
  { code: 'mr', name: 'Mauritania' },
  { code: 'mu', name: 'Mauritius' },
  { code: 'mx', name: 'Mexico' },
  { code: 'fm', name: 'Micronesia' },
  { code: 'md', name: 'Moldova' },
  { code: 'mn', name: 'Mongolia' },
  { code: 'me', name: 'Montenegro' },
  { code: 'ms', name: 'Montserrat' },
  { code: 'ma', name: 'Morocco' },
  { code: 'mz', name: 'Mozambique' },
  { code: 'mm', name: 'Myanmar', aliases: ['Burma'] },
  { code: 'na', name: 'Namibia' },
  { code: 'nr', name: 'Nauru' },
  { code: 'np', name: 'Nepal' },
  { code: 'nl', name: 'Netherlands', aliases: ['Holland'] },
  { code: 'nz', name: 'New Zealand' },
  { code: 'ni', name: 'Nicaragua' },
  { code: 'ne', name: 'Niger' },
  { code: 'ng', name: 'Nigeria' },
  { code: 'mk', name: 'North Macedonia' },
  { code: 'no', name: 'Norway' },
  { code: 'om', name: 'Oman' },
  { code: 'pk', name: 'Pakistan' },
  { code: 'pw', name: 'Palau' },
  { code: 'pa', name: 'Panama' },
  { code: 'pg', name: 'Papua New Guinea' },
  { code: 'py', name: 'Paraguay' },
  { code: 'pe', name: 'Peru' },
  { code: 'ph', name: 'Philippines' },
  { code: 'pl', name: 'Poland' },
  { code: 'pt', name: 'Portugal' },
  { code: 'qa', name: 'Qatar' },
  { code: 'ro', name: 'Romania' },
  { code: 'ru', name: 'Russia' },
  { code: 'rw', name: 'Rwanda' },
  { code: 'kn', name: 'Saint Kitts and Nevis', aliases: ['St. Kitts'] },
  { code: 'lc', name: 'Saint Lucia', aliases: ['St. Lucia'] },
  { code: 'vc', name: 'Saint Vincent and the Grenadines', aliases: ['St. Vincent'] },
  { code: 'st', name: 'São Tomé and Príncipe' },
  { code: 'sa', name: 'Saudi Arabia', aliases: ['KSA'] },
  { code: 'sn', name: 'Senegal' },
  { code: 'rs', name: 'Serbia' },
  { code: 'sc', name: 'Seychelles' },
  { code: 'sl', name: 'Sierra Leone' },
  { code: 'sg', name: 'Singapore' },
  { code: 'sk', name: 'Slovakia' },
  { code: 'si', name: 'Slovenia' },
  { code: 'sb', name: 'Solomon Islands' },
  { code: 'za', name: 'South Africa' },
  { code: 'kr', name: 'South Korea', aliases: ['Republic of Korea'] },
  { code: 'es', name: 'Spain', aliases: ['España'] },
  { code: 'lk', name: 'Sri Lanka' },
  { code: 'sr', name: 'Suriname' },
  { code: 'se', name: 'Sweden' },
  { code: 'ch', name: 'Switzerland' },
  { code: 'tw', name: 'Taiwan' },
  { code: 'tj', name: 'Tajikistan' },
  { code: 'tz', name: 'Tanzania' },
  { code: 'th', name: 'Thailand' },
  { code: 'to', name: 'Tonga' },
  { code: 'tt', name: 'Trinidad and Tobago' },
  { code: 'tn', name: 'Tunisia' },
  { code: 'tr', name: 'Türkiye', aliases: ['Turkey'] },
  { code: 'tm', name: 'Turkmenistan' },
  { code: 'tc', name: 'Turks and Caicos Islands' },
  { code: 'ug', name: 'Uganda' },
  { code: 'ua', name: 'Ukraine' },
  { code: 'ae', name: 'United Arab Emirates', aliases: ['UAE', 'Dubai'] },
  { code: 'gb', name: 'United Kingdom', aliases: ['UK', 'Great Britain', 'England'] },
  { code: 'us', name: 'United States', aliases: ['USA', 'America'] },
  { code: 'uy', name: 'Uruguay' },
  { code: 'uz', name: 'Uzbekistan' },
  { code: 'vu', name: 'Vanuatu' },
  { code: 've', name: 'Venezuela' },
  { code: 'vn', name: 'Vietnam' },
  { code: 'ye', name: 'Yemen' },
  { code: 'zm', name: 'Zambia' },
  { code: 'zw', name: 'Zimbabwe' },
]

const COUNTRIES_BY_CODE = new Map(COUNTRIES.map((country) => [country.code, country]))

/** The most-used storefronts, in the order they are shown at the top of the picker. */
const POPULAR_COUNTRY_CODES = ['us', 'gb', 'in', 'ca', 'au', 'de', 'fr', 'jp', 'cn', 'kr', 'br', 'it']

export const POPULAR_COUNTRIES: readonly Country[] = POPULAR_COUNTRY_CODES.map(
  (code) => COUNTRIES_BY_CODE.get(code)!,
)

/** Every country in browsing order: popular ones first, then the rest by name. */
const BROWSE_ORDER: readonly Country[] = [
  ...POPULAR_COUNTRIES,
  ...COUNTRIES.filter((country) => !POPULAR_COUNTRY_CODES.includes(country.code)),
]

/** Position among the popular countries, or a large number for the rest. */
function popularity(country: Country): number {
  const index = POPULAR_COUNTRY_CODES.indexOf(country.code)
  return index === -1 ? POPULAR_COUNTRY_CODES.length : index
}

export function findCountry(code: string): Country | undefined {
  return COUNTRIES_BY_CODE.get(code.toLowerCase())
}

export function isSupportedCountry(code: string): boolean {
  return COUNTRIES_BY_CODE.has(code.toLowerCase())
}

/** Lowercases and strips accents, so "cote" matches "Côte d’Ivoire". */
function normalize(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[’']/g, '')
    .toLowerCase()
    .trim()
}

/**
 * Countries matching `query` by name, alias, or two-letter code.
 * Best matches come first: exact code, then names starting with the query,
 * then words starting with it, then any other substring or alias match.
 * Among equally good matches, popular countries lead.
 * A blank query returns every country, popular ones first.
 */
export function searchCountries(query: string): readonly Country[] {
  const needle = normalize(query)
  if (!needle) return BROWSE_ORDER

  const ranked: Array<{ country: Country; rank: number }> = []
  for (const country of COUNTRIES) {
    const name = normalize(country.name)
    let rank: number
    if (country.code === needle) rank = 0
    else if (name.startsWith(needle)) rank = 1
    else if (name.split(/[\s()-]+/).some((word) => word.startsWith(needle))) rank = 2
    else if (country.aliases?.some((alias) => normalize(alias).startsWith(needle))) rank = 3
    else if (name.includes(needle)) rank = 4
    else continue
    ranked.push({ country, rank })
  }

  // Array.prototype.sort is stable, so remaining ties keep their alphabetical order.
  return ranked
    .sort((a, b) => a.rank - b.rank || popularity(a.country) - popularity(b.country))
    .map(({ country }) => country)
}

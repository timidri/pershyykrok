import {useLocale} from 'sanity'
import {Select} from '@sanity/ui'

// Sanity 5 ships its own language menu disabled, so installed locales cannot be chosen without this.
export function LanguagePicker() {
  const {locales, currentLocale, changeLocale} = useLocale()

  return (
    <Select
      aria-label="Studio language"
      fontSize={1}
      padding={2}
      value={currentLocale.id}
      onChange={(event) => changeLocale(event.currentTarget.value)}
    >
      {locales.map((locale) => (
        <option key={locale.id} value={locale.id}>
          {locale.title}
        </option>
      ))}
    </Select>
  )
}

// Alle Bilder der Seite liegen im GitHub-Repository im Ordner bilder/ und werden von dort geladen,
// nicht aus public/. Neue Bilder: Datei nach bilder/... legen, pushen und mit img('...') verlinken.
export const IMAGE_BASE = 'https://raw.githubusercontent.com/andrepotthoff73-afk/djakki/main/bilder'

export const img = (path: string) => `${IMAGE_BASE}/${path}`

export const LOGO = img('logo/dj-akki-friends.png')

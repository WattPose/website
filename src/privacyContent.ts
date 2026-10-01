import { CONTACT_EMAIL, type Lang } from './config'

/**
 * The privacy policy, per language. Each statement describes what the app's
 * code does (checked against the app repository) or how this site is hosted.
 * Paragraphs are plain strings; `links` are rendered after a section.
 */
export interface PrivacySection {
  title: string
  paragraphs: string[]
  links?: [string, string][]
}

export interface PrivacyContent {
  title: string
  updated: string
  intro: string
  sections: PrivacySection[]
}

const GOOGLE_MLKIT = 'https://developers.google.com/ml-kit/terms'
const GITHUB_PRIVACY = 'https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement'
const APPLE_PRIVACY = 'https://www.apple.com/legal/privacy/'

const de: PrivacyContent = {
  title: 'Datenschutzerklärung',
  updated: 'Stand: Oktober 2026',
  intro:
    'Diese Erklärung beschreibt, welche Daten die App WattPose und diese Website verarbeiten. Kurz gesagt: Die Analyse läuft auf deinem Gerät, es gibt kein Konto und keinen WattPose-Server.',
  sections: [
    {
      title: 'Kontakt',
      paragraphs: [`Fragen zum Datenschutz beantworten wir unter ${CONTACT_EMAIL}.`],
    },
    {
      title: 'Kamera',
      paragraphs: [
        'WattPose braucht Zugriff auf die Kamera. Jedes Bild wird auf dem Gerät von Google ML Kit analysiert, um Körperpunkte zu erkennen. Kamerabilder werden weder gespeichert noch übertragen.',
      ],
    },
    {
      title: 'Deine Sessions',
      paragraphs: [
        'Messwerte, Skelettpunkte und Statistiken deiner Fahrten speichert die App in einer Datenbank auf deinem Gerät. Sie werden nicht hochgeladen. Wenn du die App löschst, sind auch diese Daten gelöscht.',
      ],
    },
    {
      title: 'Google ML Kit',
      paragraphs: [
        'Die Posenerkennung verwendet Google ML Kit. ML Kit verarbeitet die Kamerabilder auf dem Gerät. Laut Google kann ML Kit technische Daten an Google senden, etwa zur Leistung und Nutzung der Schnittstelle sowie Geräte- und App-Informationen, und gelegentlich Updates abrufen. Kamerabilder und Haltungsdaten gehören nicht dazu.',
      ],
      links: [['Google ML Kit: Nutzungsbedingungen und Datenschutz', GOOGLE_MLKIT]],
    },
    {
      title: 'Smart-Trainer, Sensoren und FIT-Dateien',
      paragraphs: [
        'Verbindest du einen Smart-Trainer, empfängt die App Leistung, Trittfrequenz und Geschwindigkeit per Bluetooth direkt vom Trainer.',
        'Die Lagesensoren des Geräts werden genutzt, um die Neigung der Kamera zu prüfen. Diese Werte werden nicht gespeichert.',
        'Importierst du eine FIT-Datei, liest die App sie auf dem Gerät ein und ordnet die Leistung der passenden Session zu.',
      ],
    },
    {
      title: 'Teilen, Export und Sprachausgabe',
      paragraphs: [
        'Form-Card, Highlight-Video und Bike-Fit-Report entstehen auf dem Gerät. Sie werden nur weitergegeben, wenn du sie über das Teilen-Menü an eine andere App sendest. Für die Empfänger-App gelten deren Datenschutzbestimmungen.',
        'Die Sprachhinweise erzeugt iOS auf dem Gerät.',
      ],
    },
    {
      title: 'Fehlerberichte',
      paragraphs: [
        'Über „Fehler melden“ öffnet sich dein E-Mail-Programm mit einem vorbereiteten Bericht. Er enthält deine Beschreibung, die App-Version, die Plattform und die iOS-Version. Gesendet wird nur, was du selbst abschickst.',
      ],
    },
    {
      title: 'Kein Konto, keine Werbung, kein Tracking',
      paragraphs: [
        'WattPose hat kein Benutzerkonto, zeigt keine Werbung und enthält keine Analyse- oder Tracking-Werkzeuge.',
      ],
    },
    {
      title: 'Diese Website',
      paragraphs: [
        'Die Website wird über GitHub Pages (GitHub, Inc., USA) ausgeliefert. Beim Aufruf verarbeitet GitHub technisch notwendige Daten wie deine IP-Adresse, um die Seite auszuliefern und vor Missbrauch zu schützen.',
        'Die Website setzt keine Cookies und verwendet kein Tracking. Schriften und Bilder werden von derselben Adresse geladen wie die Seite. Wechselst du die Sprache, merkt sich dein Browser diese Wahl lokal (localStorage); sie wird nicht übertragen.',
        'Links in den App Store führen zu Apple. Dort gelten die Datenschutzbestimmungen von Apple.',
      ],
      links: [
        ['GitHub: Datenschutzerklärung', GITHUB_PRIVACY],
        ['Apple: Datenschutzrichtlinie', APPLE_PRIVACY],
      ],
    },
    {
      title: 'Deine Rechte',
      paragraphs: [
        'Du hast das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit und Widerspruch. Die Daten in der App kannst du jederzeit selbst löschen. Außerdem kannst du dich bei einer Datenschutz-Aufsichtsbehörde beschweren.',
      ],
    },
  ],
}

const en: PrivacyContent = {
  title: 'Privacy policy',
  updated: 'Last updated: October 2026',
  intro:
    'This policy describes what data the WattPose app and this website process. In short: the analysis runs on your device, there is no account and no WattPose server.',
  sections: [
    {
      title: 'Contact',
      paragraphs: [`For privacy questions, write to ${CONTACT_EMAIL}.`],
    },
    {
      title: 'Camera',
      paragraphs: [
        'WattPose needs access to the camera. Every frame is analysed on the device by Google ML Kit to detect body landmarks. Camera images are never stored or transmitted.',
      ],
    },
    {
      title: 'Your sessions',
      paragraphs: [
        'Metrics, skeleton points and statistics of your rides are stored in a database inside the app on your device. They are not uploaded. Deleting the app deletes this data too.',
      ],
    },
    {
      title: 'Google ML Kit',
      paragraphs: [
        'Pose detection uses Google ML Kit. ML Kit processes camera images on the device. According to Google, ML Kit may send technical data to Google, such as API performance and usage metrics and device and app information, and occasionally fetch updates. Camera images and posture data are not part of it.',
      ],
      links: [['Google ML Kit: terms and privacy', GOOGLE_MLKIT]],
    },
    {
      title: 'Smart trainers, sensors and FIT files',
      paragraphs: [
        'If you connect a smart trainer, the app receives power, cadence and speed directly from the trainer over Bluetooth.',
        "The device's motion sensors are used to check the camera's tilt. These values are not stored.",
        'If you import a FIT file, the app reads it on the device and matches its power data to the right session.',
      ],
    },
    {
      title: 'Sharing, export and voice cues',
      paragraphs: [
        'Form card, highlight video and bike-fit report are created on the device. They are only passed on when you send them to another app from the share sheet. That app\'s privacy terms then apply.',
        'Voice cues are generated by iOS on the device.',
      ],
    },
    {
      title: 'Bug reports',
      paragraphs: [
        '"Report a bug" opens your email app with a prepared report. It contains your description, the app version, the platform and the iOS version. Nothing is sent unless you send it.',
      ],
    },
    {
      title: 'No account, no ads, no tracking',
      paragraphs: ['WattPose has no user account, shows no ads and contains no analytics or tracking tools.'],
    },
    {
      title: 'This website',
      paragraphs: [
        'This website is served by GitHub Pages (GitHub, Inc., USA). When you visit, GitHub processes technically necessary data such as your IP address to deliver the page and protect it from abuse.',
        'The website sets no cookies and uses no tracking. Fonts and images load from the same address as the page. If you switch the language, your browser remembers that choice locally (localStorage); it is not transmitted.',
        "Links to the App Store lead to Apple, where Apple's privacy policy applies.",
      ],
      links: [
        ['GitHub: privacy statement', GITHUB_PRIVACY],
        ['Apple: privacy policy', APPLE_PRIVACY],
      ],
    },
    {
      title: 'Your rights',
      paragraphs: [
        'You have the right to access, rectification, erasure, restriction of processing, data portability and objection. You can delete the data in the app yourself at any time. You can also lodge a complaint with a data protection supervisory authority.',
      ],
    },
  ],
}

export const privacyContent: Record<Lang, PrivacyContent> = { de, en }

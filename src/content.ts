import type { Lang } from './config'

/**
 * All copy, per language. Every claim here is something the app does today;
 * figures quoted from screenshots are the values those screenshots show.
 * Headlines use a non-breaking hyphen (U+2011) in compounds such as
 * "Bike‑Fit", so they never wrap at the hyphen.
 */

const de = {
  meta: {
    title: 'WattPose – Haltungsanalyse für die Rolle',
    description:
      'WattPose misst mit der iPhone-Kamera Rückenwinkel, Kniestreckung und Kopfposition, während du auf der Rolle fährst. Mit Form-Kollaps, Haltung × Leistung und Bike-Fit-Report als PDF. Gratis, ohne Konto.',
    ogLocale: 'de_DE',
    privacyTitle: 'Datenschutz – WattPose',
    privacyDescription: 'Welche Daten die WattPose-App und diese Website verarbeiten.',
  },

  nav: {
    measure: 'Messung',
    live: 'Live-Coaching',
    features: 'Funktionen',
    report: 'Bike-Fit-Report',
    faq: 'FAQ',
    download: 'Laden',
    switchTo: 'English',
    switchLabel: 'Switch to English',
    home: 'Startseite',
    skip: 'Zum Inhalt springen',
  },

  appStore: {
    cta: 'Gratis im App Store',
    aria: 'WattPose gratis im App Store laden',
  },

  hero: {
    eyebrow: 'Haltungs-Check für die Rolle',
    title: 'Dein Bike‑Fit, im Training überprüft.',
    lead:
      'WattPose misst mit der iPhone-Kamera deinen Rückenwinkel, deine Kniestreckung und deine Kopfposition, während du fährst. So prüfst du selbst, ob du deine Position auch in langen Einheiten hältst, und siehst, in welcher Minute deine Haltung nachlässt.',
    secondary: "So funktioniert's",
    facts: ['Gratis, ohne Abo', 'Kein Konto', 'Kamerabilder bleiben auf dem Gerät'],
    readoutLabel: 'Beispiel-Session',
    readout: [
      ['Rückenwinkel', '46,5°'],
      ['Kniestreckung', '145,4°'],
      ['Aero-Zeit', '83 %'],
      ['Wiegetritt', '12 %'],
    ] as [string, string][],
    phoneAlts: [
      'Auswertung nach der Fahrt mit Session-Score 88 und Skelett-Wiedergabe',
      'Collapse Point über drei Wochen: von Minute 25 auf Minute 45',
      'Rückenwinkel und Leistung auf einer Zeitachse',
    ],
  },

  measure: {
    eyebrow: 'Was gemessen wird',
    title: 'Sechs Haltungswerte, direkt aus dem Kamerabild.',
    lead:
      'Die Posenerkennung findet 33 Körperpunkte in jedem Bild. WattPose rechnet daraus die Winkel und Abstände, auf die auch beim Bike-Fit geachtet wird.',
    sideTitle: 'Kamera seitlich',
    side: [
      ['Rückenwinkel', 'Neigung des Oberkörpers, gemessen vom Lot an der Hüfte.'],
      ['Kniestreckung', 'Kniewinkel im unteren Totpunkt. Zeigt, ob die Sattelhöhe passt.'],
      ['Kopfposition', 'Wie weit der Kopf absinkt, wenn du müde wirst.'],
    ] as [string, string][],
    frontTitle: 'Kamera frontal',
    front: [
      ['Kniestabilität', 'Ob das Knie gerade über dem Pedal läuft oder nach innen kippt.'],
      ['Schulter-Symmetrie', 'Ob beide Schultern auf gleicher Höhe bleiben.'],
      ['Hüftschaukeln', 'Wie stark die Hüfte beim Treten seitlich ausweicht.'],
    ] as [string, string][],
    notes: [
      'Steht die Kamera schief oder zu nah, zeigt WattPose lieber keine Zahl als eine falsche.',
      'Im Wiegetritt pausieren die Haltungswerte, weil sie nur im Sitzen gelten.',
    ],
    figure: {
      plumb: 'Lot',
      back: 'Rückenwinkel',
      knee: 'Kniestreckung',
      head: 'Kopfposition',
      caption: 'Skelett aus der Demo-Session der App, maßstabsgetreu gezeichnet.',
      title: 'Skelett eines Radfahrers von der Seite mit eingezeichnetem Rückenwinkel von 46,5 Grad zum Lot',
    },
  },

  live: {
    eyebrow: 'Während der Fahrt',
    title: 'Hinweise, auch ohne Blick aufs Display.',
    lead:
      'In harten Intervallen schaust du nicht aufs iPhone. Deshalb sagt dir WattPose per Sprachausgabe, wenn deine Haltung aus dem Zielbereich fällt.',
    items: [
      ['Sprach-Coach', 'Ein kurzer Hinweis, wenn Rückenwinkel, Knie oder Kopf aus dem Zielbereich fallen. Auf dem Display färbt sich der betroffene Wert rot.'],
      ['Wiegetritt-Erkennung', 'Gehst du aus dem Sattel, erkennt WattPose den Sprung der Hüfte und pausiert die Haltungswerte. Am Ende siehst du deinen Wiegetritt-Anteil.'],
      ['Ghost-Overlay', 'Das Skelett deiner besten Session liegt halbtransparent über dem Live-Bild. So siehst du sofort, ob du heute aufrechter sitzt.'],
    ] as [string, string][],
    caption: 'Originalelemente aus der Live-Ansicht der App',
    alts: {
      feedback: 'Warnung: Passe deinen Rumpfwinkel an, Vorwärtsneigung 45 bis 55 Grad',
      metrics: 'Rückenwinkel 34 Grad mit Warnsymbol, Kniestreckung 146 Grad in Ordnung',
      standing: 'Hinweis Wiegetritt: Haltungswerte pausiert, Anteil 12 Prozent',
      ghost: 'Ghost: Bestform vom 14. September, 48 Grad, jetzt 46 Grad',
    },
  },

  features: {
    eyebrow: 'Nach der Fahrt',
    title: 'Aus jeder Einheit wird ein Haltungsprotokoll.',
    rows: [
      {
        tag: 'Neu',
        label: 'Haltung × Leistung',
        title: 'Sieh, was dich deine Haltung kostet.',
        text:
          'WattPose legt deinen Rückenwinkel und deine Leistung auf eine Zeitachse und fasst zusammen, was passiert ist.',
        quote: 'In Minute 40 ist dein Rückenwinkel um 14° eingebrochen. Deine Leistung fiel im selben Moment um 25 W.',
        points: [
          'Leistung live vom Smart-Trainer per Bluetooth (FTMS oder Cycling Power)',
          'Oder nach der Fahrt als FIT-Datei, zum Beispiel aus Zwift',
        ],
        screen: '01_posture_power',
        alt: 'Diagramm mit Rückenwinkel und Leistung, Kollaps in Minute 40 markiert',
      },
      {
        tag: '',
        label: 'Form-Kollaps',
        title: 'Halte deine Form länger. Woche für Woche.',
        text:
          'WattPose findet die Minute, in der deine Haltung eingebrochen ist. Über mehrere Wochen siehst du, wie dieser Punkt nach hinten wandert.',
        quote: 'Vor 3 Wochen: Minute 25. Heute: Minute 45.',
        points: [
          'Trend über alle Sessions, mit Fahrten ohne Kollaps',
          'Eine passende Übung für deine schwächste Stelle, etwa Plank oder Clamshells',
        ],
        screen: '03_collapse_trend',
        alt: 'Liniendiagramm: der Collapse Point wandert über drei Wochen von Minute 25 auf Minute 45',
      },
      {
        tag: '',
        label: 'Teilen',
        title: 'Deine Form, bereit für Strava und Instagram.',
        text:
          'Die Form-Card zeigt Score, Skelett, Aero-Zeit und Form-Kollaps auf einem Bild. Dazu kommt ein 10-Sekunden-Highlight deines Skeletts als Video.',
        quote: '',
        points: ['Teilen über das iOS-Teilen-Menü', 'Video im MP4-Format, passend für Strava'],
        screen: '04_form_card',
        alt: 'Form-Card mit WattPose-Logo, Skelett und Form-Score 88',
      },
    ],
  },

  report: {
    eyebrow: 'Bike-Fit-Report',
    title: 'Zum Bike‑Fitter mitnehmen.',
    text:
      'Aus jeder Session erstellt WattPose einen Report als PDF. Er enthält die Messwerte im Sitzen mit Zielbereichen, eine Haltungs-Momentaufnahme, den Rückenwinkel über die ganze Fahrt und Hinweise für deinen Fitter.',
    note:
      'Ein professioneller Bike-Fit bleibt die Grundlage für deine Sitzposition. WattPose ist ein zusätzliches Werkzeug zur Selbstkontrolle: Du siehst, ob du die eingestellte Position im Training hältst, und bringst deinem Fitter Daten aus deinen eigenen Einheiten mit.',
    caption: 'Seite 1 eines Reports, erstellt aus der Demo-Session',
    alt: 'Bike-Fit-Report als PDF: Form-Score 76, Form-Kollaps in Minute 38, Messwerte-Tabelle und Rückenwinkel-Verlauf',
  },

  history: {
    eyebrow: 'Verlauf',
    title: 'Jede Session bleibt auf deinem iPhone.',
    text:
      'Form-Score, Aero-Zeit, geschätzter CdA und Leistung über alle Fahrten, ohne Konto und ohne Cloud.',
    note:
      'CdA- und Wattwerte sind Schätzungen relativ zu deiner eigenen Kalibrierposition, keine Messung im Windkanal.',
    shots: [
      ['05_session_overview', 'Session-Details', 'Session-Details mit Score 88, Rückenwinkel 46,5 Grad und Kniestreckung 145,4 Grad'],
      ['06_stats_overview', 'Alle Fahrten', 'Statistik über 8 Sessions mit Durchschnitts-Score, Leistung und CdA'],
    ] as [string, string, string][],
  },

  how: {
    eyebrow: 'Ablauf',
    title: 'In drei Schritten auf der Rolle.',
    steps: [
      ['Aufstellen', 'Stell dein iPhone etwa 2–3 m entfernt aufrecht hin: seitlich für Rücken und Knie, frontal für Kniestabilität und CdA.'],
      ['Kalibrieren', 'Ein paar Sekunden still sitzen. WattPose prüft Winkel, Abstand und Neigung der Kamera, bevor es misst.'],
      ['Fahren und auswerten', 'Fahr dein Training wie gewohnt. Danach bekommst du Score, Form-Kollaps, Report und Form-Card.'],
    ] as [string, string][],
  },

  privacy: {
    eyebrow: 'Datenschutz',
    title: 'Deine Fahrten gehören dir.',
    text:
      'Die Posenerkennung läuft auf dem iPhone. Kamerabilder werden weder gespeichert noch hochgeladen, Sessions liegen nur in der App. Es gibt kein Konto und keine Cloud.',
    link: 'Datenschutzerklärung lesen',
  },

  faq: {
    eyebrow: 'FAQ',
    title: 'Häufige Fragen',
    items: [
      ['Brauche ich einen Smart-Trainer?', 'Nein. Haltung, Form-Kollaps, Report und Form-Card funktionieren nur mit der Kamera. Für Haltung × Leistung verbindest du einen Trainer per Bluetooth oder importierst nach der Fahrt eine FIT-Datei.'],
      ['Welche Geräte werden unterstützt?', 'iPhone und iPad. Die genauen Systemvoraussetzungen stehen im App Store.'],
      ['Wie genau sind die Werte?', 'Die Winkel werden aus Körperpunkten berechnet, die die Posenerkennung im Kamerabild findet. Das reicht, um Veränderungen während einer Fahrt und über Wochen sicher zu sehen. Absolute Werte hängen von Kameraposition und Kleidung ab. Steht die Kamera ungünstig, zeigt WattPose keine Werte an.'],
      ['Funktioniert das auch draußen?', 'WattPose ist für die Rolle gebaut. Kamera und Rad müssen stillstehen, damit die Messung stimmt.'],
      ['Was kostet WattPose?', 'Nichts. Es gibt keine In-App-Käufe und kein Abo.'],
      ['Ersetzt WattPose einen Bike-Fit?', 'Nein. Für die Einstellung deines Rads ist ein professioneller Bike-Fit der richtige Weg. WattPose ergänzt ihn als Werkzeug zur Selbstkontrolle: Du prüfst zwischen den Terminen selbst, ob du deine Position hältst, und kannst den Bike-Fit-Report zu deinem Fitter mitnehmen.'],
      ['Welche Daten verlassen mein iPhone?', 'Kamerabilder und Haltungsdaten nicht. Google ML Kit, die Bibliothek für die Posenerkennung, sendet laut Google technische Nutzungs- und Leistungsdaten wie Gerätetyp und Verarbeitungszeit. Teilen und Fehlerberichte passieren nur, wenn du sie selbst auslöst.'],
    ] as [string, string][],
  },

  cta: {
    title: 'Heute Abend auf der Rolle ausprobieren.',
    text: 'Gratis, ohne Konto, in wenigen Minuten eingerichtet.',
  },

  footer: {
    contact: 'Kontakt',
    bug: 'Fehler melden',
    bugSubject: 'WattPose Fehlerbericht',
    privacy: 'Datenschutz',
    appStore: 'App Store',
    tagline: 'Haltungsanalyse für die Rolle.',
  },
}

export type Content = typeof de

const en: Content = {
  meta: {
    title: 'WattPose – Posture Analysis for Indoor Cycling',
    description:
      'WattPose uses your iPhone camera to measure back angle, knee extension and head position while you ride the trainer. With collapse point, posture × power and a bike-fit report as PDF. Free, no account.',
    ogLocale: 'en_US',
    privacyTitle: 'Privacy – WattPose',
    privacyDescription: 'What data the WattPose app and this website process.',
  },

  nav: {
    measure: 'Measurement',
    live: 'Live coaching',
    features: 'Features',
    report: 'Bike-fit report',
    faq: 'FAQ',
    download: 'Get the app',
    switchTo: 'Deutsch',
    switchLabel: 'Auf Deutsch wechseln',
    home: 'Home',
    skip: 'Skip to content',
  },

  appStore: {
    cta: 'Free on the App Store',
    aria: 'Get WattPose free on the App Store',
  },

  hero: {
    eyebrow: 'Posture check for the trainer',
    title: 'Your bike fit, checked on every ride.',
    lead:
      'WattPose uses your iPhone camera to measure your back angle, knee extension and head position while you ride. You check for yourself whether you hold your position through long sessions, and see the minute your posture starts to slip.',
    secondary: 'How it works',
    facts: ['Free, no subscription', 'No account', 'Camera images stay on the device'],
    readoutLabel: 'Sample session',
    readout: [
      ['Back angle', '46.5°'],
      ['Knee extension', '145.4°'],
      ['Aero time', '83 %'],
      ['Out of saddle', '12 %'],
    ],
    phoneAlts: [
      'Post-ride analysis with session score 88 and skeleton replay',
      'Collapse point over three weeks: from minute 25 to minute 45',
      'Back angle and power on one timeline',
    ],
  },

  measure: {
    eyebrow: 'What it measures',
    title: 'Six posture metrics, straight from the camera image.',
    lead:
      'Pose detection finds 33 body landmarks in every frame. WattPose turns them into the angles and distances a bike fit looks at too.',
    sideTitle: 'Camera from the side',
    side: [
      ['Back angle', 'Torso lean, measured from the vertical at the hip.'],
      ['Knee extension', 'Knee angle at the bottom of the stroke. Shows whether your saddle height fits.'],
      ['Head position', 'How far your head drops as you tire.'],
    ],
    frontTitle: 'Camera from the front',
    front: [
      ['Knee stability', 'Whether your knee tracks straight over the pedal or drifts inward.'],
      ['Shoulder symmetry', 'Whether both shoulders stay level.'],
      ['Hip rocking', 'How far your hips shift sideways as you pedal.'],
    ],
    notes: [
      'If the camera is tilted or too close, WattPose shows no number rather than a wrong one.',
      'Out of the saddle, posture metrics pause, because they only apply when seated.',
    ],
    figure: {
      plumb: 'Vertical',
      back: 'Back angle',
      knee: 'Knee extension',
      head: 'Head position',
      caption: "Skeleton from the app's demo session, drawn to scale.",
      title: 'Side view of a cyclist skeleton with a back angle of 46.5 degrees from vertical',
    },
  },

  live: {
    eyebrow: 'While you ride',
    title: 'Cues you get without looking at the screen.',
    lead:
      "Mid-interval you won't look at your iPhone. So WattPose tells you by voice when your posture leaves its target range.",
    items: [
      ['Voice coach', 'A short cue when your back angle, knee or head leaves the target range. On screen, the metric turns red.'],
      ['Out-of-saddle detection', 'When you stand up, WattPose sees the hip rise and pauses posture metrics. At the end you see your out-of-saddle share.'],
      ['Ghost overlay', 'The skeleton of your best session sits semi-transparent over the live image, so you see at once whether you sit more upright today.'],
    ],
    caption: "Original elements from the app's live view",
    alts: {
      feedback: 'Warning: adjust your torso angle, aim for a 45 to 55 degree forward lean',
      metrics: 'Back angle 34 degrees with warning icon, knee extension 146 degrees fine',
      standing: 'Out of the saddle: posture paused, share 12 percent',
      ghost: 'Ghost: best form from 14 September, 48 degrees, now 46 degrees',
    },
  },

  features: {
    eyebrow: 'After the ride',
    title: 'Every session becomes a posture log.',
    rows: [
      {
        tag: 'New',
        label: 'Posture × power',
        title: 'See what your posture costs you.',
        text:
          'WattPose puts your back angle and your power on one timeline and sums up what happened.',
        quote: 'In minute 40 your back angle dropped by 14°. Your power fell by 25 W in the same moment.',
        points: [
          'Power live from your smart trainer over Bluetooth (FTMS or Cycling Power)',
          'Or after the ride from a FIT file, for example from Zwift',
        ],
        screen: '01_posture_power',
        alt: 'Chart of back angle and power with the collapse at minute 40 marked',
      },
      {
        tag: '',
        label: 'Collapse point',
        title: 'Hold your form longer. Week after week.',
        text:
          'WattPose finds the minute your posture broke down. Over several weeks you watch that point move later.',
        quote: '3 weeks ago: minute 25. Today: minute 45.',
        points: [
          'Trend across all sessions, including rides without a collapse',
          'A matching exercise for your weakest spot, such as plank or clamshells',
        ],
        screen: '03_collapse_trend',
        alt: 'Line chart: the collapse point moves from minute 25 to minute 45 over three weeks',
      },
      {
        tag: '',
        label: 'Share',
        title: 'Your form, ready for Strava and Instagram.',
        text:
          'The form card puts score, skeleton, aero time and collapse point on one image. You also get a 10-second highlight of your skeleton as a video.',
        quote: '',
        points: ['Share from the iOS share sheet', 'Video as MP4, ready for Strava'],
        screen: '04_form_card',
        alt: 'Form card with the WattPose logo, skeleton and form score 88',
      },
    ],
  },

  report: {
    eyebrow: 'Bike-fit report',
    title: 'Take it to your bike fitter.',
    text:
      'From every session WattPose creates a PDF report. It holds your seated metrics with target ranges, a posture snapshot, your back angle across the whole ride and notes for your fitter.',
    note:
      'A professional bike fit remains the foundation of your position. WattPose is an extra tool for checking yourself: you see whether you hold the position you were set up in, and you bring your fitter data from your own sessions.',
    caption: 'Page 1 of a report created from the demo session',
    alt: 'Bike-fit report PDF: form score 76, collapse at minute 38, metrics table and back angle over time',
  },

  history: {
    eyebrow: 'History',
    title: 'Every session stays on your iPhone.',
    text: 'Form score, aero time, estimated CdA and power across all rides, with no account and no cloud.',
    note:
      'CdA and power figures are estimates relative to your own calibration position, not wind-tunnel measurements.',
    shots: [
      ['05_session_overview', 'Session details', 'Session details with score 88, back angle 46.5 degrees and knee extension 145.4 degrees'],
      ['06_stats_overview', 'All rides', 'Statistics across 8 sessions with average score, power and CdA'],
    ],
  },

  how: {
    eyebrow: 'How it works',
    title: 'Three steps to your first session.',
    steps: [
      ['Set up', 'Stand your iPhone upright about 2–3 m away: from the side for back and knees, from the front for knee stability and CdA.'],
      ['Calibrate', 'Sit still for a few seconds. WattPose checks camera angle, distance and tilt before it measures.'],
      ['Ride and review', 'Ride your workout as usual. Afterwards you get your score, collapse point, report and form card.'],
    ],
  },

  privacy: {
    eyebrow: 'Privacy',
    title: 'Your rides belong to you.',
    text:
      'Pose detection runs on the iPhone. Camera images are never stored or uploaded, and sessions live only in the app. There is no account and no cloud.',
    link: 'Read the privacy policy',
  },

  faq: {
    eyebrow: 'FAQ',
    title: 'Questions and answers',
    items: [
      ['Do I need a smart trainer?', 'No. Posture, collapse point, report and form card work with the camera alone. For posture × power, connect a trainer over Bluetooth or import a FIT file after the ride.'],
      ['Which devices are supported?', 'iPhone and iPad. The exact system requirements are listed on the App Store.'],
      ['How accurate are the numbers?', 'Angles are calculated from body landmarks that pose detection finds in the camera image. That is enough to see changes reliably within a ride and across weeks. Absolute values depend on camera position and clothing. If the camera is badly placed, WattPose shows no values.'],
      ['Does it work outdoors?', 'WattPose is built for the indoor trainer. Camera and bike have to stay still for the measurement to hold.'],
      ['What does WattPose cost?', 'Nothing. There are no in-app purchases and no subscription.'],
      ['Does WattPose replace a bike fit?', 'No. Setting up your bike is the job of a professional bike fit. WattPose adds to it as a tool for checking yourself: between appointments you see whether you hold your position, and you can take the bike-fit report to your fitter.'],
      ['What data leaves my iPhone?', 'Camera images and posture data do not. According to Google, ML Kit, the library behind pose detection, sends technical usage and performance data such as device type and processing time. Sharing and bug reports only happen when you start them.'],
    ],
  },

  cta: {
    title: 'Try it on the trainer tonight.',
    text: 'Free, no account, set up in a few minutes.',
  },

  footer: {
    contact: 'Contact',
    bug: 'Report a bug',
    bugSubject: 'WattPose bug report',
    privacy: 'Privacy',
    appStore: 'App Store',
    tagline: 'Posture analysis for indoor cycling.',
  },
}

export const content: Record<Lang, Content> = { de, en }

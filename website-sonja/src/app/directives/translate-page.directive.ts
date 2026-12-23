import { isPlatformBrowser } from '@angular/common';
import {
  AfterViewInit,
  Directive,
  ElementRef,
  OnDestroy,
  PLATFORM_ID,
  effect,
  inject,
} from '@angular/core';
import { LanguageService } from '../services/language.service';

const EN: Record<string, string> = {
  Start: 'Home',
  Herausforderungen: 'Challenges',
  Leistungen: 'Services',
  Projekte: 'Projects',
  'Über mich': 'About me',
  Übersicht: 'Overview',
  Motivation: 'Motivation',
  Nachweise: 'Credentials',
  Kontakt: 'Contact',
  'Sprache auswählen': 'Select language',
  'Deutsch auswählen': 'Select German',
  'Englisch auswählen': 'Select English',
  Hauptnavigation: 'Main navigation',
  'Mobile Hauptnavigation': 'Mobile main navigation',
  'Farbschema wechseln': 'Toggle color scheme',
  'Navigation öffnen oder schließen': 'Open or close navigation',
  'Digitale Lösungen für Vereine': 'Digital solutions for associations',
  'Digitale Lösungen für': 'Digital solutions for',
  Vereine: 'associations',
  'Websites, Portale und digitale Prozesse – mit persönlicher Erfahrung im Bereich seltene Erkrankungen und Verständnis für ehrenamtliche Strukturen.':
    'Websites, portals and digital processes – backed by personal experience with rare diseases and an understanding of volunteer-led organisations.',
  'Barrierearm, modern und einfach – für jedes Alter.':
    'Accessible, modern and easy to use – for every age.',
  'Leistungen ansehen': 'View services',
  'Projekt besprechen': 'Discuss a project',
  'Herausforderungen im Vereinsalltag': 'Challenges in everyday association work',
  'Kommt Ihnen das bekannt vor?': 'Does this sound familiar?',
  'Welche dieser Aussagen beschreibt gerade Ihren Vereinsalltag?':
    'Which of these statements best describes your organisation right now?',
  'Wählen Sie aus, was Ihren Vereinsalltag gerade beschäftigt.':
    'Select the topics currently affecting your organisation.',
  'Typische Herausforderungen im Vereinsalltag auswählen':
    'Select typical challenges in everyday association work',
  'Unsere Website ist seit Jahren nicht aktualisiert und funktioniert auf dem Smartphone nur eingeschränkt.':
    'Our website has not been updated in years and only works to a limited extent on smartphones.',
  'Unsere Mitgliederverwaltung besteht aus mehreren Excel-Listen, die niemand vollständig überblickt.':
    'Our membership administration consists of several spreadsheets that nobody can fully keep track of.',
  'Uns fehlt technisches Know-how, um gute Entscheidungen zu Website und Software zu treffen.':
    'We lack the technical expertise to make good decisions about our website and software.',
  'Bei einem Wechsel im Vorstand gehen Zugänge, Abläufe und wichtiges Wissen verloren.':
    'When board members change, access credentials, processes and important knowledge are lost.',
  'Dann schauen wir uns gemeinsam an, was bleiben kann und wo eine Modernisierung sinnvoll ist.':
    'Together, we will assess what can stay and where modernisation makes sense.',
  'Ich kann Ihre Prozesse analysieren und prüfen, welche Abläufe sich sinnvoll digitalisieren lassen.':
    'I can analyse your processes and identify which workflows can be digitised effectively.',
  'Ich übersetze technische Möglichkeiten in verständliche Entscheidungen und begleite Sie bei der Umsetzung.':
    'I turn technical options into clear decisions and support you through implementation.',
  'Gemeinsam schaffen wir klare Strukturen, damit Zugänge, Abläufe und Wissen dauerhaft erhalten bleiben.':
    'Together, we will create clear structures so access, processes and knowledge are retained.',
  'Das klingt nach einem Projekt, bei dem ich Sie unterstützen kann.':
    'This sounds like a project I can help you with.',
  'Auf Basis Ihrer Auswahl können wir uns gemeinsam': 'Based on your selection, we can look at',
  'Projekt besprechen →': 'Discuss a project →',
  'Finde jetzt deine individuelle Lösung und lasse dich beraten.':
    'Find your tailored solution and get advice.',
  Abschicken: 'Submit',
  'Dein nächster Schritt': 'Your next step',
  'Hol dir deine individuelle Lösung': 'Get your tailored solution',
  'Erzähl mir, was dein Verein braucht – gemeinsam finden wir eine Lösung, die wirklich zu euch passt. Nimm jetzt unverbindlich Kontakt mit mir auf.':
    'Tell me what your organisation needs – together we will find a solution that truly fits. Get in touch with no obligation.',
  'E-Mail schreiben': 'Write an email',
  'Kontaktformular ausfüllen': 'Complete contact form',
  'Fenster schließen': 'Close window',
  'Ich kenne diese Herausforderungen aus eigener Erfahrung und entwickle Lösungen, die dazu passen:':
    'I know these challenges from personal experience and develop solutions that fit:',
  'bezahlbar, einfach zu pflegen und langfristig tragfähig.':
    'affordable, easy to maintain and sustainable.',
  'Digitale Lösungen, die im Alltag funktionieren': 'Digital solutions that work in everyday life',
  'Speziell für Vereine – verständlich beraten, zuverlässig umgesetzt und im ehrenamtlichen Alltag langfristig nutzbar.':
    'Designed for associations – clear advice, reliable implementation and built for long-term use by volunteer teams.',
  Analyse: 'Analysis',
  'Bestandsaufnahme Ihrer aktuellen Prozesse und Systeme.':
    'Assessment of your current processes and systems.',
  Konzept: 'Concept',
  'Gemeinsame Planung von Architektur und Lösungsansatz.':
    'Joint planning of the architecture and solution approach.',
  Umsetzung: 'Implementation',
  'Entwicklung Ihrer individuellen Softwarelösung.':
    'Development of your individual software solution.',
  Wartung: 'Maintenance',
  'Langfristige Betreuung und zuverlässiger Support.':
    'Long-term maintenance and reliable support.',
  'Wie aus eigener Erfahrung eine digitale Lösung entsteht, die anderen hilft.':
    'How personal experience becomes a digital solution that helps others.',
  Praxisbeispiel: 'Case study',
  'Von Betroffenen für Betroffene': 'By people affected, for people affected',
  'Das Portal macht Informationen rund um Phenylketonurie leichter zugänglich und bereitet komplexe Inhalte verständlich auf. Ich lebe selbst seit meiner Geburt mit PKU und weiß deshalb genau, worauf es dabei ankommt.':
    'The portal makes information about phenylketonuria easier to access and presents complex topics clearly. I have lived with PKU since birth myself, so I know exactly what matters.',
  'Für Betroffene': 'For people affected',
  'Verständliche Informationen und einfache Nutzung': 'Clear information and easy use',
  'Für Vereine': 'For associations',
  'Digitales Wissen zugänglich vermitteln': 'Make digital knowledge accessible',
  'Projekt entdecken': 'Explore project',
  'Warum mir Vereinsarbeit am Herzen liegt': 'Why association work matters to me',
  'für Vereine': 'for associations',
  'Softwareentwicklerin & Informatik-Studentin': 'Software developer & computer science student',
  'Unternehmen oder Verein': 'Company or association',
  'Schwarz auf weiß': 'In black and white',
  'Angular-Zertifikat': 'Angular certificate',
  'Angular ist die Technik, mit der ich moderne Websites und Webanwendungen baue.':
    'Angular is the technology I use to build modern websites and web applications.',
  'Auf der Bühne': 'On stage',
  Podiumsdiskussion: 'Panel discussion',
  'Bei der E.S.PKU-Konferenz 2025 saß ich mit auf dem Podium und wurde interviewt.':
    'I sat on the panel at the 2025 E.S.PKU conference and was interviewed.',
  'Was ich für Sie übernehme': 'What I take care of for you',
  'Von der ersten Idee bis zur Betreuung nach dem Start: alles aus einer Hand und verständlich erklärt.':
    'From the first idea to support after launch: everything from a single source and clearly explained.',
  'Moderne, barrierearme Websites, die auf jedem Gerät gut aussehen und einfach zu bedienen sind.':
    'Modern, accessible websites that look good on every device and are easy to use.',
  'Woran ich arbeite': 'What I am working on',
  'Meine eigenen Angebote und Projekte, von der Idee bis zum fertigen Produkt.':
    'My own services and projects, from the idea to the finished product.',
  'So erreichen Sie mich': 'How to reach me',
  'Erzählen Sie mir von Ihrer Idee.': 'Tell me about your idea.',
  'Auch wenn noch nicht alles klar ist: Schreiben Sie mir einfach. Ich melde mich persönlich, und wir finden zusammen den nächsten Schritt.':
    'Even if not everything is clear yet, just write to me. I will reply personally, and together we will find the next step.',
  'Moin, ich bin Sonja': 'Hi, I’m Sonja',
  'Ich liebe es, Software und Websites zu entwickeln und dabei zuzusehen, wie aus einer Idee Schritt für Schritt etwas Fertiges wird.':
    'I love developing software and websites and watching an idea turn into something finished, step by step.',
  'Gelernt habe ich das nicht nur im Informatikstudium an der CAU Kiel, sondern auch in der Praxis: Vier Jahre lang habe ich als Werkstudentin bei REWE Digital Software entwickelt.':
    'I learned this not only in my computer science degree at Kiel University but also on the job: for four years I developed software as a working student at REWE Digital.',
  'Früher brauchte man für vieles ein ganzes Team. Mit KI schaffe ich das heute allein und deutlich schneller. Damit das Ergebnis auch wirklich gut wird, braucht es aber jemanden, der Software und Architektur versteht. Genau diese Verbindung bekommen Sie bei mir: mit Kielstack für Unternehmen und mit Vereinleicht für Vereine.':
    'Many things used to take a whole team. With AI, I can now do them on my own and much faster. But for the result to be really good, it takes someone who understands software and architecture. That is exactly the combination you get with me: with Kielstack for businesses and with Vereinleicht for associations.',
  'Wenn ich nicht entwickle, singe ich gern. Zu Hause warten zwei Katzen und ein Hund, gefühlt also ein ganzer Zoo.':
    'When I am not coding, I love to sing. Two cats and a dog are waiting at home, so it feels like a whole zoo.',
  'Als Softwareentwicklerin aus Kiel berate ich Unternehmen und Vereine, entwickle ihre Website oder Software und betreue sie auch danach. Sie bekommen alles aus einer Hand und müssen sich um die Technik nicht mehr kümmern.':
    'As a software developer from Kiel, I advise businesses and associations, build their website or software and keep supporting them afterwards. You get everything from a single source and no longer have to worry about the technology.',
  'Als Softwareentwicklerin unterstütze ich Vereine dabei, ihre':
    'As a software developer, I help associations make their',
  'wichtige Arbeit digital sichtbar und leicht zugänglich zu machen. Mein Fokus liegt auf':
    'important work visible and easily accessible online. I focus on',
  'verständlichen, zuverlässigen Lösungen, die auch im ehrenamtlichen Alltag gut funktionieren –':
    'clear, reliable solutions that work well in volunteer-led day-to-day operations –',
  'bezahlbar, einfach zu pflegen und ohne unnötigen Fachjargon.':
    'affordable, easy to maintain and without unnecessary jargon.',
  Fähigkeiten: 'Skills',
  Entwicklung: 'Development',
  Beratung: 'Consulting',
  Akademisch: 'Academic',
  Mehr: 'More',
  Weniger: 'Less',
  'Fähigkeiten im Überblick': 'Skills overview',
  Kategorie: 'Category',
  Technologien: 'Technologies',
  Datenbanken: 'Databases',
  'Tools & Plattformen': 'Tools & platforms',
  Architektur: 'Architecture',
  Methoden: 'Methods',
  'Agile Softwareentwicklung': 'Agile software development',
  Sprachen: 'Languages',
  'Mein Team': 'My team',
  'UI/UX-Beratung': 'UI/UX consulting',
  '„Spezialisiert auf Tastaturtests und spontane Code-Reviews.“':
    '“Specialising in keyboard testing and spontaneous code reviews.”',
  '„Feedback basiert überwiegend auf Blicken. Positive Bewertung wird durch Schnurren signalisiert.“':
    '“Feedback is mostly given through looks. Positive ratings are signalled by purring.”',
  '„Verantwortlich für Pausen, Motivation und regelmäßige Spaziergang-Erinnerungen.“':
    '“Responsible for breaks, motivation and regular walk reminders.”',
  'Kompetenz und Engagement': 'Expertise and commitment',
  Fachkompetenz: 'Professional expertise',
  'Skill-Zertifikat': 'Skills certificate',
  'Zertifikat direkt im Browser ansehen.': 'View the certificate directly in your browser.',
  'Nachweis öffnen →': 'Open credential →',
  Engagement: 'Commitment',
  'ESPKU-Podiumsdiskussion': 'ESPKU panel discussion',
  'Teilnahmenachweis geschützt ansehen.': 'View the protected proof of participation.',
  'Nachweis ansehen →': 'View credential →',
  'Ansicht schließen': 'Close view',
  'Bereit für Ihre Idee': 'Ready for your idea',
  'Lassen Sie uns Ihre Idee gemeinsam weiterentwickeln.': 'Let’s develop your idea together.',
  'Sie haben eine Idee, ein konkretes Problem oder wissen noch nicht genau, wo Sie anfangen sollen? Schreiben Sie mir – wir finden gemeinsam den passenden nächsten Schritt.':
    'Do you have an idea, a specific problem, or are you unsure where to start? Send me a message – together we will find the right next step.',
  'Vorteile der Kontaktaufnahme': 'Benefits of getting in touch',
  Unverbindlich: 'No obligation',
  Persönlich: 'Personal',
  Verständlich: 'Clear',
  'Direkter Kontakt': 'Get in touch',
  'Erzählen Sie mir von Ihrem Projekt.': 'Tell me about your project.',
  'Öffnen Sie das Kontaktformular und senden Sie mir Ihre Anfrage in wenigen Schritten.':
    'Open the contact form and send your enquiry in just a few steps.',
  'Kontaktformular öffnen': 'Open contact form',
  'Oder direkt per E-Mail schreiben': 'Or write an email directly',
  'Kontaktformular schließen': 'Close contact form',
  'Kontakt aufnehmen': 'Get in touch',
  'Wie möchten Sie Kontakt aufnehmen?': 'How would you like to get in touch?',
  'Wählen Sie einfach den Weg, der für Sie am besten passt.':
    'Simply choose the option that suits you best.',
  'Kontaktart auswählen': 'Choose contact method',
  Kontaktformular: 'Contact form',
  'Schreiben Sie direkt eine E-Mail. Die Adresse bleibt immer sichtbar – auch wenn Sie das Kontaktformular verwenden.':
    'Send an email directly. The address always remains visible – even when you use the contact form.',
  'E-Mail schreiben an': 'Write an email to',
  'Kostenloses und unverbindliches Erstgespräch': 'Free, no-obligation initial consultation',
  'E-Mail-Adresse *': 'Email address *',
  'Ihr Name': 'Your name',
  'Telefonnummer *': 'Phone number *',
  'Ihre Telefonnummer': 'Your phone number',
  Verein: 'Association',
  '(optional)': '(optional)',
  'Ihre Nachricht *': 'Your message *',
  'Nachricht direkt senden': 'Send message',
  'Ihre Angaben werden ausschließlich zum Versand dieser Nachricht verwendet.':
    'Your details are used solely to send this message.',
  'Wird gesendet …': 'Sending …',
  'Bitte prüfen Sie die markierten Felder.': 'Please check the highlighted fields.',
  'Bitte einen Namen angeben.': 'Please enter a name.',
  'Name muss mindestens 2 Zeichen lang sein.': 'Name must be at least 2 characters long.',
  'Bitte eine E-Mail-Adresse angeben.': 'Please enter an email address.',
  'Bitte eine gültige E-Mail-Adresse angeben.': 'Please enter a valid email address.',
  'Bitte eine Telefonnummer angeben.': 'Please enter a phone number.',
  'Bitte eine Nachricht eingeben.': 'Please enter a message.',
  'Nachricht muss mindestens 10 Zeichen lang sein.': 'Message must be at least 10 characters long.',
  'Vielen Dank für Ihre Nachricht. Ich melde mich zeitnah bei Ihnen.':
    'Thank you for your message. I will get back to you shortly.',
  'Ihre Idee. Mein\u00a0Code.': 'Your idea. My code.',
  'Gemeinsam läuft’s.': 'Together, it works.',
  Impressum: 'Legal notice',
  'Alle Rechte vorbehalten.': 'All rights reserved.',
  Barrierefreiheit: 'Accessibility',
  'Zum Hauptinhalt springen': 'Skip to main content',
  'Diese Website informiert über digitale Beratungs- und Entwicklungsleistungen für Vereine. Interessierte können die Leistungen und Projekte kennenlernen und über E-Mail oder ein Kontaktformular eine unverbindliche Anfrage senden.':
    'This website provides information about digital consulting and development services for associations. Visitors can learn about services and projects and send a no-obligation enquiry by email or contact form.',
  'Barrierefreie Nutzung': 'Accessible use',
  'Die Website ist für die Bedienung mit Tastatur und assistiven Technologien ausgelegt. Sie bietet eine logische Überschriftenstruktur, sichtbare Fokusmarkierungen, beschriftete Formulare, Alternativtexte, vergrößerbare Inhalte, anpassbare Farbdarstellung und eine reduzierte Darstellung von Bewegungen entsprechend den Geräteeinstellungen.':
    'The website is designed for keyboard operation and assistive technologies. It provides a logical heading structure, visible focus indicators, labelled forms, alternative text, resizable content, adaptable colours and reduced motion according to device settings.',
  'Stand der Vereinbarkeit': 'Compliance status',
  'Ziel ist die Vereinbarkeit mit den Anforderungen des Barrierefreiheitsstärkungsgesetzes und der Verordnung zum Barrierefreiheitsstärkungsgesetz auf Grundlage der europäischen Norm EN 301 549 und WCAG 2.2 auf Konformitätsstufe AA. Die Website wird bei Änderungen erneut geprüft.':
    'The goal is compliance with the German Accessibility Strengthening Act and its implementing ordinance, based on the European standard EN 301 549 and WCAG 2.2 at conformance level AA. The website is reviewed again when changes are made.',
  'Stand: 22. Juli 2026': 'Last updated: 22 July 2026',
  'Barriere melden': 'Report an accessibility barrier',
  'Falls Sie auf eine Barriere stoßen oder Informationen in einer anderen zugänglichen Form benötigen, schreiben Sie bitte an':
    'If you encounter an accessibility barrier or need information in another accessible format, please email',
  '. Bitte nennen Sie möglichst die betroffene Seite und beschreiben Sie das Problem.':
    '. Please identify the affected page and describe the problem where possible.',
  Marktüberwachungsbehörde: 'Market surveillance authority',
  'Zuständig ist die Marktüberwachungsstelle der Länder für die Barrierefreiheit von Produkten und Dienstleistungen (MLBF AöR). Informationen und das Kontaktformular für Verbraucherinnen und Verbraucher finden Sie auf der':
    'The competent authority is the Market Surveillance Authority of the German Federal States for the Accessibility of Products and Services (MLBF). Information and the consumer contact form are available on the',
  'Website der MLBF': 'MLBF website',
  'Angaben gemäß § 5 TMG': 'Information pursuant to Section 5 TMG',
  'Seite nicht gefunden': 'Page not found',
  'Die von Ihnen gesuchte Seite existiert leider nicht oder wurde verschoben.':
    'The page you are looking for does not exist or has been moved.',
  'Zurück zur Startseite': 'Back to home page',
};

@Directive({ selector: '[appTranslatePage]', standalone: true })
export class TranslatePageDirective implements AfterViewInit, OnDestroy {
  private readonly host = inject(ElementRef<HTMLElement>);
  private readonly language = inject(LanguageService);
  private readonly browser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly originals = new WeakMap<Node, string>();
  private observer?: MutationObserver;

  constructor() {
    effect(() => {
      this.language.language();
      if (this.browser) queueMicrotask(() => this.translateTree(this.host.nativeElement));
    });
  }

  ngAfterViewInit(): void {
    if (!this.browser) return;
    this.translateTree(this.host.nativeElement);
    this.observer = new MutationObserver(records =>
      records.forEach(record => record.addedNodes.forEach(node => this.translateTree(node))),
    );
    this.observer.observe(this.host.nativeElement, { childList: true, subtree: true });
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }

  private translateTree(root: Node): void {
    if (root.nodeType === Node.TEXT_NODE) this.translateText(root);
    root.childNodes.forEach(node => this.translateTree(node));
    if (root instanceof HTMLElement)
      ['aria-label', 'title', 'alt', 'placeholder'].forEach(attr =>
        this.translateAttribute(root, attr),
      );
  }

  private translateText(node: Node): void {
    const current = node.textContent ?? '';
    if (!this.originals.has(node)) this.originals.set(node, current);
    const original = this.originals.get(node) ?? current;
    const trimmed = original.trim();
    const translated = this.language.language() === 'en' ? EN[trimmed] : undefined;
    node.textContent = original.replace(trimmed, translated ?? trimmed);
  }

  private translateAttribute(element: HTMLElement, attribute: string): void {
    const value = element.getAttribute(attribute);
    if (!value) return;
    const key = `${attribute}:${value}`;
    if (!element.dataset['translationOriginals']) element.dataset['translationOriginals'] = '{}';
    const originals = JSON.parse(element.dataset['translationOriginals']) as Record<string, string>;
    if (!originals[key]) originals[key] = value;
    element.dataset['translationOriginals'] = JSON.stringify(originals);
    const original = originals[key];
    element.setAttribute(
      attribute,
      this.language.language() === 'en' ? (EN[original] ?? original) : original,
    );
  }
}

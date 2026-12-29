const inviteCopy = {
  en: { title: 'Join our call', description: 'You’re invited to join our call. See you in a moment.' },
  pt: { title: 'Junta-te à nossa chamada', description: 'Entra na chamada. Já nos vemos.' },
  es: { title: 'Únete a nuestra llamada', description: 'Te esperamos. Nos vemos en un momento.' },
  fr: { title: 'Rejoins notre appel', description: 'Nous t’attendons. À tout de suite.' },
  de: { title: 'Nimm an unserem Anruf teil', description: 'Wir erwarten dich. Bis gleich.' },
  it: { title: 'Unisciti alla chiamata', description: 'Ti aspettiamo. Ci vediamo tra poco.' },
};

const escapeAttribute = value => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;');

export function withInviteMetadata(html, language = 'en') {
  const copy = inviteCopy[language.toLowerCase().split('-')[0]] || inviteCopy.en;
  const title = escapeAttribute(`FaceToEar — ${copy.title}`);
  const browserTitle = escapeAttribute(`facetoear — ${copy.title}`);
  const description = escapeAttribute(copy.description);
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${browserTitle}</title>`);
  for (const [property, value] of [
    ['og:title', title], ['og:description', description],
    ['twitter:title', title], ['twitter:description', description],
  ]) {
    const tag = new RegExp(`(<meta (?:property|name)="${property}" content=")[^"]*("\\s*\\/?>)`);
    html = html.replace(tag, `$1${value}$2`);
  }
  return html;
}

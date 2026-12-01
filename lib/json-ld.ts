/**
 * Sérialise un objet pour un <script type="application/ld+json">.
 *
 * JSON.stringify seul n'échappe PAS le caractère « < ». Une valeur contenant
 * « </script> » (ou « <!-- ») refermerait donc prématurément la balise et
 * ouvrirait une injection HTML/XSS. On neutralise « < » en « < », une
 * séquence JSON strictement équivalente que les parseurs de données
 * structurées lisent à l'identique.
 *
 * Aujourd'hui les données injectées viennent de sources maîtrisées (contenu
 * admin, protégé par le RLS) : ce n'est donc pas exploitable en l'état. C'est
 * une défense en profondeur — le jour où une donnée semi-fiable (titre
 * d'article issu du webhook, par ex.) passerait ici, la balise reste close.
 */
export function jsonLdHtml(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c")
}

/* CRA — sauvegarde des données dans un fichier, pour passer d'un téléphone à un autre (17/12/2026).
 * Exporte les réglages et tous les mois (signature comprise) ; jamais le jeton Gmail ni un envoi en attente.
 * Fonctionne dans le navigateur (window.CraSauvegarde) et sous Node (tests).
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.CraSauvegarde = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  const CLE = /^cra\.(settings|m\.\d{4}-\d{2})$/;

  // stockage : un objet comme localStorage (length, key(i), getItem(k))
  function exporter(stockage, maintenant = new Date()) {
    const donnees = {};
    for (let i = 0; i < stockage.length; i++) {
      const k = stockage.key(i);
      if (!CLE.test(k)) continue;
      try { donnees[k] = JSON.parse(stockage.getItem(k)); } catch { /* valeur abîmée : ignorée */ }
    }
    return { app: 'CRA', format: 1, date: maintenant.toISOString(), donnees };
  }

  // Lit le texte d'un fichier de sauvegarde ; rend [[clé, valeur JSON]…] ou lève une erreur en français.
  function lire(texte) {
    let o;
    try { o = JSON.parse(texte); } catch { throw new Error('Ce fichier n\'est pas une sauvegarde du CRA.'); }
    if (!o || o.app !== 'CRA' || o.format !== 1 || !o.donnees || typeof o.donnees !== 'object') throw new Error('Ce fichier n\'est pas une sauvegarde du CRA.');
    const lignes = Object.entries(o.donnees).filter(([k, v]) => CLE.test(k) && v && typeof v === 'object');
    if (!lignes.length) throw new Error('La sauvegarde est vide.');
    return lignes.map(([k, v]) => [k, JSON.stringify(v)]);
  }

  const nomFichier = (d = new Date()) => `cra-sauvegarde-${d.toISOString().slice(0, 10)}.json`;

  return { exporter, lire, nomFichier };
});

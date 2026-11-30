/* 購入枠（差し替え可能な部品）
   ページのHTMLには「今の中身」（店頭購入の案内＋ホームケアページへのリンク）をそのまま書いておく。
   JavaScriptが動かなくても、HTMLの中身がそのまま表示される。

   ECができたら、下の PURCHASE_SLOT を書き換えるだけで、全ページの購入枠のリンク先と文言が切り替わる。
   - href: 購入先のURL（null のあいだは何もしない＝HTMLのまま）
   - linkText: リンクの文言（null ならHTMLのまま）
   - text: 案内文（null ならHTMLのまま）
   検索エンジン向けにHTML側も差し替えたいときは、各ページの data-purchase-slot の中身を同じ内容に書き換える。 */
(function () {
  var PURCHASE_SLOT = {
    href: null,
    linkText: null,
    text: null
  };
  if (!PURCHASE_SLOT.href && !PURCHASE_SLOT.linkText && !PURCHASE_SLOT.text) return;
  function apply() {
    document.querySelectorAll('[data-purchase-slot]').forEach(function (slot) {
      var a = slot.querySelector('.purchase-slot-link');
      var p = slot.querySelector('.purchase-slot-text');
      if (a && PURCHASE_SLOT.href) a.setAttribute('href', PURCHASE_SLOT.href);
      if (a && PURCHASE_SLOT.linkText) a.textContent = PURCHASE_SLOT.linkText;
      if (p && PURCHASE_SLOT.text) p.textContent = PURCHASE_SLOT.text;
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', apply);
  else apply();
})();

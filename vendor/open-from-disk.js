/* Local file helper. The pages render from their inline <x-dc> templates. */
(function () {
  if (location.protocol !== 'file:') return;

  var observer = new MutationObserver(function (mutations) {
    for (var i = 0; i < mutations.length; i++) {
      var nodes = mutations[i].addedNodes;
      for (var j = 0; j < nodes.length; j++) {
        var node = nodes[j];
        if (
          node instanceof HTMLLinkElement &&
          node.relList &&
          node.relList.contains('stylesheet') &&
          /^https:\/\/fonts\.googleapis\.com\//.test(node.href)
        ) {
          var media = node.getAttribute('data-from-disk-media') || node.media || 'all';
          node.setAttribute('data-from-disk-media', media);
          node.media = 'print';
          node.addEventListener('load', function () {
            this.media = this.getAttribute('data-from-disk-media') || 'all';
          }, { once: true });
        }
      }
    }
  });

  observer.observe(document.documentElement, { childList: true, subtree: true });
})();

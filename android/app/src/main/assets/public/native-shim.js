// Makes blob downloads (PDF reports, JSON backups) work inside the Android WebView
// by saving to the app cache and opening the system share sheet.
(function () {
  var cap = window.Capacitor;
  if (!cap || !cap.isNativePlatform || !cap.isNativePlatform()) return;
  var P = cap.Plugins || {};

  function blobToBase64(blob) {
    return new Promise(function (res, rej) {
      var r = new FileReader();
      r.onload = function () { res(String(r.result).split(',')[1]); };
      r.onerror = rej;
      r.readAsDataURL(blob);
    });
  }

  async function saveAndShare(a) {
    try {
      var blob = await (await fetch(a.href)).blob();
      var name = a.download || 'file';
      var data = await blobToBase64(blob);
      var out = await P.Filesystem.writeFile({ path: name, data: data, directory: 'CACHE' });
      await P.Share.share({ title: name, url: out.uri, dialogTitle: 'Save or share ' + name });
    } catch (e) {
      console.error('Native save failed:', e);
      alert('Could not save file: ' + (e && e.message ? e.message : e));
    }
  }

  function intercept(a) {
    return a && a.download && typeof a.href === 'string' && a.href.indexOf('blob:') === 0;
  }

  var origClick = HTMLAnchorElement.prototype.click;
  HTMLAnchorElement.prototype.click = function () {
    if (intercept(this)) { saveAndShare(this); return; }
    return origClick.apply(this, arguments);
  };
  var origDispatch = HTMLAnchorElement.prototype.dispatchEvent;
  HTMLAnchorElement.prototype.dispatchEvent = function (ev) {
    if (ev && ev.type === 'click' && intercept(this)) { saveAndShare(this); return true; }
    return origDispatch.apply(this, arguments);
  };
})();

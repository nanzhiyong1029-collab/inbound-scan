// P-341 (user 11-30): the old page 1.9.52.4 is closed. A cached old index.html that loads this file shows the notice instead.
(function () {
  document.body.innerHTML = '<div style="max-width:420px;margin:40px auto;padding:22px;border:2px solid #F59E0B;border-radius:16px;font:17px/1.6 sans-serif;background:#fff">' +
    '<h1 style="font-size:24px;margin:0 0 12px">⛔ 旧版已停用</h1><p>系统已搬到新版。请找仓管要新的 PDA 链接。</p>' +
    '<p>This old page is closed — the system has moved. Ask the warehouse supervisor for the new link.</p>' +
    '<p>စနစ်ဟောင်းကို ပိတ်လိုက်ပါပြီ။ လင့်ခ်အသစ်ကို ဂိုဒေါင်တာဝန်ခံထံ တောင်းပါ။</p></div>';
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(function () {});
})();

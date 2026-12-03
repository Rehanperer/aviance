/* beacon.js — tells Aviance OS that somebody is on the site, and nudges the
   owner's phone once when they arrive and once if they start booking.

   What it sends: a random session key the browser invents, the path, the
   referrer, and which stage of the funnel the page is. No name, no email, no
   IP address, no fingerprint, no cookie. The key lives in sessionStorage, so
   closing the tab forgets it.

   It only pings while the tab is actually in front of somebody. A tab left
   open behind a laptop lid is not a visitor, and the owner's phone should not
   say it is.

   To stop your own visits showing up: open the site once with ?me=1 on the
   end. That marks this browser as yours, for good, on this device. */
(function () {
  'use strict';
  var URL_ = 'https://zjbxnkpktbghhudjbxhk.supabase.co/functions/v1/site-beacon';
  var EVERY = 20000;        /* a check-in every 20s; the view calls you gone after 2 minutes */

  /* Is this the owner's own browser? Once marked, always marked. */
  var mine = false;
  try {
    if (/[?&]me=1\b/.test(location.search)) localStorage.setItem('av_me', '1');
    mine = localStorage.getItem('av_me') === '1';
  } catch (e) { /* private mode: treat as a visitor */ }

  /* Do not count the people building the thing. */
  if (location.hostname === 'localhost' || location.hostname === '127.0.0.1') return;

  var key;
  try {
    key = sessionStorage.getItem('av_k');
    if (!key) {
      key = (Date.now().toString(36) + Math.random().toString(36).slice(2, 12) +
             Math.random().toString(36).slice(2, 8));
      sessionStorage.setItem('av_k', key);
    }
  } catch (e) { return; }   /* no storage, no session: better to send nothing than to send noise */

  /* Which part of the funnel this page is. /book is somebody with intent. */
  function here() {
    var p = location.pathname;
    return /\/book/.test(p) ? 'booking' : 'browsing';
  }
  var stage = here();

  var ref = '';
  try { ref = document.referrer || ''; } catch (e) {}

  var stopped = false;
  function ping() {
    if (stopped) return;
    try {
      fetch(URL_, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          k: key, path: location.pathname, ref: ref, stage: stage, me: mine
        }),
        keepalive: true,
        mode: 'cors',
      }).catch(function () { /* a missed beacon is not worth a console error */ });
    } catch (e) {}
  }

  /* The page can say the funnel moved on: avBeacon('booked') when a booking
     actually completes. */
  window.avBeacon = function (s) {
    if (s === 'browsing' || s === 'booking' || s === 'booked') { stage = s; ping(); }
  };

  var timer = null;
  function run() {
    if (timer) return;
    ping();
    timer = setInterval(function () {
      if (document.visibilityState === 'visible') ping();
    }, EVERY);
  }
  function halt() { if (timer) { clearInterval(timer); timer = null; } }

  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'visible') run(); else halt();
  });
  window.addEventListener('pagehide', function () { stopped = true; halt(); });

  if (document.visibilityState === 'visible') run();
})();

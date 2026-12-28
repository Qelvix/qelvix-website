// Demo video player (home page, /demo and /demo-video). The <video> has native controls and works without this file.
// This adds the large play button on the poster and the "jump to" buttons.
(function () {
  'use strict';
  document.querySelectorAll('[data-video]').forEach(function (box) {
    var video = box.querySelector('video');
    var play = box.querySelector('.video-play');
    function start() {
      var p = video.play();
      if (p && p.catch) p.catch(function () { /* blocked or failed: the native controls are still there */ });
    }
    // The native controls stay hidden behind the poster until the video is first used.
    function reveal() { play.hidden = true; video.controls = true; }
    play.hidden = false;
    video.controls = false;
    video.addEventListener('play', reveal);
    play.addEventListener('click', function () {
      reveal();
      video.focus();
      start();
    });
    // /demo-video?t=27 opens at that second. Search engines link to parts of the video this way.
    var from = Number(new URLSearchParams(location.search).get('t'));
    if (from > 0) {
      video.addEventListener('loadedmetadata', function () { video.currentTime = Math.min(from, video.duration); }, { once: true });
      video.preload = 'metadata';
      reveal();
    }
    box.querySelectorAll('[data-seek]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        reveal();
        video.currentTime = Number(btn.dataset.seek);
        video.scrollIntoView({ block: 'nearest' });
        start();
      });
    });
  });
})();

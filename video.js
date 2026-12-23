// Demo video player (home page and /demo). The <video> has native controls and works without this file.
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

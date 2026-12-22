// Example bookmarklet to remove some elements from web pages

// Tested on 2025-07-28 with Google Chrome version 138.0.7204.157
// (Official Build) (64-bit)

// javascript:(function(){

"use strict";

function handleBookmarkletError(error) {
  console.error(error);
  alert(`ERROR: ${error}`);
}

try {
  const rules = {
    "stackoverflow.com": ["div#hot-network-questions"],
    "suno.com": [
      "suno.com##section.flex.flex-col.gap-3 div.grid.\\@3xl\\/song-page\\:grid-cols-2.\\@5xl\\/song-page\\:grid-cols-3",
    ],
    "youtube.com": [
      "a.ytp-suggestion-set",
      "div.html5-endscreen.ytp-player-content.videowall-endscreen",
      "div.style-scope.ytd-watch-next-secondary-results-renderer",
    ],
  };

  const hostname = window.location.hostname;

  for (const [hn, selectors] of Object.entries(rules))
    if (hostname.endsWith(hn))
      for (const s of selectors)
        for (const elem of document.querySelectorAll(s)) elem.remove();
} catch (error) {
  handleBookmarkletError(error);
}

// })();

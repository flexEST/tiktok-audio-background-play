# TikTok Audio Background Play

A small JavaScript experiment for keeping TikTok Web audio playing when you switch tabs.

## Try it

1. Open a video on [TikTok Web](https://www.tiktok.com/) in a desktop browser and start playback.
2. Review [`script.js`](./script.js), then run it in that tab's developer console.
3. Switch tabs and listen for the audio. Reload the TikTok page to undo the changes.

## How it works

The script makes the current page report itself as visible and stops some tab visibility and window blur events from reaching other page listeners. It runs only on the page where you load it. It does not install an extension or download audio.

## Limitations

This is an unofficial experiment, not a guaranteed background player. It does not apply to TikTok's mobile app. TikTok updates and browser behavior can affect whether it works, and it cannot keep a tab playing if the browser suspends or closes it.

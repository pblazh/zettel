---
created: 2023.07.31_12:58:00
updated: 2023.08.01_02:27:39
---

#note

# Video steaming player

## Protocols

See [[Video streaming protocol]]

|Browser|DASH|HLS|
|---|---|---|
|Firefox 32|✓|✓|
|Safari 6+||✓|
|Chrome 24+|✓|✓|
|Opera 20+|✓||
|Internet Explorer 10+|✓ 11|✓|
|Firefox Mobile|✓|✓|
|Safari iOS6+||✓|
|Chrome Mobile|✓|✓|
|Opera Mobile|✓|✓|
|Android|✓|

## Third party services

- [Amazon CloudFront](https://en.wikipedia.org/wiki/Amazon_CloudFront "Amazon CloudFront")  DASH
- [AWS Elastic Transcoder](https://en.wikipedia.org/wiki/Amazon_Web_Services "Amazon Web Services") MPEG-DASH
- [Azure Media Services](https://en.wikipedia.org/wiki/Microsoft_Azure "Microsoft Azure") MPEG-DASH
- [CloudFlare](https://en.wikipedia.org/wiki/CloudFlare "CloudFlare") Stream supports transcoding into DASH

## Players

| Player                                                        | DASH | HLS | Licence | Size  |
| ------------------------------------------------------------- | ---- | --- | ------- | ----- |
| [Fluid Player](https://www.fluidplayer.com/)                  | ✓    | ✓   | MIT     | 140kB |
| [Video.js](https://videojs.com)                               | ✓    | ✓   | Apache  | 560kB |
| Radiant Media Player                                          | ✓    | ✓   | $       |       |
| JW player                                                     | ✓    | ✓   | $       |       |
| PRESTOplay                                                    | ✓    | ✓   | $+      |       |
| Rx-Player                                                     | ✓    | -   | Apache  |       |
| THEOplayer                                                    | ✓    | ✓   | $+      |       |
| bitdash                                                       | ✓    | ✓   | +       |       |
| [Dash.js](https://dashjs.org/)                                | ✓    | -   | BSD     |       |
| [Shaka-player](https://github.com/shaka-project/shaka-player) | V    | V   | Apache  |422kB     |

## Libraries

- [hls.js](https://github.com/video-dev/hls.js/)
- [dash.js](https://github.com/Dash-Industry-Forum/dash.js)
- [media-chrome](https://github.com/muxinc/media-chrome)

## Fluid player

> [!INFO] See
> [MDN: Live streaming web audio and video](https://developer.mozilla.org/en-US/docs/Web/Guide/Audio_and_video_delivery/Live_streaming_web_audio_and_video)
> [HLS Encryption](https://hlsbook.net/how-to-encrypt-hls-video-with-ffmpeg/)
> [HLS Encoding](https://hacks.mozilla.org/2015/07/streaming-media-on-demand-with-media-source-extensions/)
> [transcoding to dash and hls](https://mattcrook.io/41300/transcoding-to-dash-and-hls-with-ffmpeg)
> [encoding](https://docs.accurate.video/docs/guides/encoding-multi-bitrate-content-optimal-dash-delivery/)
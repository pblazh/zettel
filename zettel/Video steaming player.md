---
aliases: 
created: 2023.08.25 08:54
updated: 2024.07.17 07:37
tags: [note]
---

# Video steaming player

## Protocols

See [Video streaming protocol](Video%20streaming%20protocol.md)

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

See [Best practices](https://cloud.google.com/livestream/docs/best-practices)

## Third party services

### Encoding

- [AWS](https://aws.amazon.com/solutions/implementations/live-streaming-on-aws/) Streaming DASH, HLS
- [AWS Elastic transcoder](https://docs.aws.amazon.com/elastictranscoder/latest/developerguide/introduction.html)
- [Google cloud](https://cloud.google.com/livestream/docs/quickstarts/quickstart-hls) DASH, HLS
- [AWS Elastic Transcoder](https://en.wikipedia.org/wiki/Amazon_Web_Services "Amazon Web Services") MPEG-DASH
- [Azure Media Services](https://en.wikipedia.org/wiki/Microsoft_Azure "Microsoft Azure") MPEG-DASH
- [CloudFlare](https://en.wikipedia.org/wiki/CloudFlare "CloudFlare") DASH
- [hls-encoder](https://github.com/gusblacknails/hls-encoder/tree/main)
- [OBS](https://obsproject.com/)
- [HLS with FFMPEG](https://streaminglearningcenter.com/wp-content/uploads/2017/11/C202_-How-To_-Build-Your-Own-Cloud-Encoder-With-FFmpeg_final.pdf)
- [DASH with FFMPEG](https://docs.accurate.video/docs/guides/encoding-multi-bitrate-content-optimal-dash-delivery/)

### Hosting

- [Google cloud CDN](https://cloud.google.com/media-cdn/docs/quickstart)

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

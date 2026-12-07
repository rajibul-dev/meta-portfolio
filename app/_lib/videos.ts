export const videos = {
  "twitch-timestamp-tool-demo":
    "https://stream.mux.com/YQvxrxIcMmSh7iYoD9Lb02gi00ZLVr5N00p6ceMlZx00rGM.m3u8",

  "twitch-timestamp-tool-demo-2":
    "https://stream.mux.com/f1chFfXTU8mo6l01eWXauv4jI1Lqw00vv01jIeQWycLlxw.m3u8",

  "twitch-timestamp-tool-demo-3":
    "https://stream.mux.com/XwcpWkcDV21gDEG9U8bARBHleQUkvFqDwERexJQ15xs.m3u8",

  "timestamp-tool-day-1-reaction":
    "https://stream.mux.com/6DGNYCulYMFAwb6Itv3hl01r102I702P01ngv501vLD6400jE.m3u8",

  "timestamp-tool-asking-for-v2":
    "https://stream.mux.com/uMvKzhXJBg9G8JMaVIPNGlPixZoXz4sfpgctOciDagI.m3u8",
} as const;

export type VideoKey = keyof typeof videos;

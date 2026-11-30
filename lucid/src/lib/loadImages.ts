import React from 'react';

export type LoadState = {
  loaded: number;
  ready: boolean;
  shown: number;
  expand: number;
};

export async function loadImages(
  urls: string[],
  stateRef: React.MutableRefObject<LoadState>,
  onNightAndHandIn: (nightUrl: string, handUrl: string, nightBitmap: ImageBitmap) => void,
  onAllReady: (urls: string[]) => void,
  onError: () => void
) {
  try {
    const responses = await Promise.all(urls.map(url => fetch(url)));
    
    const lengths = responses.map(r => Number(r.headers.get('content-length')) || 0);
    const totalBytes = lengths.reduce((a, b) => a + b, 0);
    const hasAllLengths = lengths.every(l => l > 0);
    
    let filesDone = 0;
    const loadedBytes = new Array(urls.length).fill(0);
    const blobs: Blob[] = new Array(urls.length);
    const resolvers: (() => void)[] = [() => {}, () => {}, () => {}];
    const promises = [
      new Promise<void>(resolve => (resolvers[0] = resolve)),
      new Promise<void>(resolve => (resolvers[1] = resolve)),
      new Promise<void>(resolve => (resolvers[2] = resolve))
    ];
    
    responses.forEach((r, i) => {
      const reader = r.body?.getReader();
      const stream = new ReadableStream({
        async start(controller) {
          while (reader) {
            const { done, value } = await reader.read();
            if (done) {
              filesDone++;
              if (!hasAllLengths) {
                stateRef.current.loaded = Math.max(stateRef.current.loaded, filesDone / urls.length);
              }
              break;
            }
            loadedBytes[i] += value.length;
            if (hasAllLengths) {
              const currentTotal = loadedBytes.reduce((a, b) => a + b, 0);
              stateRef.current.loaded = Math.max(stateRef.current.loaded, currentTotal / totalBytes);
            }
            controller.enqueue(value);
          }
          controller.close();
        }
      });
      new Response(stream).blob().then(blob => {
        blobs[i] = blob;
        resolvers[i]();
      });
    });

    // Wait for night (0) and hand (1)
    await Promise.all([promises[0], promises[1]]);
    
    const objectUrls = blobs.map(b => b ? URL.createObjectURL(b) : '');
    const nightBitmap = await createImageBitmap(blobs[0]);
    onNightAndHandIn(objectUrls[0], objectUrls[1], nightBitmap);

    // Wait for day (2)
    await promises[2];
    objectUrls[2] = URL.createObjectURL(blobs[2]);
    
    const dayImg = new Image();
    dayImg.src = objectUrls[2];
    await dayImg.decode();

    await Promise.all([
      document.fonts.load('400 1em "Geist"'),
      document.fonts.load('500 1em "Geist"'),
      document.fonts.load('italic 400 1em "Instrument Serif"')
    ]);

    stateRef.current.ready = true;
    onAllReady(objectUrls);
    
  } catch (err) {
    console.error(err);
    onError();
  }
}

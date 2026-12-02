/* Manual DevTools probe; never loaded by production pages.
 * Paste into console, then await umdsPerformanceProbe(10000).
 * Perform the chosen scenario during the measurement.
 */
globalThis.umdsPerformanceProbe = async function(duration = 10000) {
  if (!Number.isFinite(duration) || duration < 1000 || duration > 60000) throw new RangeError("duration: 1000–60000 ms");
  if (document.visibilityState !== "visible") throw new Error("Keep the measured tab visible");
  const frames = [], tasks = [];
  let hidden = false, previous = null, raf, timer, observer;
  const supported = typeof PerformanceObserver !== "undefined" && PerformanceObserver.supportedEntryTypes?.includes("longtask");
  const visibility = () => { if (document.visibilityState !== "visible") hidden = true; };
  const start = performance.now();
  function frame(now) {
    if (previous !== null) frames.push(now - previous);
    previous = now;
    raf = requestAnimationFrame(frame);
  }
  document.addEventListener("visibilitychange", visibility);
  try {
    if (supported) {
      observer = new PerformanceObserver(list => tasks.push(...list.getEntries().map(e => ({start:e.startTime,duration:e.duration}))));
      observer.observe({entryTypes:["longtask"]});
    }
    raf = requestAnimationFrame(frame);
    await new Promise(resolve => { timer = setTimeout(resolve, duration); });
    const end = performance.now();
    if (observer) tasks.push(...observer.takeRecords().map(e => ({start:e.startTime,duration:e.duration})));
    const sorted = frames.slice().sort((a,b)=>a-b);
    const percentile = p => sorted.length ? sorted[Math.max(0,Math.ceil(sorted.length*p)-1)] : null;
    const relevant = tasks.filter(t => t.start >= start && t.start+t.duration <= end);
    return {
      valid: !hidden && document.visibilityState === "visible" && frames.length > 0,
      url: location.href, userAgent: navigator.userAgent,
      viewport: {width:innerWidth,height:innerHeight,dpr:devicePixelRatio},
      elapsedMs:end-start, frameCount:frames.length,
      observedFps:frames.length ? 1000*frames.length/frames.reduce((a,b)=>a+b,0) : null,
      frameMs:{median:percentile(.5),p95:percentile(.95),p99:percentile(.99)},
      longTasks:supported ? {count:relevant.length,totalMs:relevant.reduce((a,b)=>a+b.duration,0),entries:relevant} : null,
      frameIntervalsMs:frames
    };
  } finally {
    cancelAnimationFrame(raf); clearTimeout(timer); observer?.disconnect();
    document.removeEventListener("visibilitychange", visibility);
  }
};

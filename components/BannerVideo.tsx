'use client';
import { useEffect } from 'react';
// iPhones can block autoplay (Low Power Mode, in-app browsers). Force muted and try to play.
// If that is blocked, keep trying on every tap, scroll or key press until the video runs
// (iOS only lets a real tap start it, and a scroll alone does not count), try again whenever
// a video scrolls into view, and let a tap on the video itself start it.
const SEL = '.video-banner video, .hero-video video, .k-abate-video video';

export default function BannerVideo() {
  useEffect(() => {
    const all = Array.from(document.querySelectorAll<HTMLVideoElement>(SEL));
    if (!all.length) return;
    // Phones and Save-Data: banner videos show their poster and play only when tapped (the phone files are 3+ MB).
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true;
    // Visitors who ask for reduced motion get the poster and a play button, never autoplay (Assignment 002-H).
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const tapOnly = (v: HTMLVideoElement) => reduceMotion || (v.closest('.video-banner') !== null && (saveData || (v.classList.contains('vb-m') && window.matchMedia('(max-width: 900px)').matches)));
    all.filter(tapOnly).forEach((v) => { v.controls = true; if (reduceMotion) { v.autoplay = false; v.pause(); } });
    const vids = all.filter((v) => !tapOnly(v));
    if (!vids.length) return;
    const play = (v: HTMLVideoElement) => {
      if (v.offsetParent === null || !v.paused) return;
      v.muted = true; v.defaultMuted = true; v.setAttribute('muted', ''); v.setAttribute('playsinline', '');
      const p = v.play(); if (p) p.catch(() => {});
    };
    const start = () => vids.forEach(play);
    const evs = ['touchend', 'pointerup', 'click', 'scroll', 'keydown'];
    const onGesture = () => {
      start();
      if (vids.every((v) => v.offsetParent === null || !v.paused)) evs.forEach((e) => window.removeEventListener(e, onGesture));
    };
    const onTap = (e: Event) => play(e.currentTarget as HTMLVideoElement);
    vids.forEach((v) => v.addEventListener('click', onTap));
    const io = 'IntersectionObserver' in window
      ? new IntersectionObserver((es) => es.forEach((x) => { if (x.isIntersecting) play(x.target as HTMLVideoElement); }), { threshold: 0.25 })
      : null;
    const onVis = () => { if (!document.hidden) start(); };
    // Assignment 002-H: banner videos are several MB. Start them only after the page itself has loaded,
    // so the download never competes with the headline, images and Call buttons.
    let armed = false;
    const arm = () => {
      if (armed) return; armed = true;
      evs.forEach((e) => window.addEventListener(e, onGesture, { passive: true }));
      vids.forEach((v) => io?.observe(v));
      document.addEventListener('visibilitychange', onVis);
      start();
    };
    const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number };
    const later = () => (w.requestIdleCallback ? w.requestIdleCallback(arm, { timeout: 2000 }) : window.setTimeout(arm, 300));
    if (document.readyState === 'complete') later(); else window.addEventListener('load', later, { once: true });
    return () => {
      window.removeEventListener('load', later);
      evs.forEach((e) => window.removeEventListener(e, onGesture));
      vids.forEach((v) => v.removeEventListener('click', onTap));
      io?.disconnect();
      document.removeEventListener('visibilitychange', onVis);
    };
  }, []);
  return null;
}

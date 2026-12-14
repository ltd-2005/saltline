/*
 * Device and network flags, read once and used everywhere.
 *  slowNet  — Save-Data, 2G/3G, or a reported link under 3 Mbps (?slow forces it, for testing).
 *             Photos load at 1x first and sharpen once everything is in.
 *  saveData — Save-Data or 2G: only photos near the screen load at all.
 *  lowPower — phone, or a small CPU / little memory. Turns off blur filters in motion and lowers
 *             WebGL resolution. A guess, not a benchmark (deviceMemory is missing in Safari).
 */
const c = navigator.connection || {};
const qs = new URLSearchParams(location.search);
export const saveData = !!c.saveData || /(^|-)2g/.test(c.effectiveType || '') || qs.has('savedata');
export const slowNet = saveData || /3g/.test(c.effectiveType || '') || (c.downlink > 0 && c.downlink < 3) || qs.has('slow');
export const mobile = matchMedia('(max-width: 760px), (hover: none) and (pointer: coarse)').matches;
export const lowPower = mobile || (navigator.hardwareConcurrency || 8) <= 4 || (navigator.deviceMemory || 8) <= 4 || saveData;
if (lowPower) document.documentElement.classList.add('low-power');

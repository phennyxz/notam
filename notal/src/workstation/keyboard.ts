export const keyCodes=['KeyZ','KeyS','KeyX','KeyD','KeyC','KeyV','KeyG','KeyB','KeyH','KeyN','KeyJ','KeyM','KeyQ','Digit2','KeyW','Digit3','KeyE','KeyR','Digit5','KeyT','Digit6','KeyY','Digit7','KeyU','KeyI','Digit9','KeyO','Digit0','KeyP'] as const;
export const keyLabels=['Z','S','X','D','C','V','G','B','H','N','J','M','Q','2','W','3','E','R','5','T','6','Y','7','U','I','9','O','0','P'];
export const noteNames=['Dó','Dó#','Ré','Ré#','Mi','Fá','Fá#','Sol','Sol#','Lá','Lá#','Si'];
const aliases:Record<string,number>={Comma:12,KeyL:13,Period:14,Semicolon:15,Slash:16};
export function keyboardPitch(code:string,octave:number):number|undefined{const i=keyCodes.findIndex(k=>k===code),offset=i<0?aliases[code]:i;return offset===undefined?undefined:Math.min(127,(Math.max(1,Math.min(6,Math.trunc(octave)))+1)*12+offset)}

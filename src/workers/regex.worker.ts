import { testRegex } from '../lib/devtools';
self.onmessage=(event:MessageEvent<{pattern:string;flags:string;text:string}>)=>{const {pattern,flags,text}=event.data;self.postMessage(testRegex(pattern,flags,text));};

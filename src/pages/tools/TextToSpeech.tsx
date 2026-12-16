import { useEffect,useRef,useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Select,Textarea } from '@/components/ui/FormControls';
import { ToolNotice } from '@/components/ui/ToolOutput';

export function TextToSpeech(){
 const [text,setText]=useState('Welcome to Habari. Use this tool to hear how your script sounds.'),[voices,setVoices]=useState<SpeechSynthesisVoice[]>([]),[voice,setVoice]=useState(''),[rate,setRate]=useState(1),[pitch,setPitch]=useState(1),[supported,setSupported]=useState<boolean|null>(null),[status,setStatus]=useState(''),[speaking,setSpeaking]=useState(false);
 const active=useRef<SpeechSynthesisUtterance|null>(null);
 useEffect(()=>{
   if(!('speechSynthesis' in window)||!('SpeechSynthesisUtterance' in window)){setSupported(false);return;}
   setSupported(true);
   const engine=window.speechSynthesis;
   function refresh(){const local=engine.getVoices().filter(v=>v.localService);setVoices(local);setVoice(old=>local.some(v=>v.voiceURI===old)?old:local.find(v=>v.default)?.voiceURI||local[0]?.voiceURI||'')}
   refresh();engine.addEventListener('voiceschanged',refresh);
   return()=>{engine.removeEventListener('voiceschanged',refresh);if(active.current){active.current=null;engine.cancel()}}
 },[]);
 function stop(){active.current=null;window.speechSynthesis.cancel();setSpeaking(false);setStatus('Stopped.')}
 function speak(){
   if(!supported||!text.trim())return;
   const selected=voices.find(v=>v.voiceURI===voice&&v.localService);
   if(!selected){setStatus('No local voice is available. Choose an installed voice in your device settings.');return}
   active.current=null;window.speechSynthesis.cancel();
   const utterance=new SpeechSynthesisUtterance(text.trim());utterance.voice=selected;utterance.lang=selected.lang;utterance.rate=rate;utterance.pitch=pitch;
   active.current=utterance;setSpeaking(true);setStatus('Starting speech…');
   utterance.onstart=()=>{if(active.current===utterance)setStatus('Reading text aloud.')};
   utterance.onend=()=>{if(active.current===utterance){active.current=null;setSpeaking(false);setStatus('Finished.')}};
   utterance.onerror=()=>{if(active.current===utterance){active.current=null;setSpeaking(false);setStatus('Speech could not be played. Check your device voice and accessibility settings.')}};
   try{window.speechSynthesis.speak(utterance)}catch{active.current=null;setSpeaking(false);setStatus('Speech playback is unavailable.')}
 }
 return <div className="space-y-5"><Textarea id="speech-text" label="Text to read aloud" rows={7} value={text} maxLength={3000} disabled={speaking} onChange={e=>setText(e.target.value)}/><p className="text-sm text-slate-600">{text.length} / 3,000 characters</p><Select id="speech-voice" label="Installed local voice" value={voice} disabled={!voices.length||speaking} onChange={e=>setVoice(e.target.value)}>{!voices.length?<option value="">No local voice detected</option>:voices.map(v=><option key={v.voiceURI} value={v.voiceURI}>{v.name} ({v.lang})</option>)}</Select><div className="grid gap-4 sm:grid-cols-2"><label className="block text-sm font-semibold">Speaking speed: {rate.toFixed(1)}×<input aria-label="Speaking speed" className="mt-2 block w-full accent-primary-600" type="range" min="0.5" max="2" step="0.1" value={rate} disabled={speaking} onChange={e=>setRate(Number(e.target.value))}/></label><label className="block text-sm font-semibold">Pitch: {pitch.toFixed(1)}<input aria-label="Voice pitch" className="mt-2 block w-full accent-primary-600" type="range" min="0.5" max="1.5" step="0.1" value={pitch} disabled={speaking} onChange={e=>setPitch(Number(e.target.value))}/></label></div><div className="flex flex-wrap gap-2"><Button disabled={supported!==true||!text.trim()||!voices.length||speaking} onClick={speak}>Read aloud</Button><Button variant="secondary" disabled={!speaking} onClick={stop}>Stop</Button></div>{status&&<p role="status" className="text-sm font-semibold">{status}</p>}{supported===false?<ToolNotice error>This browser does not provide speech synthesis.</ToolNotice>:supported===true&&!voices.length?<ToolNotice>No on-device voice is currently exposed by your browser. Install or enable a device voice, then reopen the page. Some browsers expose only remote voices, which this tool deliberately does not use.</ToolNotice>:null}<ToolNotice>Playback uses voices marked local by your browser. Voice quality, languages and support depend on the device. This reads text aloud; it does not generate or download an audio file and is not an AI voice-cloning tool.</ToolNotice></div>;
}

export const GPA_POINTS:Record<string,number>={'A+':4,'A':4,'A-':3.7,'B+':3.3,'B':3,'B-':2.7,'C+':2.3,'C':2,'C-':1.7,'D+':1.3,'D':1,'D-':0.7,'F':0};
export function calculateGpa(courses:{grade:string;credits:number}[]){
  if(!courses.length||courses.length>30||!courses.every(c=>Object.prototype.hasOwnProperty.call(GPA_POINTS,c.grade)&&Number.isFinite(c.credits)&&c.credits>0&&c.credits<=100))return null;
  const credits=courses.reduce((n,c)=>n+c.credits,0);
  const points=courses.reduce((n,c)=>n+c.credits*GPA_POINTS[c.grade],0);
  return {credits,points,gpa:points/credits};
}
export function shuffle<T>(items:readonly T[],random:()=>number=Math.random):T[]{
  const result=[...items];for(let i=result.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[result[i],result[j]]=[result[j],result[i]];}return result;
}
export function calendarDays(year:number,month:number,monday:boolean):(number|null)[] {
  if(!Number.isInteger(year)||year<1900||year>2100||!Number.isInteger(month)||month<0||month>11)return [];
  const first=new Date(Date.UTC(year,month,1)).getUTCDay();
  const length=new Date(Date.UTC(year,month+1,0)).getUTCDate();
  const offset=(first+(monday?6:0))%7;
  const cells:(number|null)[]=[...Array<null>(offset).fill(null),...Array.from({length},(_,i)=>i+1)];
  while(cells.length%7)cells.push(null);return cells;
}
// A completed Sudoku is created by permuting valid bands, stacks and digits.
function sudokuSolutions(board:number[],limit:number):number{
  let selected=-1,options:number[]=[];
  for(let i=0;i<81;i++)if(board[i]===0){
    const row=Math.floor(i/9),col=i%9,used=new Set<number>();
    for(let j=0;j<9;j++){used.add(board[row*9+j]);used.add(board[j*9+col]);used.add(board[(Math.floor(row/3)*3+Math.floor(j/3))*9+Math.floor(col/3)*3+j%3]);}
    const choices=[1,2,3,4,5,6,7,8,9].filter(n=>!used.has(n));
    if(choices.length===0)return 0;
    if(selected<0||choices.length<options.length){selected=i;options=choices;if(choices.length===1)break;}
  }
  if(selected<0)return 1;
  let count=0;for(const choice of options){board[selected]=choice;count+=sudokuSolutions(board,limit-count);board[selected]=0;if(count>=limit)return count;}
  return count;
}
export function createSudoku(challenge:boolean,random:()=>number=Math.random):{puzzle:number[];solution:number[]}{
  const groups=()=>shuffle([0,1,2],random).flatMap(group=>shuffle([0,1,2],random).map(i=>3*group+i));
  const rows=groups(),cols=groups(),digits=shuffle([1,2,3,4,5,6,7,8,9],random);
  const solution=rows.flatMap(row=>cols.map(col=>digits[(row*3+Math.floor(row/3)+col)%9]));
  const puzzle=[...solution];let removed=0;
  for(const index of shuffle(Array.from({length:81},(_,i)=>i),random)){
    const old=puzzle[index];puzzle[index]=0;
    if(sudokuSolutions([...puzzle],2)===1){removed++;if(removed>=(challenge?48:38))break;}
    else puzzle[index]=old;
  }
  return {puzzle,solution};
}
export function validSudokuSolution(board:number[]):boolean{
  if(board.length!==81||!board.every(n=>Number.isInteger(n)&&n>=1&&n<=9))return false;
  for(let i=0;i<9;i++){
    if(new Set(board.slice(i*9,i*9+9)).size!==9||new Set(Array.from({length:9},(_,r)=>board[r*9+i])).size!==9||new Set(Array.from({length:9},(_,j)=>board[(Math.floor(i/3)*3+Math.floor(j/3))*9+(i%3)*3+j%3])).size!==9)return false;
  }
  return true;
}
export function countSudokuSolutions(board:number[]){return sudokuSolutions([...board],2);}
export const MEMORY_SYMBOLS=['🌙','🍋','🐢','🎈','🌻','🚲','🦋','⭐'];
export function memoryDeck(pairs:number,random:()=>number=Math.random){const values=MEMORY_SYMBOLS.slice(0,pairs);return shuffle([...values,...values],random);}
const EVERYDAY_VOCABULARY=[
  {prompt:'The train will ___ at noon.',options:['depart','collect','repair','borrow'],answer:'depart',explanation:'Depart means to leave a place.'},
  {prompt:'Which word means very small?',options:['tiny','wide','heavy','rapid'],answer:'tiny',explanation:'Tiny describes something very small.'},
  {prompt:'Please ___ your notes before the exam.',options:['review','travel','deliver','unfold'],answer:'review',explanation:'Review means to examine or study again.'},
  {prompt:'A person you can trust is ___.',options:['reliable','distant','fragile','frequent'],answer:'reliable',explanation:'Reliable means dependable; you can count on that person.'},
  {prompt:'Which word means the opposite of scarce?',options:['plentiful','empty','rare','brief'],answer:'plentiful',explanation:'Plentiful means available in large amounts.'},
  {prompt:'She gave a ___ description with only the key points.',options:['concise','noisy','steep','shallow'],answer:'concise',explanation:'Concise means short but clear and informative.'},
  {prompt:'To postpone a meeting means to ___.',options:['delay it','cancel it forever','start it early','record it'],answer:'delay it',explanation:'Postpone means move something to a later time.'},
  {prompt:'His idea was ___, or possible to carry out.',options:['feasible','rigid','urgent','external'],answer:'feasible',explanation:'Feasible means practical or possible.'},
  {prompt:'Choose a synonym for cautious.',options:['careful','careless','sleepy','generous'],answer:'careful',explanation:'Cautious describes someone who acts with care.'},
  {prompt:'The directions were ___, so we knew exactly where to go.',options:['clear','uneven','dull','silent'],answer:'clear',explanation:'Clear directions are easy to understand.'},
  {prompt:'To estimate means to ___.',options:['make an approximate calculation','hide a mistake','add a signature','reject a request'],answer:'make an approximate calculation',explanation:'An estimate is an approximate amount or judgment.'},
  {prompt:'The team will ___ a new schedule next week.',options:['implement','evaporate','imitate','disagree'],answer:'implement',explanation:'Implement means to put a plan into effect.'},
  {prompt:'Which word means able to change when needed?',options:['flexible','fixed','limited','brittle'],answer:'flexible',explanation:'Flexible means adaptable or able to bend.'},
  {prompt:'The library is ___ to all students.',options:['accessible','invisible','uncertain','temporary'],answer:'accessible',explanation:'Accessible means possible to reach or use.'},
  {prompt:'To verify a detail means to ___.',options:['check that it is true','make it larger','write it twice','guess its meaning'],answer:'check that it is true',explanation:'Verify means confirm accuracy or truth.'},
  {prompt:'The evidence was ___, so we needed more information.',options:['insufficient','complete','precise','obvious'],answer:'insufficient',explanation:'Insufficient means not enough.'},
  {prompt:'A solution that saves time and effort is ___.',options:['efficient','confusing','delicate','unlikely'],answer:'efficient',explanation:'Efficient means achieving results without unnecessary waste.'},
  {prompt:'Which word means to make something better?',options:['improve','reduce','prevent','remove'],answer:'improve',explanation:'Improve means to enhance or become better.'},
  {prompt:'The two offers are ___; their costs are almost the same.',options:['comparable','invisible','separate','impossible'],answer:'comparable',explanation:'Comparable means similar enough to compare.'},
  {prompt:'To prioritize tasks means to ___.',options:['decide which are most important','remove all tasks','complete every task at once','ignore deadlines'],answer:'decide which are most important',explanation:'Prioritize means rank by importance.'},
] as const;
export type VocabularyLevel = 'everyday' | 'advanced' | 'expert';
export type VocabularyQuestion = {prompt:string;options:readonly string[];answer:string;explanation:string};
type VocabularyEntry = [prompt:string,answer:string,a:string,b:string,c:string,explanation:string];
function expandVocabulary(entries:VocabularyEntry[]):VocabularyQuestion[]{
  return entries.map(([prompt,answer,a,b,c,explanation])=>({prompt,answer,options:[answer,a,b,c],explanation}));
}
const ADVANCED_VOCABULARY=expandVocabulary([
  ["The committee’s decision was ___; everyone voted in favor.","unanimous","tentative","conditional","arbitrary","Unanimous means everyone agrees; a conditional decision depends on something else."],
  ["What does “ambiguous” mean in a contract?","open to more than one interpretation","deliberately false","legally binding","too costly to enforce","Ambiguous wording has more than one plausible meaning."],
  ["The revised plan is feasible, but not necessarily ___.","desirable","possible","practicable","achievable","Feasible means possible to carry out, not necessarily worth doing."],
  ["Her evidence was compelling enough to ___ the earlier claim.","substantiate","speculate","suppress","substitute","Substantiate means support a claim with evidence."],
  ["The opposite of “meticulous” is ___.","careless","methodical","precise","thorough","Meticulous attention to detail is the opposite of careless work."],
  ["The new policy is intended to ___ the burden on small businesses by reducing paperwork.","alleviate","aggravate","allocate","anticipate","Alleviate means make a difficulty or burden less severe."],
  ["What does it mean to “infer” a conclusion?","draw it from evidence","state it explicitly","prove it without question","repeat it verbatim","To infer is to reason from clues or evidence rather than receive the conclusion directly."],
  ["The speaker was ___, offering a balanced account of both sides.","impartial","insistent","impatient","imperative","Impartial means fair and not favoring one side."],
  ["Which word best describes an event that happens only occasionally?","sporadic","continuous","inevitable","concurrent","Sporadic describes irregular or infrequent occurrences."],
  ["The writer’s argument was coherent because its ideas were ___.","logically connected","deliberately concealed","highly controversial","emotionally intense","Coherent reasoning forms a consistent and understandable whole."],
  ["We should ___ the risk before deciding whether to proceed.","assess","assume","dismiss","assert","Assess means evaluate the nature or seriousness of something."],
  ["The engineer proposed an ___ solution that used existing materials creatively.","ingenious","ingenuous","indigenous","indifferent","Ingenious means cleverly inventive; ingenuous means innocent or frank."],
  ["Which is closest to “resilient” in describing a community?","able to recover after adversity","unwilling to change","unlikely to encounter difficulty","dependent on outside support","Resilience is the ability to withstand or recover from difficulty."],
  ["The results were ___ with the original hypothesis, not contrary to it.","consistent","consecutive","conspicuous","conservative","Consistent results agree with the stated hypothesis."],
  ["A credible witness is someone whose account is ___.","believable","confidential","comprehensive","conclusive","Credible means worthy of belief, not necessarily conclusive."],
  ["The two reports ___ because their totals differ by 20 percent.","diverge","converge","reconcile","replicate","Diverge means move apart or differ."],
  ["An “implicit” instruction is ___.","understood without being directly stated","written in precise detail","impossible to obey","unrelated to the task","Implicit means implied rather than explicitly expressed."],
  ["She handled the difficult negotiation with ___.","discretion","distortion","disruption","disparity","Discretion means careful judgment, especially about what to say or reveal."],
  ["A concise summary should avoid ___.","redundancy","clarity","relevance","precision","Redundancy is unnecessary repetition."],
  ["The policy was intended as a deterrent. Its purpose was to ___.","discourage an action","reward compliance","record every action","remove all restrictions","A deterrent discourages an action by making it less attractive."],
  ["His prediction was ___, based on a pattern rather than certainty.","tentative","definitive","irrefutable","unqualified","Tentative means provisional or not settled."],
  ["Rather than merely describe the symptoms, the report sought to ___ their previously unknown cause.","ascertain","articulate","accelerate","accumulate","Ascertain means find out or establish with confidence."],
  ["An “inadvertent” disclosure is one made ___.","unintentionally","with explicit consent","for personal gain","in a public ceremony","Inadvertent means accidental or unintentional."],
  ["The apology sounded sincere, but the action could not reasonably be justified; it was ___.","inexcusable","inexhaustible","inextricable","inexplicable","Inexcusable means it cannot reasonably be justified or excused."],
  ["The new evidence ___ our understanding of the event without completely changing it.","refined","refuted","relinquished","repudiated","Refine means make more precise or improve."],
  ["What is a “discrepancy”?","a difference between things expected to agree","an agreement reached by compromise","a statement that cannot be verified","a deliberate attempt to persuade","A discrepancy is a mismatch or inconsistency."],
  ["The witness gave a ___ account, avoiding unnecessary exaggeration.","restrained","retracted","repetitive","resolute","Restrained means controlled or moderate in expression."],
  ["The best synonym for “pragmatic” is ___.","practical","idealistic","dogmatic","speculative","Pragmatic people focus on workable approaches and actual consequences."],
  ["The shortage was so severe that managers had to ___ supplies carefully.","ration","ratify","reconcile","reimburse","Ration means restrict distribution to limited quantities."],
  ["If two explanations are mutually exclusive, ___.","both cannot be true at the same time","both must be true","one necessarily causes the other","they mean exactly the same thing","Mutually exclusive alternatives cannot coexist in the stated situation."],
  ["The proposal’s main weakness was its ___: no deadline or measurable goal was given.","vagueness","viability","validity","versatility","Vagueness is a lack of precision or specificity."],
  ["What does “corroborate” mean?","confirm with additional evidence","deny without explanation","change the subject","summarize briefly","To corroborate is to strengthen an account with independent support."],
  ["The team’s efforts were ___ by the sudden loss of funding.","hampered","harbored","hastened","harnessed","Hamper means obstruct or make progress more difficult."],
  ["A “disparate” set of examples contains items that are ___.","fundamentally different","almost identical","exactly proportional","logically impossible","Disparate means markedly different in kind or quality."],
  ["The researcher distinguished correlation from ___.","causation","verification","variation","classification","Causation concerns one factor producing an effect; correlation alone does not establish it."],
  ["Rather than assert certainty, she ___ that more testing was necessary.","acknowledged","alleged","advocated","abandoned","Acknowledge means recognize or admit something."],
  ["Before approving the proposal, the board asked a specialist to ___ it for hidden flaws.","scrutinize","sanction","summarize","simulate","Scrutinize means examine closely and critically."],
  ["The new procedure is mandatory, not ___.","discretionary","compulsory","prescriptive","binding","Discretionary means left to choice or judgment."],
  ["The supervisor’s criticism was constructive because it ___.","suggested specific improvements","focused on personal flaws","avoided mentioning problems","rejected every alternative","Constructive criticism helps improve work through useful feedback."],
  ["The organization chose to ___ responsibility to team leads.","delegate","deliberate","defer","denote","Delegate means entrust a task or responsibility to someone else."],
  ["A “plausible” explanation is ___.","seemingly reasonable or believable","necessarily proven true","intentionally absurd","universally accepted","Plausibility indicates apparent reasonableness, not proof."],
  ["The impact was negligible, meaning it was ___.","too small to matter much","quite difficult to predict","serious but temporary","large enough to require action","Negligible means insignificant in size or effect."],
  ["The court decided the two cases were analogous because they ___.","shared relevant similarities","had identical outcomes","involved opposing laws","occurred at the same time","Analogous situations share meaningful similarities without being identical."],
  ["The company’s explanation remained ___: it changed whenever challenged.","inconsistent","indispensable","indisputable","inconsequential","Inconsistent accounts do not agree with one another."],
  ["Her tone was ___ rather than hostile; she meant to encourage improvement.","encouraging","dismissive","accusatory","derisive","Encouraging language supports progress; derisive language mocks."],
  ["The revision was ___, changing the entire structure rather than a few words.","substantial","superficial","subordinate","subsequent","Substantial means considerable in size, importance or extent."],
  ["A transparent selection process is one that is ___.","open and easy to understand","confidential by default","immune from criticism","decided by one person","Transparency makes decisions and their reasons visible."],
  ["The word “provisional” most nearly means ___.","temporary pending confirmation","permanent and irreversible","deliberately misleading","unnecessary but useful","Provisional decisions are made for the time being."],
  ["The donor’s anonymity was preserved, meaning their identity was ___.","not revealed","publicly acknowledged","legally transferred","independently verified","Anonymity is the state of being unidentified."],
  ["The accountant reconciled the accounts by ___.","checking and resolving differences","discarding all old records","predicting future revenue","rounding every figure upward","Reconciliation compares records and resolves discrepancies."],
]);
const EXPERT_VOCABULARY=expandVocabulary([
  ["The witness’s equivocal response left the inquiry uncertain. “Equivocal” means ___.","ambiguous or not clearly committed","intentionally insulting","fully corroborated","unreasonably confident","An equivocal answer avoids a clear position or permits several interpretations."],
  ["A soporific lecture is most likely to ___.","induce drowsiness","provoke outrage","inspire creativity","resolve disagreement","Soporific describes something that tends to cause sleepiness."],
  ["The committee’s perfunctory review overlooked obvious flaws. What was lacking?","careful attention","formal authority","technical equipment","independent evidence","Perfunctory means done routinely with little care or interest."],
  ["The closest meaning of “inchoate” is ___.","not yet fully formed","carefully perfected","deliberately contradictory","no longer relevant","Inchoate describes an early, undeveloped state."],
  ["The new evidence obviated the need for another interview. It ___.","made the interview unnecessary","made the interview more urgent","invalidated the witness’s rights","postponed the interview indefinitely","Obviate means remove a need or prevent a difficulty."],
  ["Her trenchant criticism was both incisive and ___.","forcefully expressed","deliberately obscure","unrelated to the argument","excessively conciliatory","Trenchant remarks are sharply effective and penetrating."],
  ["The board’s ostensible reason was efficiency, but its real concern was cost. “Ostensible” means ___.","stated or apparent rather than necessarily real","impossible to discover","established beyond doubt","legally prohibited","Ostensible distinguishes an outwardly stated reason from an underlying one."],
  ["A tacit agreement is ___.","understood without being expressly stated","written into law","enforced by a court","withdrawn by both parties","Tacit means implied through conduct or shared understanding."],
  ["The author conflated two distinct ideas by ___.","treating them as if they were the same","separating them into categories","proving that neither was true","describing their differences precisely","Conflate means merge or confuse things that should be distinguished."],
  ["Which word means to weaken the intensity or force of something?","attenuate","accentuate","aggravate","instantiate","Attenuate means reduce strength or intensity; accentuate means emphasize."],
  ["The claim sounded persuasive but was specious because it was ___.","superficially plausible but misleading","carefully qualified","supported by independent data","technically precise","Specious arguments seem sound at first but are fallacious or deceptive."],
  ["His laconic reply consisted of three words. “Laconic” means ___.","using very few words","speaking in riddles","excessively apologetic","contradicting oneself","Laconic expression is notably brief."],
  ["A quixotic project is typically ___.","idealistic to an impractical degree","carefully risk-adjusted","designed for short-term profit","methodically executed","Quixotic describes noble or romantic ideals pursued unrealistically."],
  ["The diplomat was circumspect in responding. She was ___.","cautious and attentive to consequences","unwilling to listen","openly confrontational","indifferent to outcomes","Circumspect means prudent, considering circumstances before acting."],
  ["Which best describes an obdurate negotiator?","stubbornly resistant to persuasion","deliberately vague","unusually talkative","readily willing to compromise","Obdurate implies stubborn refusal to change one's position."],
  ["The text was recondite enough to challenge specialists. It was ___.","obscure and difficult to understand","written in an informal tone","based on common knowledge","immediately persuasive","Recondite knowledge or writing is abstruse, requiring specialized understanding."],
  ["An insouciant attitude suggests ___.","casual unconcern","excessive caution","deep remorse","intense concentration","Insouciance is a lighthearted or unconcerned manner."],
  ["The manager’s punctilious observance of procedure signaled ___.","close attention to formal details","creative improvisation","indifference to rules","willingness to accept ambiguity","Punctilious describes painstaking adherence to details or etiquette."],
  ["The report delineated the boundaries of responsibility. It ___.","described them precisely","removed them completely","made them legally binding","intentionally blurred them","Delineate means define or describe something clearly."],
  ["The policy is inimical to innovation if it is ___.","actively harmful or hostile to it","neutral toward it","indispensable to it","merely unfamiliar with it","Inimical means adverse or harmful."],
  ["A prescient forecast is one that ___.","accurately anticipates future events","uses outdated assumptions","offers no clear prediction","is correct only by definition","Prescient means having apparent foresight."],
  ["The reviewer found the prose prosaic. What did they mean?","ordinary and lacking imagination","richly metaphorical","exceptionally concise","deliberately archaic","Prosaic means commonplace or unimaginative."],
  ["An anodyne statement is unlikely to offend because it is ___.","inoffensive and bland","subtle but provocative","technically inaccurate","deliberately evasive","Anodyne can describe something soothing or unlikely to provoke a strong response."],
  ["She made an invidious comparison by ___.","drawing an unfair distinction likely to cause resentment","using a neutral benchmark","examining similar cases fairly","avoiding any judgment","Invidious comparisons unfairly invite resentment or discrimination."],
  ["His assiduous preparation involved ___.","persistent, careful effort","sporadic attempts","delegating every task","relying on intuition alone","Assiduous means diligent and persistent."],
  ["Which word describes someone who changes moods unpredictably?","mercurial","methodical","magnanimous","mendacious","Mercurial describes rapid and unpredictable changes in mood or behavior."],
  ["The defendant’s mendacious account was ___.","dishonest","evasive but truthful","unintelligible","overly detailed","Mendacious means untruthful or lying."],
  ["To prevaricate during questioning is to ___.","evade the truth through misleading speech","give a concise truthful answer","confess without hesitation","refuse formally to answer","Prevarication involves evasion or misleading statements rather than straightforward truth."],
  ["The committee decided to abrogate the agreement. It intended to ___.","formally repeal or revoke it","extend its duration","clarify its wording","enforce it more strictly","Abrogate means formally abolish or annul an agreement, law or right."],
  ["The new safeguard may preclude a particular failure. It may ___.","prevent it from occurring","make it easier to detect afterward","delay its consequences","document it more accurately","Preclude means make something impossible or prevent it."],
  ["The historian’s parsimonious explanation used few assumptions. In this context, parsimonious means ___.","economical in its use of assumptions","stingy with financial resources only","unwilling to consider evidence","dependent on complex speculation","Parsimony means economy; in reasoning it favors fewer unnecessary assumptions."],
  ["The analyst’s disingenuous response appeared frank, but was ___.","insincere or not fully honest","accurate but overly technical","brief but comprehensive","open to revision","Disingenuous conduct gives an impression of candor while lacking it."],
  ["In a scholarly discussion, reifying an abstraction means ___.","treating an abstract concept as a concrete thing","testing it experimentally","rejecting it as meaningless","explaining it using a metaphor only","Reification treats a concept or abstraction as a definite concrete entity."],
  ["The company’s profligate use of resources was ___.","recklessly wasteful","carefully budgeted","efficiently distributed","temporarily restricted","Profligate means extravagantly or recklessly wasteful."],
  ["The visitor found the explanation pellucid, meaning it was ___.","exceptionally clear","needlessly complicated","pleasantly vague","unconvincingly optimistic","Pellucid means transparently clear, including in language or reasoning."],
  ["The recalcitrant participant refused to cooperate. They were ___.","resistant to authority or control","unfamiliar with the instructions","eager to negotiate","confused about the outcome","Recalcitrant describes persistent resistance to direction or control."],
  ["The economist expatiated on the theory. They ___.","discussed it at considerable length","simplified it to one sentence","repudiated it entirely","quietly avoided the topic","Expatiate means speak or write at length on a subject."],
  ["The agreement ended an acrimonious dispute. The dispute had been ___.","bitter and hostile","technical but friendly","brief and unimportant","carefully mediated from the beginning","Acrimonious describes angry, bitter or sharply hostile exchanges."],
  ["Which word best describes a resourceful person who notices subtle implications?","perspicacious","perfunctory","profligate","pusillanimous","Perspicacious means showing keen mental perception or insight."],
  ["The ostensibly sanguine investor expected a recovery. “Sanguine” means ___.","optimistic in a difficult situation","unwilling to assess risk","blatantly deceptive","excessively cautious","Sanguine describes a confident or optimistic disposition."],
  ["The caveat qualified the recommendation. A caveat is ___.","a warning or condition limiting a claim","a proof of a general rule","an unconditional endorsement","a competing hypothesis","A caveat is a caution or qualification attached to a statement."],
  ["The team’s insular perspective prevented it from seeing outside alternatives. “Insular” means ___.","narrowly focused and isolated from other viewpoints","unusually receptive to criticism","highly interdisciplinary","centrally located","Insular thinking is inward-looking and limited by isolation."],
  ["Her magnanimous concession showed ___.","generosity toward an opponent","fear of losing","strict adherence to precedent","lack of interest in fairness","Magnanimity is generous or high-minded conduct, especially toward a rival."],
  ["The stipulation was germane to the dispute, meaning it was ___.","closely relevant","legally unenforceable","deliberately vague","historically unprecedented","Germane means directly relevant to the subject."],
  ["The argument was tautological because it ___.","restated its premise rather than establishing an independent conclusion","relied on a falsifiable prediction","contradicted its own premise","introduced irrelevant numerical evidence","A tautological argument can repeat what it assumes instead of supplying independent support."],
  ["The critic called the policy antithetical to its stated goal because it was ___.","directly opposed to that goal","an imperfect but supportive measure","unrelated to practical outcomes","inevitably temporary","Antithetical means directly opposed or contrasted."],
  ["A pernicious influence is especially concerning because it is ___.","harmful, often in a gradual or subtle way","beneficial but difficult to assess","temporary and harmless","unpopular but neutral","Pernicious describes seriously harmful effects, often developing unobtrusively."],
  ["The new finding was salient because it was the most ___.","noticeably important or relevant","recently discovered","difficult to explain","widely disputed","Salient refers to a prominent or especially relevant feature."],
  ["The investigator took an epistemic approach by asking ___.","how the claim could be known or justified","which agreement was most profitable","why the rules were morally acceptable","how quickly the event occurred","Epistemic concerns knowledge, evidence and justification."],
  ["The adjustment was palliative rather than curative: it ___.","relieved symptoms without resolving the underlying cause","removed the underlying cause completely","made the symptoms worse","prevented any future recurrence","Palliative relief reduces suffering or discomfort without necessarily curing its cause."],
]);
export const VOCABULARY_BANK:Record<VocabularyLevel,readonly VocabularyQuestion[]>={
  everyday:EVERYDAY_VOCABULARY,
  advanced:ADVANCED_VOCABULARY,
  expert:EXPERT_VOCABULARY,
};
export const VOCABULARY_LEVELS:readonly {id:VocabularyLevel;label:string;description:string}[]=[
  {id:'everyday',label:'Everyday',description:'Build a strong foundation'},
  {id:'advanced',label:'Advanced',description:'Context, synonyms and precision'},
  {id:'expert',label:'Expert',description:'Subtle meanings and academic language'},
];
export const VOCABULARY=Object.values(VOCABULARY_BANK).flat();
export function vocabularyRound(level:VocabularyLevel,count:10|20,random:()=>number=Math.random):VocabularyQuestion[]{
  return shuffle(VOCABULARY_BANK[level],random).slice(0,count).map(q=>({...q,options:shuffle(q.options,random)}));
}
export function textStats(value:string){return {words:value.trim()?value.trim().split(/\s+/).length:0,characters:value.length,lines:value?value.split(/\r?\n/).length:0};}
// Reject unsupported/spanned/encrypted ZIPs and oversized decompressed DOCX archives before extraction.
export function validateDocxArchive(buffer:ArrayBuffer):boolean{
  if(buffer.byteLength<22||buffer.byteLength>15*1024*1024)return false;
  const view=new DataView(buffer);let end=-1;
  for(let i=buffer.byteLength-22;i>=Math.max(0,buffer.byteLength-65557);i--)if(view.getUint32(i,true)===0x06054b50&&i+22+view.getUint16(i+20,true)===buffer.byteLength){end=i;break;}
  if(end<0||view.getUint16(end+4,true)!==0||view.getUint16(end+6,true)!==0)return false;
  const count=view.getUint16(end+10,true),size=view.getUint32(end+12,true),offset=view.getUint32(end+16,true);
  if(count===0||count>3000||offset+size>end)return false;
  let pos=offset,total=0,documentFound=false;
  for(let i=0;i<count;i++){
    if(pos+46>offset+size||view.getUint32(pos,true)!==0x02014b50||(view.getUint16(pos+8,true)&1))return false;
    total+=view.getUint32(pos+24,true);if(total>80*1024*1024)return false;
    const length=view.getUint16(pos+28,true),extra=view.getUint16(pos+30,true),comment=view.getUint16(pos+32,true);
    if(pos+46+length+extra+comment>offset+size)return false;
    const name=new TextDecoder().decode(new Uint8Array(buffer,pos+46,length));
    if(name==='word/document.xml')documentFound=true;
    pos+=46+length+extra+comment;
  }
  return documentFound;
}

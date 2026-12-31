// One card per line: word | definition
const WORDS = `
abundant | (adj.) existing in large amounts; plentiful. Syn: ample
accommodate | (v.) to make room for; to adjust to fit someone's needs
acquire | (v.) to get or gain possession of. Syn: obtain
adamant | (adj.) refusing to change one's mind. Syn: unyielding
adept | (adj.) highly skilled. Syn: proficient
adhere | (v.) to stick to; to follow closely (a rule or plan)
adversary | (n.) an opponent or enemy. Syn: foe
advocate | (v.) to publicly support or recommend. Syn: champion
aloof | (adj.) distant and unfriendly. Syn: detached
altruistic | (adj.) unselfishly caring about others. Syn: selfless
ambiguous | (adj.) having more than one possible meaning; unclear
ambitious | (adj.) having a strong desire to succeed
amiable | (adj.) friendly and pleasant. Syn: genial
anecdote | (n.) a short, often personal, story
animosity | (n.) strong dislike or hostility. Syn: enmity
anonymous | (adj.) of unknown name or identity
apathy | (n.) lack of interest or concern. Syn: indifference
appease | (v.) to calm someone by giving in to demands. Syn: pacify
arduous | (adj.) very difficult; requiring great effort. Syn: strenuous
arid | (adj.) extremely dry
articulate | (adj.) able to express ideas clearly
assert | (v.) to state confidently. Syn: declare
astute | (adj.) sharp and clever, especially in judging situations. Syn: shrewd
audible | (adj.) loud enough to be heard
austere | (adj.) plain and without decoration; strict or stern
authentic | (adj.) genuine; real. Syn: bona fide
benevolent | (adj.) kind and generous. Syn: charitable
berate | (v.) to scold harshly. Syn: reprimand
bewildered | (adj.) confused; puzzled. Syn: perplexed
bias | (n.) an unfair preference for one side. Syn: prejudice
blunder | (n.) a careless mistake
boisterous | (adj.) loud, noisy, and lively. Syn: rowdy
brevity | (n.) shortness; using few words
brittle | (adj.) hard but easily broken. Syn: fragile
cajole | (v.) to persuade by flattery or gentle urging. Syn: coax
candid | (adj.) honest and direct. Syn: frank
capricious | (adj.) changing suddenly and unpredictably. Syn: whimsical
cautious | (adj.) careful to avoid danger or mistakes
censure | (n.) strong official disapproval. Syn: condemnation
chronological | (adj.) arranged in the order in which events happened
circumspect | (adj.) careful to consider all consequences. Syn: wary
coerce | (v.) to force someone to act through pressure or threats
cognizant | (adj.) aware; having knowledge of. Syn: conscious
coherent | (adj.) logical and clearly organized
collaborate | (v.) to work together with others
commence | (v.) to begin. Syn: initiate
compassion | (n.) sympathy and concern for others' suffering
compel | (v.) to force or require someone to do something
competent | (adj.) having enough skill to do something well. Syn: capable
complacent | (adj.) self-satisfied and unaware of possible danger
comply | (v.) to obey a rule or request
concise | (adj.) brief but complete. Syn: succinct
concur | (v.) to agree
condone | (v.) to accept or overlook wrongdoing
conform | (v.) to follow accepted rules or customs
consensus | (n.) general agreement among a group
conspicuous | (adj.) easy to notice; standing out. Syn: obvious
contemplate | (v.) to think deeply about. Syn: ponder
contempt | (n.) the feeling that someone is worthless; scorn
contradict | (v.) to state the opposite of
conventional | (adj.) usual; following tradition
copious | (adj.) large in amount. Syn: plentiful
corroborate | (v.) to confirm with evidence
credible | (adj.) believable; trustworthy
cryptic | (adj.) mysterious and hard to understand
curtail | (v.) to cut short or reduce
daunting | (adj.) intimidating; seeming hard to do
dearth | (n.) a shortage or lack. Syn: scarcity
debris | (n.) scattered broken pieces or waste
deceive | (v.) to trick or mislead
decipher | (v.) to figure out the meaning of; to decode
deficient | (adj.) lacking something needed. Syn: inadequate
defiant | (adj.) boldly refusing to obey
deliberate | (adj.) done on purpose; careful and unhurried
delinquent | (adj.) failing to do a duty; overdue
denounce | (v.) to publicly condemn
deplete | (v.) to use up. Syn: exhaust
deride | (v.) to mock or ridicule
desolate | (adj.) empty, bleak, and lonely
deter | (v.) to discourage from acting
devious | (adj.) sneaky; dishonest. Syn: cunning
diligent | (adj.) hardworking and careful. Syn: industrious
diminish | (v.) to make or become smaller. Syn: lessen
discern | (v.) to notice or tell apart. Syn: perceive
disdain | (n.) a feeling of superiority and dislike. Syn: scorn
dismal | (adj.) gloomy; depressing
dispel | (v.) to drive away (a fear, doubt, or rumor)
diverse | (adj.) showing variety. Syn: varied
docile | (adj.) easy to manage or control. Syn: obedient
dormant | (adj.) inactive, as if asleep
dubious | (adj.) doubtful; questionable
durable | (adj.) able to last a long time. Syn: sturdy
eccentric | (adj.) odd or unusual in behavior. Syn: quirky
elated | (adj.) extremely happy. Syn: overjoyed
eloquent | (adj.) fluent and persuasive in speaking or writing
elusive | (adj.) hard to find, catch, or understand
embellish | (v.) to decorate; to add made-up details to a story
eminent | (adj.) famous and respected. Syn: distinguished
empathy | (n.) the ability to understand and share another's feelings
emulate | (v.) to imitate in order to match or surpass
endeavor | (n.) a serious attempt or effort
enhance | (v.) to improve or increase in quality
enigma | (n.) a mystery; a puzzle
ephemeral | (adj.) lasting a very short time. Syn: fleeting
equitable | (adj.) fair and just
erratic | (adj.) irregular; unpredictable
evade | (v.) to avoid or escape. Syn: elude
exasperate | (v.) to annoy greatly. Syn: infuriate
exemplary | (adj.) serving as an excellent example. Syn: model
exhilarating | (adj.) very exciting and thrilling
expedite | (v.) to speed up a process. Syn: hasten
explicit | (adj.) stated clearly and directly
exuberant | (adj.) full of energy and enthusiasm
fabricate | (v.) to make up (a story or lie); to construct
facilitate | (v.) to make easier
feasible | (adj.) possible to do. Syn: viable
feeble | (adj.) weak. Syn: frail
fervent | (adj.) showing strong, passionate feeling. Syn: ardent
fickle | (adj.) often changing one's mind or loyalties
flourish | (v.) to grow well; to thrive
fluctuate | (v.) to rise and fall irregularly. Syn: vary
formidable | (adj.) causing fear or respect because of size or strength
fortitude | (n.) courage in facing pain or hardship
frail | (adj.) physically weak; easily damaged
frivolous | (adj.) silly; not serious
frugal | (adj.) careful with money. Syn: thrifty
futile | (adj.) useless; having no chance of success
garrulous | (adj.) very talkative. Syn: chatty
genial | (adj.) friendly and cheerful
gregarious | (adj.) enjoying the company of others. Syn: sociable
grueling | (adj.) extremely tiring and demanding
gullible | (adj.) easily fooled. Syn: naive
haughty | (adj.) arrogantly superior. Syn: conceited
hinder | (v.) to get in the way of. Syn: obstruct
hostile | (adj.) unfriendly; aggressive
humble | (adj.) modest; not proud
hypothesis | (n.) a proposed explanation that can be tested
illuminate | (v.) to light up; to make clear
immense | (adj.) extremely large. Syn: enormous
impartial | (adj.) not favoring one side. Syn: unbiased
impede | (v.) to slow down or block
impetuous | (adj.) acting quickly without thinking. Syn: rash
implausible | (adj.) not believable; unlikely
imply | (v.) to suggest without saying directly
indifferent | (adj.) not caring; uninterested
indignant | (adj.) angry about something unfair
inept | (adj.) lacking skill; clumsy
inevitable | (adj.) certain to happen. Syn: unavoidable
infer | (v.) to conclude from evidence or clues
ingenious | (adj.) clever and inventive
inhabit | (v.) to live in
innate | (adj.) existing from birth; natural. Syn: inborn
innovative | (adj.) new and original
insipid | (adj.) dull; lacking flavor or interest. Syn: bland
integrity | (n.) honesty and strong moral principles
intrepid | (adj.) fearless; adventurous. Syn: bold
intricate | (adj.) very detailed and complicated
irate | (adj.) very angry. Syn: furious
jovial | (adj.) cheerful and friendly. Syn: jolly
judicious | (adj.) showing good judgment. Syn: wise
keen | (adj.) eager; sharp or quick
lament | (v.) to express sorrow or regret. Syn: mourn
lavish | (adj.) rich and extravagant. Syn: luxurious
lethargic | (adj.) sluggish and lacking energy
lucid | (adj.) clear and easy to understand
lucrative | (adj.) producing a lot of money. Syn: profitable
luminous | (adj.) giving off light; glowing
malevolent | (adj.) wishing harm to others. Syn: malicious
meager | (adj.) small in amount; barely enough. Syn: scant
meticulous | (adj.) extremely careful about details. Syn: thorough
mitigate | (v.) to make less severe. Syn: alleviate
mundane | (adj.) ordinary; dull. Syn: commonplace
naive | (adj.) lacking experience; too trusting
negligent | (adj.) failing to take proper care. Syn: careless
nonchalant | (adj.) calm and unconcerned. Syn: casual
notorious | (adj.) famous for something bad. Syn: infamous
novice | (n.) a beginner. Syn: newcomer
nurture | (v.) to care for and help grow
oblivious | (adj.) unaware of what is happening
obscure | (adj.) not well known; hard to understand
obsolete | (adj.) no longer used; outdated
obstinate | (adj.) stubborn. Syn: headstrong
ominous | (adj.) suggesting something bad will happen. Syn: threatening
opulent | (adj.) showing great wealth. Syn: luxurious
optimistic | (adj.) hopeful about the future
ornate | (adj.) elaborately decorated
paramount | (adj.) most important. Syn: supreme
passive | (adj.) accepting without resisting; not active
perplexed | (adj.) confused. Syn: baffled
persevere | (v.) to keep going despite difficulty. Syn: persist
pessimistic | (adj.) expecting the worst
placid | (adj.) calm and peaceful
plausible | (adj.) seeming reasonable or likely
plummet | (v.) to fall suddenly and steeply. Syn: plunge
pragmatic | (adj.) practical and realistic
precarious | (adj.) unstable; likely to fall or fail
precise | (adj.) exact and accurate
prevalent | (adj.) widespread; common
procrastinate | (v.) to delay or put off doing something
prodigy | (n.) a young person with exceptional talent
profound | (adj.) very deep or intense; insightful
prohibit | (v.) to forbid. Syn: ban
prolific | (adj.) producing a lot. Syn: productive
prominent | (adj.) important or well known; easy to see
prudent | (adj.) wise and careful about the future. Syn: sensible
rational | (adj.) based on reason; logical
rebuke | (v.) to criticize sharply. Syn: reprimand
reconcile | (v.) to restore friendly relations; to make consistent
redundant | (adj.) unnecessary because repeated
refute | (v.) to prove wrong. Syn: disprove
reluctant | (adj.) unwilling; hesitant
remorse | (n.) deep regret for doing wrong
renowned | (adj.) famous and admired. Syn: celebrated
replenish | (v.) to fill up again. Syn: restock
resilient | (adj.) able to recover quickly from difficulty
reticent | (adj.) not revealing one's thoughts; reserved
revere | (v.) to respect deeply. Syn: venerate
robust | (adj.) strong and healthy. Syn: sturdy
scarce | (adj.) in short supply; rare
scrutinize | (v.) to examine closely. Syn: inspect
serene | (adj.) calm and untroubled. Syn: tranquil
skeptical | (adj.) doubtful; not easily convinced
sluggish | (adj.) slow-moving; lacking energy
solemn | (adj.) serious and formal
solitary | (adj.) alone; single
sparse | (adj.) thinly scattered; not dense
spontaneous | (adj.) done on impulse without planning
stagnant | (adj.) not flowing or moving; not developing
steadfast | (adj.) firm and loyal. Syn: unwavering
subtle | (adj.) not obvious; delicate
succinct | (adj.) briefly and clearly expressed
superficial | (adj.) on the surface only; shallow
tedious | (adj.) long and boring. Syn: monotonous
tenacious | (adj.) holding firmly; persistent
tentative | (adj.) not certain or final; hesitant
thrive | (v.) to grow strongly; to prosper
timid | (adj.) shy and lacking confidence
tranquil | (adj.) peaceful and calm
trivial | (adj.) unimportant. Syn: insignificant
turbulent | (adj.) full of disorder or violent movement
unanimous | (adj.) agreed upon by everyone
undermine | (v.) to weaken gradually or secretly
vague | (adj.) unclear; not specific
valiant | (adj.) brave. Syn: courageous
verbose | (adj.) using more words than needed. Syn: wordy
vigilant | (adj.) watchful for danger. Syn: alert
vivid | (adj.) bright and intense; producing clear images
volatile | (adj.) likely to change suddenly or explosively
wary | (adj.) cautious about possible danger
zealous | (adj.) very enthusiastic and devoted. Syn: fervent
`.trim().split('\n').map(l => l.split(' | '));

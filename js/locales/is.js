// Icelandic (íslenska). Keys are the English text — see js/i18n.js.
//
// Terminology: groove = grúv, measure = taktur, sticking = handsetning,
// permutation = umröðun, triplet = tríóla, ostinato = þrástef. Established loan
// words (hi-hat, ride, crash, flam, …) and the R/L sticking letters are kept.

export const is = {
  // Localized pages
  './gscribe_help.html': './gscribe_help_is.html',
  './gscribe_about.html': './gscribe_about_is.html',

  // Left navigation
  TIME: 'TAKTUR',
  NOTES: 'NÓTUR',
  TRIPLETS: 'TRÍÓLUR',
  'MIXED<br>Division': 'BLÖNDUÐ<br>skipting',
  Undo: 'Hætta við',
  'Switch to EDIT mode': 'Skipta yfir í RITHAM',
  'Switch to VIEW mode': 'Skipta yfir í LESHAM',
  'Advanced Edit': 'Ítarleg ritun',

  // Top navigation
  'METRONOME:': 'TAKTMÆLIR:',
  OFF: 'AF',
  '4th': '4-parts',
  '8th': '8-parts',
  '16th': '16-parts',
  Options: 'Stillingar',
  Permutations: 'Umraðanir',
  Grooves: 'Grúv',
  Help: 'Hjálp',
  Language: 'Tungumál',

  // Player
  'Play/Pause': 'Spila/Gera hlé',
  'Metronome controls': 'Stillingar taktmælis',
  'Expand full screen in GrooveScribe': 'Opna á öllum skjánum í GrooveScribe',
  'Expand/Retract player': 'Stækka/minnka spilara',
  BPM: 'BPM',
  SWING: 'Sveifla',
  'Total Play Time:': 'Heildarspilatími:',
  'notes:': 'nótur:',
  'repetitions:': 'endurtekningar:',

  // Sheet music fields and warnings
  'Warnings:': 'Viðvaranir:',
  'Title:': 'Titill:',
  'Author:': 'Höfundur:',
  'Comment:': 'Athugasemd:',
  'Groove by {author}': 'Grúv eftir {author}',
  '{title} by {author}': '{title} eftir {author}',

  // Note grid
  STICKINGS: 'HANDSETNING',
  'Hi-hat': 'Hi-hat',
  Tom: 'Tom',
  Snare: 'Snerill',
  Kick: 'Bassi',
  'Add measure': 'Bæta við takti',
  'Remove Measure': 'Fjarlægja takt',

  // Bottom buttons
  'CLEAR ALL': 'HREINSA ALLT',
  TOMS: 'TOM-TROMMUR',
  DOWNLOAD: 'SÆKJA',
  PRINT: 'PRENTA',
  SHARE: 'DEILA',

  // Metronome options
  Solo: 'Sóló',
  'Auto speed up': 'Auka hraða sjálfkrafa',
  'Count it in': 'Telja inn',
  'Offset click': 'Hliðra smelli',
  'Just hear the metronome.': 'Heyra aðeins í taktmælinum.',
  'Increase the tempo automatically': 'Auka hraðann sjálfkrafa',
  'One measure of metronome count in at the start': 'Taktmælirinn telur inn einn takt í byrjun',
  'Click on the e, &, or a': 'Smella á e, & eða a',
  'Start on "<b>1</b>"': 'Byrja á „<b>1</b>“',
  'Start on "<b>E</b>"': 'Byrja á „<b>E</b>“',
  'Start on "<b>&amp;</b>"': 'Byrja á „<b>&amp;</b>“',
  'Start on "<b>A</b>"': 'Byrja á „<b>A</b>“',
  'Rotate through': 'Til skiptis',

  // Note menus
  Off: 'Af',
  '<b>R</b>ight': 'Hægri (<b>R</b>)',
  '<b>L</b>eft': 'Vinstri (<b>L</b>)',
  Count: 'Talning',
  'Hi-hat normal': 'Hi-hat venjulegur',
  'Hi-hat open': 'Hi-hat opinn',
  'Hi-hat accent': 'Hi-hat með áherslu',
  Crash: 'Crash',
  Ride: 'Ride',
  'Ride Bell': 'Ride-bjalla',
  'Cow Bell': 'Kúabjalla',
  Stacker: 'Stacker',
  Click: 'Smellur',
  'Click - accent': 'Smellur með áherslu',
  'Tom Normal': 'Tom venjuleg',
  'Snare Normal': 'Snerill venjulegur',
  'Snare Accent': 'Snerill með áherslu',
  'Ghost Note': 'Draugaslag',
  'Cross Stick': 'Cross stick',
  'Buzz Stroke': 'Buzz-slag',
  Flam: 'Flam',
  'Kick Normal': 'Bassatromma venjuleg',
  'Hi-hat foot': 'Hi-hat með fæti',
  'Kick &amp; Hi-hat foot': 'Bassatromma og hi-hat með fæti',

  // Row label menus
  'all <b>Off</b>': 'allt <b>af</b>',
  'alternate <b>R</b>/<b>L</b>': '<b>R</b>/<b>L</b> til skiptis',
  'all <b>R</b>s': 'allt <b>R</b>',
  'all <b>L</b>s': 'allt <b>L</b>',
  '<b>C</b>ounts': 'Talning',
  cancel: 'hætta við',
  'all Hi-hats <b>Off</b>': 'allur hi-hat <b>af</b>',
  'all Hi-hats <b>On</b>': 'allur hi-hat <b>á</b>',
  downbeats: 'niðurslög',
  upbeats: 'uppslög',
  'mute HH sound': 'þagga niður í hi-hat',
  'all Toms <b>Off</b>': 'öll tom-slög <b>af</b>',
  'all Toms <b>On</b>': 'öll tom-slög <b>á</b>',
  'mute tom sound': 'þagga niður í tom',
  'all Snares <b>Off</b>': 'öll snerilslög <b>af</b>',
  'all <b>Accented</b>': 'allt með <b>áherslu</b>',
  'all <b>Normal</b>': 'allt <b>venjulegt</b>',
  'all <b>Ghosts</b>': 'allt <b>draugaslög</b>',
  'mute snare sound': 'þagga niður í snerli',
  'all Kicks <b>Off</b>': 'öll bassaslög <b>af</b>',
  'all Kicks <b>On</b>': 'öll bassaslög <b>á</b>',
  "HH foot #'s <b>On</b>": 'HH-fótur á tölum <b>á</b>',
  "HH foot &amp;'s <b>On</b>": 'HH-fótur á &amp; <b>á</b>',
  'mute kick sound': 'þagga niður í bassatrommu',

  // Permutation, help, stickings and download menus
  '<b>None</b>': '<b>Engin</b>',
  '<b>Kick</b> Permutation': 'Umröðun á <b>bassatrommu</b>',
  '<b>Snare</b> Permutation': 'Umröðun á <b>snerli</b>',
  'Undo (Ctrl-Z)': 'Hætta við (Ctrl-Z)',
  'Redo (Ctrl-Y)': 'Endurgera (Ctrl-Y)',
  About: 'Um Groove Scribe',
  '<b>Show or Hide stickings</b>': '<b>Sýna eða fela handsetningu</b>',
  '<b>Reverse stickings R/L</b>': '<b>Víxla handsetningu R/L</b>',
  '<b>Download SVG Images</b>': '<b>Sækja SVG-myndir</b>',
  '<b>Download PNG Images</b>': '<b>Sækja PNG-myndir</b>',
  '<b>Download MIDI file</b>': '<b>Sækja MIDI-skrá</b>',

  // Permutation options (section names are also sheet music headings)
  'Permutation Options': 'Stillingar umröðunar',
  Ostinato: 'Þrástef',
  Singles: 'Einföld slög',
  Doubles: 'Tvöföld slög',
  Triples: 'Þreföld slög',
  Quads: 'Fjórföld slög',
  'Downbeats/Upbeats': 'Niðurslög/uppslög',
  'Down/Up Beats': 'Niðurslög/uppslög',
  downs: 'niður',
  ups: 'upp',
  'Use Accent Grid': 'Nota áherslur',
  'Simplify multiple kicks': 'Einfalda samfelld bassaslög',

  // Sheet music legend (space is tight)
  'Hi-Hat': 'Hi-hat',
  Open: 'Opinn',
  Buzz: 'Buzz',
  Cross: 'Cross',
  Ghost: 'Draugur',
  'HH foot': 'HH-fótur',

  // Dialogs
  'Choose a Time Signature': 'Veldu takttegund',
  Cancel: 'Hætta við',
  Done: 'Lokið',
  'Share Your Groove': 'Deildu grúvinu þínu',
  'Use this URL to share or save this groove': 'Notaðu þessa slóð til að deila eða vista grúvið',
  '(You can also bookmark this page)': '(Þú getur líka bókamerkt þessa síðu)',
  'Short URL': 'Stutt slóð',
  'Embed Code': 'Innfellingarkóði',
  COPY: 'AFRITA',
  'Check out this groove.': 'Kíktu á þetta grúv.',
  'Check out this groove:': 'Kíktu á þetta grúv:',
  Increase: 'Auka um',
  'bpm in': 'bpm á',
  min: 'mín. fresti',
  'Keep increasing after the first interval': 'Halda áfram að auka eftir fyrsta tímabilið',
  'Amount in BPM': 'Aukning í BPM',
  'Interval in Minutes': 'Tímabil í mínútum',

  // ABC notation panel
  'Show/Hide ABC Notation': 'Sýna/fela ABC-nótnaskrift',
  'ABC Notation is used for rendering the music. You can see what is being generated below. You can even edit it.':
    'ABC-nótnaskrift er notuð til að teikna nóturnar. Hér fyrir neðan sérðu það sem verður til og þú getur jafnvel breytt því.',
  'NOTE: whenever the page is modified, the ABC Notation below will be overwritten automatically.':
    'ATHUGIÐ: þegar síðunni er breytt er sjálfkrafa skrifað yfir ABC-nótnaskriftina hér fyrir neðan.',
  'For more information about ABC Notation go here:': 'Nánari upplýsingar um ABC-nótnaskrift:',
  'Re-render the music': 'Teikna nóturnar aftur',
  'Save ABC to file': 'Vista ABC í skrá',

  // Messages
  'An error occurred when trying to convert the sheet music to a PNG file.':
    'Villa kom upp við að breyta nótunum í PNG-skrá.',
  "Sorry, this browser can't export PNG images":
    'Því miður getur þessi vafri ekki búið til PNG-myndir',
  'Please be aware that the Groove Scribe is not designed to write an entire musical score.\nYou can create as many measures as you want, but your browser may slow down as more measures are added.\nThere are also many notation features that would be useful for score writing that are not part of Groove Scribe':
    'Athugaðu að Groove Scribe er ekki hannað til að skrifa heilt tónverk.\nÞú getur búið til eins marga takta og þú vilt en vafrinn gæti orðið hægvirkari eftir því sem töktum fjölgar.\nAuk þess vantar í Groove Scribe ýmsa möguleika sem kæmu að gagni við slík nótnaskrif',
  'This browser has been detected as: {browser} ver: {version}.':
    'Þessi vafri virðist vera: {browser}, útgáfa {version}.',
  'This version of IE is unsupported.   Please use Chrome or Firefox instead':
    'Þessi útgáfa af IE er ekki studd. Notaðu Chrome eða Firefox í staðinn',
  'This version of Safari is unsupported.   Please use Chrome instead':
    'Þessi útgáfa af Safari er ekki studd. Notaðu Chrome í staðinn',
  'The MIXED subdivision allows you to create a combination of triplets and non-triplet notes in one measure.  Set every 3rd note for 16ths and every 6th note for 8th notes':
    'Með BLANDAÐRI skiptingu getur þú notað tríólur og venjulegar nótur saman í einum takti. Settu nótu í þriðja hvern reit fyrir sextándapartsnótur og sjötta hvern reit fyrir áttundapartsnótur',
  '1/{division} notes are disabled in {timeSig} time.  This combination would result in a half note.':
    '1/{division} nótur eru óvirkar í {timeSig} takti. Þessi samsetning myndi skilja eftir hálfa nótu.',
  'Triplets are disabled in {timeSig} time.  Use x/4 time for triplets.':
    'Tríólur eru óvirkar í {timeSig} takti. Notaðu x/4 takt fyrir tríólur.',

  // Built-in groove library (names of styles are kept as they are)
  'Rock grooves': 'Rokkgrúv',
  'Triplet grooves': 'Tríólugrúv',
  'World grooves': 'Heimstónlistargrúv',
  'Foot Ostinatos': 'Þrástef með fótum',
  'Empty 16th note groove': 'Tómt grúv með sextándapörtum',
  '8th Note Rock': 'Rokk með áttundapörtum',
  '16th Note Rock': 'Rokk með sextándapörtum',
  'Syncopated Hi-hats #1': 'Synkóperaður hi-hat 1',
  'Syncopated Hi-hats #2': 'Synkóperaður hi-hat 2',
  'Train Beat': 'Lestartaktur (Train Beat)',
  'Jazz Shuffle': 'Jazz Shuffle',
  'Half Time Shuffle in 8th notes': 'Half Time Shuffle með áttundapörtum',
  'Half Time Shuffle in 16th notes': 'Half Time Shuffle með sextándapörtum',
  'Purdie Shuffle': 'Purdie Shuffle',
  'Jazz Ride': 'Jazz Ride',
  'Bossa Nova': 'Bossa Nova',
  'Jazz Samba': 'Jazz Samba',
  Songo: 'Songo',
  Samba: 'Samba',
  Tumbao: 'Tumbao',
  Baiao: 'Baiao',
};

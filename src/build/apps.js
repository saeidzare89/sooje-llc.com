// Content and drawings for the app pages of design G. Facts come from each app's own
// project files (README, BLUEPRINT, CLAUDE.md, FEATURES, CHANGELOG, privacy pages), December 2026.
// Drawings are illustrations made of HTML, never device frames or screenshots.
const M = 'mailto:support@sooje-llc.com?subject=';
const row = (av, b, s, end, endStyle = '') => `<div class="row"><span class="av">${av}</span><span class="tx"><b>${b}</b><small>${s}</small></span>${end ? `<span class="end${/REC/.test(end) ? ' rec' : ''}" style="${endStyle}">${end}</span>` : ''}</div>`;
const score = (n, color) => `<b style="display:inline-grid;place-items:center;min-width:44px;height:30px;border-radius:9px;background:${color}26;color:${color};font:700 14px var(--disp)">${n}</b>`;
const ring = (pct, label, sub) => { const L = 326.7; return `<div style="display:flex;align-items:center;gap:20px"><svg class="ring" viewBox="0 0 120 120"><circle class="t" cx="60" cy="60" r="52"/><circle class="f" cx="60" cy="60" r="52" stroke-dasharray="${L}" stroke-dashoffset="${(L * (1 - pct)).toFixed(1)}" style="--len:${L}"/><text x="60" y="68" text-anchor="middle" fill="currentColor" style="font:600 28px var(--disp)">${label}</text></svg><div>${sub}</div></div>`; };

// P2Art: a small block-art flower on the grid
const flower = (() => {
  const pat = ['....aa......', '...abba.....', '...abba..cc.', '....aa..cddc', '.....g..cddc', '.....g...cc.', '....gg..g...', '.....ggg....'];
  const col = { a: '#ff5a8a', b: '#ffd23f', c: '#7b6cff', d: '#c9c2ff', g: '#3ddc84' };
  return `<div class="px" style="grid-template-columns:repeat(12,minmax(0,1fr))">${pat.join('').split('').map((ch, k) => `<i${col[ch] ? ` style="background:${col[ch]};--k:${k}"` : ''}></i>`).join('')}</div>`;
})();

module.exports = [
  {
    id: 'yutari', name: 'Yutari', fam: 'Everyday app', c: '#1e7fd0', stage: 'test', status: 'In testing', plat: ['iPhone', 'Android', 'Tablets'], word: 'calm.',
    tag: 'Calmer in about two minutes',
    short: 'For the worst five minutes of someone’s day. Open it during a stress spike and settle down, with no reading, no setup and no ads.',
    num: ['2 min', 'to breathe with the tide'],
    one: 'A calming app for the worst five minutes of someone’s day: calmer in about two minutes, with no reading, no setup and no ads.',
    h1: 'For the worst five minutes <em>of your day.</em>',
    lede: 'Open Yutari during a stress spike and feel calmer in about two minutes. One question and one button: no reading, no setup and no ads.',
    privacyHref: '../yutari/privacy.html',
    ctas: [['Ask to join the beta', M + 'Yutari%20beta'], ['Wellness notice', '../yutari/wellness.html']],
    art: `<div class="mk big" style="background:linear-gradient(180deg,#0b1a3a 0%,#163a6b 55%,#1e7fd0 140%);border-color:#ffffff14"><p style="font-size:12.5px;color:#b9c9e6">9:41 pm · Clear</p><b style="display:block;font:600 24px/1.15 var(--disp);letter-spacing:-.03em;margin-top:8px">A clear night.<br>Breathe slow.</b><p style="margin-top:18px;font-size:14px;color:#d6e2f5">How loud is it in your head right now?</p><div class="chips"><span>Quiet</span><span>Busy</span><span class="on" style="background:#ffffff26">Loud</span><span>Stormy</span><span>Flooded</span></div><div style="margin-top:18px"><span class="btn" style="background:#7fe3c4">Breathe with the tide · 2 min</span></div><p style="margin-top:16px;font-size:12px;color:#b9c9e6">Need a person, not an app? Find a helpline</p></div>`,
    feats: [
      { lbl: 'Check-in', h: 'One question, one button', p: 'Home asks how loud it is in your head right now, from Quiet to Flooded. It answers with one line and one thing to do next.',
        art: `<div class="mk"><p style="font-size:14px">How loud is it in your head right now?</p><div class="chips"><span>Quiet</span><span>Busy</span><span>Loud</span><span class="on">Stormy</span><span>Flooded</span></div><p style="margin-top:16px;color:var(--soft);font-size:14px">That’s a lot. Let’s slow it down together.</p><div style="margin-top:12px"><span class="btn">Breathe with the tide · 2 min</span></div></div>` },
      { lbl: 'Breathe', h: 'Breathe with the tide', p: 'Hold to breathe in, lift to breathe out: four seconds in, six out, paced by gentle haptics. No score, no timer and no way to fail. It ends after six breaths.',
        art: `<div class="mk" style="height:240px;display:grid;place-items:center;text-align:center;padding:0"><div style="position:absolute;left:0;right:0;bottom:0;height:46%;background:linear-gradient(180deg,color-mix(in srgb,var(--c) 70%,transparent),color-mix(in srgb,var(--c) 30%,var(--card)))"></div><div style="position:relative"><b style="font:600 26px var(--disp)">Breathe in</b><p style="font-size:13px;color:var(--soft);margin-top:6px">Hold to breathe in, release to breathe out</p><p style="font-size:12px;color:var(--soft);margin-top:10px">Breath 3 of 6</p></div></div>` },
      { lbl: 'Listen', h: 'Sound, made live', p: 'Ambient sound is generated as it plays, never a loop: rain, ocean, night forest, singing bowls, a deep hum and wind chimes, mixed your way, with a sleep timer and lock-screen controls.',
        art: `<div class="mk"><div class="chips" style="margin-top:0"><span class="on">Rainy cabin</span><span>Shoreline</span><span>Temple</span><span>My mix</span></div><div style="margin-top:16px;display:grid;gap:12px;font-size:13px">${[['Rain', 80], ['Night forest', 45], ['Singing bowls', 30]].map(([n, w]) => `<div><div style="display:flex;justify-content:space-between"><span>${n}</span><span style="color:var(--soft)">${w}%</span></div><div class="bar"><i style="--w:${w}%"></i></div></div>`).join('')}</div><div class="kv"><span>Sleep timer</span><b style="color:var(--ink)">30 min</b></div></div>` },
    ],
    also: [['Cairn', 'Stack seven stones', 'Tap to drop stones that settle with real physics.'], ['Lanterns', 'Follow a light', 'Follow slowly; each moment plays a note.'], ['Sand', 'Rake a garden', 'Grooves and circles, with no goal at all.'], ['Koi', 'Feed the koi', 'Hold still and they gather; lilies open as you feed.'], ['Stars', 'Find the shapes', 'Constellations snap into place as you trace them.'], ['Sky', 'A sky that’s really yours', 'The home sky follows the real time of day and your local weather.']],
    privacy: ['Nothing to sign up for', 'No account, and it works fully offline. Your check-ins, garden and settings stay on your phone. For the live sky, your location is rounded to about 10 km before the weather is fetched. No ads, ever, and no data sold.'],
    band: ['Ask to join the beta', M + 'Yutari%20beta'],
  },
  {
    id: 'banfone', name: 'banFone', fam: 'Everyday app', c: '#e0601a', stage: 'build', status: 'In development', plat: ['iPhone', 'Android'], word: 'your focus.',
    tag: 'Lock the apps that pull you in',
    short: 'Flip a switch to lock the apps that pull you in. To unlock them, go to your object: something you chose and keep somewhere you have to walk to.',
    num: ['1 switch', 'to lock, and your object to unlock'],
    one: 'An app locker: flip a switch to lock the apps that pull you in, then go to an object you chose to unlock them.',
    h1: 'Lock the apps <em>that pull you in.</em>',
    lede: 'Flip a switch and the apps you chose are locked. To unlock them, you have to go to your object: something you picked and keep somewhere you have to walk to.',
    ctas: [['Ask to test it', M + 'banFone%20testing'], ['Privacy', '../privacy.html#banfone']],
    art: `<div class="mk big"><div class="ttl"><b>banFone</b><small>Work profile</small></div><div style="display:grid;grid-template-columns:minmax(0,1fr) auto;gap:22px;align-items:center"><div><b style="display:block;font:600 28px/1.1 var(--disp);letter-spacing:-.03em">Apps locked.</b><p style="margin-top:10px;font-size:14px;color:var(--soft)">To unlock the apps, go to your object.</p><p class="bf-t" style="margin-top:14px;font:600 13px var(--disp);color:#f07a3a">Locked for 1 h 12 min</p></div><span class="bf-sw" style="position:relative;flex:none;display:block;width:64px;height:120px;border-radius:32px;background:#e0601a;box-shadow:inset 0 2px 8px #0005"><i class="bf-obj" style="position:absolute;left:6px;bottom:6px;width:52px;height:52px;border:3px solid #fafaf8;box-shadow:0 4px 12px #0006"></i></span></div><div style="margin-top:18px"><span class="btn">Show your object</span></div></div>`,
    feats: [
      { lbl: 'Pick', h: 'Choose what pulls you in', p: 'Choose the apps to lock, or a whole category such as Social or Games. Save them as a profile: Work, Evening, Weekend.',
        art: `<div class="mk"><div class="ttl"><b>What to lock</b><small>Pick a profile</small></div>${row('W', 'Work', '6 apps, 1 category', '●', 'color:#e0601a')}${row('E', 'Evening', '2 categories', '')}${row('S', 'Weekend', '4 apps', '')}</div>` },
      { lbl: 'Lock', h: 'Lock with one switch', p: 'Flip the switch. When you open an app in the profile, an “Apps locked.” screen covers it. Apps lock only when you flip the switch; nothing locks by itself.',
        art: `<div class="mk" style="display:flex;align-items:center;gap:22px"><span style="position:relative;flex:none;display:block;width:56px;height:104px;border-radius:28px;background:#e0601a;box-shadow:inset 0 2px 8px #0005"><i class="bf-obj" style="position:absolute;left:5px;bottom:5px;width:46px;height:46px;border:3px solid #fafaf8;box-shadow:0 4px 12px #0006"></i></span><div><b style="font:600 20px var(--disp)">Apps locked.</b><p style="font-size:13px;color:var(--soft);margin-top:4px">To unlock the apps, go to your object.</p><p style="margin-top:10px;font:600 13px var(--disp);color:#f07a3a">Locked for 25 min</p></div></div>` },
      { lbl: 'Unlock', h: 'Go and show your object', p: 'Your object is something you choose, like a teddy bear on a shelf or a QR code on the fridge. Keep it somewhere you have to walk to. To unlock the apps, go to it, tap “Show your object” and point the camera at it.',
        art: `<div class="mk" style="display:flex;align-items:center;gap:24px;flex-wrap:wrap"><span class="bf-obj" style="flex:none;display:block;width:150px;height:150px;border:5px solid #2563e0"></span><div style="flex:1 1 130px"><b style="font:600 20px var(--disp)">Show your object</b><p style="font-size:13px;color:var(--soft);margin-top:4px">Hold still.</p></div></div>` },
    ],
    also: [['Learn', 'It learns your object', 'Hold the button and move around it, so banFone learns it from more than one side. It then tells you how reliable the object is. Plain things with little detail are hard to recognize, so test yours before you rely on it.'], ['Objects', 'More than one way back in', 'Add more than one object, and any of them unlocks the apps. Any QR code you already have works too.'], ['Emergency', 'Can’t get to your object?', 'Put three numbers in order and wait 5 to 10 minutes, and the apps unlock.'], ['Always open', 'Some apps never lock', 'Your phone, messages and emergency apps are never locked.'], ['Places', 'The right profile first', 'Set a profile to the area where you are, and banFone shows it first when you choose what to lock there. It works with your approximate location, so choose places a few kilometers apart. Places is optional and off until you turn it on.'], ['iPhone', 'The iPhone app is in testing', 'This page describes the Android app. The iPhone app is still being tested and is not in the App Store.']],
    privacy: ['What you set up stays on your phone', 'No account, no ads and no internet access. The camera is on only while you scan, and your approximate location is read only while banFone is open, if you turn on Places. banFone uses Android’s Accessibility service to see which app has just opened, so it can cover the ones you locked. It asks for your agreement first and keeps no list of the apps you open.'],
    band: ['Ask to test it', M + 'banFone%20testing'],
  },
  {
    id: 'carlog', name: 'CarLog', fam: 'Everyday app', c: '#2a9be8', stage: 'build', status: 'In development', plat: ['Android', 'iPhone'], word: 'your car.',
    tag: 'Your car’s service history, from a photo',
    short: 'Photograph the service receipt. CarLog reads the date, mileage and work done, you confirm it, and it tells you when the next service is due.',
    num: ['1 photo', 'and the record writes itself'],
    one: 'A phone app that keeps a car’s maintenance records: photograph the receipt, confirm what it read, and know when the next service is due.',
    h1: 'Your car’s history, <em>from a photo.</em>',
    lede: 'Photograph the service receipt, or share the shop’s email. CarLog reads the date, mileage and work done, you check it, and it tells you when the next service is due.',
    ctas: [['Ask to test it', M + 'CarLog%20testing'], ['Privacy', '../privacy.html#carlog']],
    art: `<div class="mk big"><div class="ttl"><b>Check what was read</b><small>Is this the car? · Civic</small></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">${[['Date', 'Nov 14, 2026'], ['Mileage', '48,210 mi'], ['Shop', 'Main Street Auto'], ['Total', '$84.00']].map(([k, v]) => `<div style="padding:10px 12px;border-radius:12px;background:var(--card2)"><small style="display:block;font-size:11.5px;color:var(--soft)">${k}</small><b style="font-size:14.5px">${v}</b></div>`).join('')}</div>${row('🛢', 'Oil change', 'Synthetic 0W-20', '$59.00', 'color:var(--ink)')}${row('⟳', 'Tire rotation', 'All four', '$25.00', 'color:var(--ink)')}<div style="display:flex;justify-content:space-between;align-items:center;margin-top:14px;gap:10px;flex-wrap:wrap"><small style="font-size:12px;color:var(--soft)">Read by Phone AI, checked by you</small><span class="btn">Save</span></div></div>`,
    feats: [
      { lbl: 'Snap', h: 'Snap the receipt', p: 'Take a photo, pick several pages from your gallery, or share a screenshot from any app. CarLog reads the date, mileage, total, shop, services and the shop’s advice. Nothing is saved until you tap Save, and anything it isn’t sure of is marked.',
        art: `<div class="mk"><div class="ttl"><b>Add a record</b></div>${row('📷', 'Take a photo', 'Of the receipt', '')}${row('🖼', 'Choose from gallery', 'Several pages at once', '')}${row('↗', 'Share from any app', 'The shop’s email or a screenshot', '')}</div>` },
      { lbl: 'Due', h: 'Know what’s next', p: 'Each car shows what is due, by miles or by time. It follows the maker’s schedule where it knows it, and your area’s climate, such as hot summers or road salt, can shorten the intervals.',
        art: `<div class="mk"><div class="chips" style="margin-top:0"><span>OK</span><span class="on" style="background:#e0a10033">Due soon</span><span>Overdue</span></div><div style="margin-top:16px;display:grid;gap:14px;font-size:14px"><div><b>Oil change</b><p style="font-size:12.5px;color:var(--soft)">About 600 mi left, or by Dec 20</p><div class="bar"><i style="--w:88%;background:#e0a100"></i></div></div><div><b>Cabin air filter</b><p style="font-size:12.5px;color:var(--soft)">About 4,200 mi left</p><div class="bar"><i style="--w:40%"></i></div></div></div></div>` },
      { lbl: 'Garage', h: 'Every car in one place', p: 'Each car has its picture, in its own paint colour or your own photo, with the first thing due and how many items are due soon or overdue. Makes and models are suggested as you type.',
        art: `<div class="mk"><div class="ttl"><b>Garage</b><small>2 cars</small></div>${row('🚗', 'Civic · 2019', 'Oil change due soon', '1 due', 'color:#e0a100')}${row('🚙', 'RAV4 · 2016', 'All good until March', 'OK', 'color:#3ddc84')}<div style="margin-top:14px"><span class="btn o">Add a record</span></div></div>` },
    ],
    also: [['Readers', 'Three ways to read', 'Basic reading on the phone, the phone’s own AI, or Cloud AI for testers.'], ['Remind', 'One reminder a day, at most', 'A note at 9 am when something turns due soon or overdue.'], ['Schedule', 'Your own intervals', '“My manual says every 7,500 mi”: set your own, or turn an item off.'], ['Advice', 'The shop’s advice, kept', 'What the shop recommended becomes its own card and a reminder.'], ['History', 'Every record, with its photo', 'Edit or delete any record, and update the miles at any time.'], ['Languages', 'Seven languages', 'English, Spanish, French, Italian, Portuguese, Arabic and Persian, in light and dark.']],
    privacy: ['Your records stay on your phone', 'No account. Records and receipt photos stay in the app’s private storage and are left out of cloud backups. A photo leaves the phone only if you choose Cloud AI, after a consent screen, and the server keeps neither the photo nor the result.'],
    band: ['Ask to test it', M + 'CarLog%20testing'],
  },
  {
    id: 'sooje', name: 'SooJe', fam: 'Everyday app', c: '#14a3aa', stage: 'test', status: 'Invite-only beta', plat: ['Web', 'Android', 'Windows', 'iPhone', 'Mac'], word: 'studying.',
    tag: 'Groups that study and train together',
    short: 'Chat, discussions, files, tasks and live rooms for a study group, club or coaching group, organised so nothing gets lost.',
    num: ['0', 'ads, analytics or leaderboards'],
    one: 'The anti-chaos study hub: a group’s chat, files and discussions in one place, organised so nothing gets lost.',
    h1: 'The anti-chaos <em>study hub.</em>',
    lede: 'SooJe keeps a study group’s chat, files and discussions in one place, organised so nothing gets lost, with a quiet sign of who is studying right now. For study groups, clubs and coaching groups.',
    ctas: [['Visit sooje.app', 'https://sooje.app'], ['Ask for an invite', M + 'SooJe%20invite']],
    art: `<div class="mk big" style="display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.6fr);gap:14px"><div><div class="ttl"><b>Biology 201</b></div><div style="display:grid;gap:4px;font-size:13.5px"><span style="padding:8px 10px;border-radius:10px;background:color-mix(in srgb,var(--c) 20%,var(--card))">Discussions</span><span style="padding:8px 10px;color:var(--soft)">Tags</span><span style="padding:8px 10px;color:var(--soft)">Tasks</span><span style="padding:8px 10px;color:var(--soft)">Due</span></div><div style="margin-top:14px;padding:10px;border-radius:12px;background:var(--card2);font-size:12.5px"><b style="color:#3ddc84">● 3 studying now</b></div></div><div><div class="bub"><small>Mina</small>Who has the notes from Tuesday’s lab?</div><div class="bub"><small>Arash</small>Uploaded them to Files, tagged #lab3</div><div class="bub me">Thanks! Making a task to review them before Friday<small style="margin:4px 0 0;text-align:right">Read by 3 of 5</small></div></div></div>`,
    feats: [
      { lbl: 'Chat', h: 'Chat that turns into knowledge', p: 'Real-time group chat and direct messages, with reactions, voice messages, polls, read receipts and pins. Any message can become a discussion or a task, and anything can carry tags.',
        art: `<div class="mk"><div class="bub"><small>Leila</small>Exam covers chapters 4 to 7</div><div class="bub me">Pinning this 📌</div><div style="margin-top:12px;display:grid;gap:6px;max-width:220px;margin-left:auto;padding:8px;border-radius:14px;background:var(--card2);font-size:13px"><span style="padding:6px 8px">Start a discussion</span><span style="padding:6px 8px;border-radius:8px;background:color-mix(in srgb,var(--c) 22%,var(--card))">Make a task</span><span style="padding:6px 8px">Add tags</span></div></div>` },
      { lbl: 'Focus', h: 'A timer that floats over everything', p: 'A personal pomodoro with focus, short and long breaks, and Work, Rest and Rounds presets for training groups. It can shrink to a small always-on-top timer and silence the group while you focus.',
        art: `<div class="mk" style="display:flex;align-items:center;gap:22px;flex-wrap:wrap">${ring(.62, '15:42', `<b style="font:600 18px var(--disp)">Focus</b><p style="font-size:13px;color:var(--soft);margin-top:4px">Session 2 of 4 before the long break</p><div class="chips"><span class="on">Focus 25</span><span>Short 5</span><span>Long 15</span></div><p style="font-size:12.5px;color:var(--soft);margin-top:12px">✓ Silence notifications while focusing</p>`)}</div>` },
      { lbl: 'Rooms', h: 'Live rooms, and who is in them', p: 'Drop into your group’s voice or video room. The group sees who is studying now and since when, so joining in takes one tap.',
        art: `<div class="mk"><div class="ttl"><b style="color:#3ddc84">● 3 studying now</b><small>Live room</small></div>${row('MI', 'Mina', 'since 7:10 pm', '')}${row('AR', 'Arash', 'since 7:25 pm', '')}${row('LE', 'Leila', 'since 7:31 pm', '')}<div style="margin-top:14px"><span class="btn">Join call</span></div></div>` },
    ],
    also: [['Files', 'A library for the group', 'Files up to 50 MB with a built-in PDF reader, organised by tags.'], ['Tasks', 'What you owe', 'Tasks with due dates, and one view of everything you owe across your groups.'], ['Calendar', 'Your own calendar', 'Private events in month and week views, with repeats, reminders and task due dates alongside.'], ['Journal', 'Journal and habits', 'A private daily page with your mood, the weather, your habits and a monthly summary.'], ['Record', 'Your record, nobody else’s', 'Private tiles for focus, live rooms, tasks and habits, a streak and awards. No leaderboard.'], ['Lock', 'App lock', 'A PIN or password, with Face ID, fingerprint or Windows Hello.']],
    privacy: ['A group, not an audience', 'SooJe shows no ads, runs no analytics and never sells your data. Your calendar, journal and study record are visible only to you, and calls are not recorded.'],
    band: ['Ask for an invite', M + 'SooJe%20invite'],
  },
  {
    id: 'gaugecaster', name: 'GaugeCaster', fam: 'Maker tool', c: '#f2a065', stage: 'test', status: 'Pre-release testing', plat: ['Windows', 'Android', 'Linux', 'iPhone and Mac later'], word: 'your podcast.',
    tag: 'A recording studio for podcasts and narration',
    short: 'Every voice on its own track, a few clicks to make it sound better, and the finished episode sent to your podcast host at the right loudness.',
    num: ['−16 LUFS', 'podcast loudness, set for you'],
    one: 'A podcast and narration recording studio: record each voice on its own track, clean it up, and publish the episode to your host.',
    h1: 'Record it, clean it up, <em>put it out.</em>',
    lede: 'GaugeCaster is a recording studio for podcasts and narration. Each voice gets its own track, a few clicks make it sound better, and the finished episode goes to your podcast host at the right loudness, with its picture and chapters.',
    ctas: [['Visit gaugecaster.com', 'https://www.gaugecaster.com'], ['Ask to try it', 'https://www.gaugecaster.com/support.html']],
    art: `<div class="mk big"><div class="ttl"><b>Night trains</b><small>3 tracks · 01:08</small></div><div class="tabs"><span class="on">1 Record</span><span>2 Tidy up</span><span>3 Sound better</span><span>4 Share</span></div>${row('MI', 'Michael', 'Shure MV7', '● REC', 'color:#e5484d')}${row('BE', 'Bella', 'Rode PodMic', '● REC', 'color:#e5484d')}${row('MU', 'Music', 'Ducks under voices', '')}<div class="kv"><span>Episode 12 · mixed</span><b style="color:var(--ink)">−16.0 LUFS</b></div><div class="bar lv"><i style="--w:72%"></i></div></div>`,
    feats: [
      { lbl: 'Record', h: 'Every voice on its own track', p: 'Two microphones, three, or the inputs of one interface: each voice records onto its own track, kept in step, so you can fix one person without touching the other.',
        art: `<div class="mk"><div class="ttl"><b>Recording</b><small>2 tracks together · 00:34</small></div>${row('MI', 'Michael', 'Shure MV7', '')}<div class="bar"><i style="--w:64%"></i></div>${row('BE', 'Bella', 'Rode PodMic', '')}<div class="bar"><i style="--w:48%"></i></div></div>` },
      { lbl: 'Sound', h: 'Cleaner in a click', p: 'GaugeCaster listens to each take and finds what is wrong: room noise, mains hum, harsh S sounds, pops. Fix all takes care of them, and every stage can be set by hand.',
        art: `<div class="mk"><div class="ttl"><b>Take report</b><small>Before → After</small></div><div class="chips" style="margin-top:0">${['Background noise', '60 Hz hum', 'Harsh S sounds', 'Pops'].map(x => `<span class="on">✓ ${x}</span>`).join('')}</div><div style="margin-top:16px"><span class="btn">Fix all</span></div></div>` },
      { lbl: 'Publish', h: 'From the last edit to your feed', p: 'Your markers become chapters. The MP3 comes out at podcast loudness with the title, picture and chapters inside, and goes straight to Podbean, Buzzsprout or Transistor; any other host takes the exported file.',
        art: `<div class="mk"><div class="ttl"><b>Small Hours · S2 E12</b><small>−16.0 LUFS ✓</small></div>${[['00:00', 'Cold open'], ['00:18', 'Vienna to Rome'], ['00:47', 'Listener question'], ['00:57', 'Goodnight']].map(([t, n]) => row('✓', n, t, '')).join('')}<div style="margin-top:14px;display:flex;gap:8px;flex-wrap:wrap"><span class="btn">Upload to Podbean</span><span class="btn o">Save as draft</span></div></div>` },
    ],
    also: [['Edit', 'Compact or Studio', 'Compact walks you from recording to sharing in four steps; Studio is a full timeline with a mixer and undo for everything.'], ['Read', 'From a script', 'A teleprompter that scrolls with you, a take per paragraph, the best take of each laid out in order.'], ['Play', 'A sound pad', 'Intros, stings and applause on keys 1 to 9 while you record.'], ['Music', 'Beds that duck', 'Music lowers itself under the voices without any setup.'], ['Update', 'Fix an episode in place', 'Replace an uploaded episode’s audio, details or chapters; its link and downloads are kept.'], ['Listed', 'Get listed', 'The show’s feed is checked the way Apple and Spotify read it.']],
    privacy: ['Your recordings stay yours', 'No account, no cloud and no tracking. Projects live in a folder on your own device, and nothing leaves it unless you export, share or upload it.'],
    privacyHref: 'https://www.gaugecaster.com/privacy.html',
    band: ['Ask to try it', 'https://www.gaugecaster.com/support.html'],
  },
  {
    id: 'p2art', name: 'P2Art', fam: 'Maker tool', c: '#0a9cc2', stage: 'use', status: 'In daily use', plat: ['Windows', 'iPad', 'Android', 'Web'], word: 'pixel art.',
    tag: 'Block-grid painting for DTF transfer art',
    short: 'The pen size is the grid. Every stroke fills whole cells of a grid anchored to the corner, so blocks always land on the lattice.',
    num: ['1–1024 px', 'pen sizes, each one a grid'],
    one: 'An in-house block-grid painting tool for DTF transfer artwork, where the pen size is the grid.',
    h1: 'The pen size <em>is the grid.</em>',
    lede: 'P2Art is our in-house painting tool for DTF transfer artwork. Pen sizes run in powers of two, and every stroke fills whole cells of a grid anchored to the corner, so a block can never land off the lattice.',
    ctas: [['Ask about P2Art', M + 'P2Art'], ['Privacy', '../privacy.html#p2art']],
    art: `<div class="mk big"><div class="ttl"><div class="tabs"><span class="on">Pen</span><span>Eraser</span><span>Move</span></div><small>Grid 64 px</small></div><div style="padding:14px;border-radius:14px;background:#f4f4f2;background-image:linear-gradient(#0000000f 1px,transparent 1px),linear-gradient(90deg,#0000000f 1px,transparent 1px);background-size:calc(100%/12) calc(100%/8)">${flower}</div><div class="kv"><span>Size</span><div class="bar" style="flex:1;margin:0 12px"><i style="--w:60%"></i></div><b style="color:var(--ink)">64</b></div></div>`,
    feats: [
      { lbl: 'Grid', h: 'Blocks that never miss', p: 'Sizes from 1 to 1024 pixels, in powers of two. A stroke paints each block once, so opacity never stacks, and on touch screens only the pen draws: fingers pan and pinch, and a resting palm never paints.',
        art: `<div class="mk"><div style="padding:12px;border-radius:12px;background:#f4f4f2">${flower}</div><div class="chips">${[1, 2, 4, 8, 16, 32, 64, 128].map(n => `<span${n === 32 ? ' class="on"' : ''}>${n}</span>`).join('')}</div></div>` },
      { lbl: 'Layers', h: 'Layers as thumbnails', p: 'A rail of thumbnails down the side, each with its own eye; drag to restack. Every layer has a name, visibility, opacity, a colour overlay, and duplicate and delete.',
        art: `<div class="mk">${row('👁', 'Petals', 'Opacity 100%', '⋯', 'color:var(--soft)')}${row('👁', 'Stem and leaves', 'Opacity 100% · overlay', '')}${row('◌', 'Sketch', 'Hidden · 40%', '')}</div>` },
      { lbl: 'Export', h: 'Ready for the printer', p: 'A transparent PNG at full print size, such as 4500 × 5400 for a 15 × 18 inch sheet at 300 dpi, cropped to the artwork if you like, or a layered TIFF for Photoshop, Affinity and RIP software.',
        art: `<div class="mk"><div class="ttl"><b>Export</b></div><div style="padding:10px 12px;border-radius:12px;background:var(--card2);font-size:14px">sunflower-sheet</div><div class="chips"><span class="on">PNG</span><span>TIFF with layers</span></div><div class="kv"><span>Size</span><b style="color:var(--ink)">4500 × 5400 px</b></div><div class="kv"><span>Crop to the artwork</span><b style="color:var(--c)">On</b></div></div>` },
    ],
    also: [['Colour', 'A familiar colour picker', 'Previous and current, a square, a hue strip and swatches, with exact HSL, RGB and HSV values.'], ['PXM', 'Opens Pixelmator files', 'Pixelmator Classic files open with their layers, names and opacity.'], ['Pictures', 'Pixelate a picture', 'Insert a picture, tint it, and turn it into blocks on the document’s grid.'], ['Gallery', 'Every job kept', 'Every job with a thumbnail, saved as you work.'], ['Files', 'Tiny project files', 'Plain project files: test art of 1,414 blocks came to 21 KB.'], ['Pencil', 'Apple Pencil gestures', 'Double-tap or squeeze to swap between pen and eraser.']],
    privacy: ['Your artwork stays yours', 'No server and no account; once loaded, it needs no network. Files go to the app’s own folder on your device, and saving to Photos asks only to add pictures.'],
    band: ['Ask about P2Art', M + 'P2Art'],
  },
  {
    id: 'ltp', name: 'LTP Studio', fam: 'Maker tool', c: '#e5161b', stage: 'use', status: 'In-house tool', plat: ['Windows', 'Android', 'Web'], word: 'mockups.', privacyId: 'ltp-studio',
    tag: 'Apparel mockups in one minute',
    short: 'Drop in a design, pick a garment colour and download a 2×3 gallery on six apparel items at real print sizes, the same style every time.',
    num: ['6', 'garments from one design'],
    one: 'An in-house mockup maker: drop in a design, pick a colour, and get a consistent gallery of six garments at real print sizes.',
    h1: 'One design, <em>six garments.</em>',
    lede: 'LTP Studio is our in-house mockup maker for DTF transfer designs. Drop in a PNG, pick a colour, and get a consistent 2×3 gallery and close-ups at real print sizes, the same style every time.',
    ctas: [['Ask about LTP Studio', M + 'LTP%20Studio'], ['Privacy', '../privacy.html#ltp-studio']],
    art: `<div class="mk big"><div class="ttl"><b>Gallery</b><small>2048 × 2048</small></div><div class="grid6" style="padding:10px;border-radius:14px;background:#f2f2f2;outline:1.5px dashed #00000026;outline-offset:-6px">${['Tee', 'Cap', 'Polo', 'Drawstring bag', 'Hoodie', 'Apron'].map(n => `<span style="background:#3b3570;color:#e7e4ff">${n}</span>`).join('')}</div></div>`,
    feats: [
      { lbl: 'Gallery', h: 'Six garments, one click', p: 'A 3×2 gallery at 2048 × 2048, kept inside the crop a profile grid shows. Tee, cap, polo, drawstring bag, hoodie and apron by default, and any slot can be swapped.',
        art: `<div class="mk"><div class="grid6">${['Tee', 'Cap', 'Polo', 'Bag', 'Hoodie', 'Apron'].map((n, i) => `<span style="background:${i === 4 ? 'color-mix(in srgb,var(--c) 30%,var(--card))' : 'var(--card2)'}">${n}</span>`).join('')}</div><p style="font-size:12.5px;color:var(--soft);margin-top:12px">Swap the hoodie for: Tank · Beanie · Tote · Crewneck</p></div>` },
      { lbl: 'Colour', h: 'One colour recolours all', p: 'Pick a colour, type a hex code or choose one of twelve swatches, and every garment changes while its folds and texture stay, even on dark fabric. Two-colour garments get an accent colour too.',
        art: `<div class="mk"><div class="ttl"><b>2 · Apparel colour</b><small>#3B3570</small></div><div style="display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:8px">${['#ffffff', '#111111', '#9a9a9a', '#1d2b53', '#3b3570', '#6d1f2f', '#e8742a', '#c8202f', '#1f4d36', '#3f6d70', '#d8c7a3', '#f0a3b8'].map(h => `<i style="aspect-ratio:1;border-radius:50%;background:${h};${h === '#3b3570' ? 'outline:2px solid var(--ink);outline-offset:2px' : ''}"></i>`).join('')}</div><div style="margin-top:14px;display:grid;gap:4px;font-size:12.5px;color:var(--soft)"><span>1 Design · <b style="color:var(--ink)">2 Apparel colour</b> · 3 Neck label · 4 Layout · 5 Export</span></div></div>` },
      { lbl: 'Place', h: 'Real print sizes, in inches', p: 'Drag the design, use the corner handles or the arrow keys, with a guide that snaps to centre. The print width reads in inches, and the print can bend with the fabric’s folds.',
        art: `<div class="mk"><div class="tabs"><span class="on">Tee</span><span>Polo</span><span>Cap</span><span>Hoodie</span></div><div class="kv"><span>Print width</span><b style="color:var(--ink)">10″</b></div><div class="bar"><i style="--w:66%"></i></div><div class="kv"><span>Bend print with fabric</span><b style="color:var(--c)">On</b></div><div style="margin-top:14px;display:flex;gap:8px;flex-wrap:wrap"><span class="btn o">Center</span><span class="btn o">Reset</span><span class="btn">Download zoomed</span></div></div>` },
    ],
    also: [['Zoom', 'Close-ups', '1440 × 1440 close-ups; pick several and download them as one .zip.'], ['Label', 'Neck label', 'A neck label inside the back of the collar, in an automatic or chosen colour.'], ['Knockout', 'Remove a background', 'Remove a solid background from designs without transparency.'], ['Cords', 'Hoodie drawstrings', 'Drawstrings are drawn over the print, with a shadow.'], ['Layouts', 'Saved layouts', 'Save and load a layout file with the design inside it.'], ['Pixels', 'Pixel-art safe', 'Enlargements stay crisp, and designs are never regenerated by AI.']],
    privacy: ['No server, no account', 'LTP Studio runs on your own machine, even fully offline. Nothing is kept in the browser; settings live only in the layout files you choose to save.'],
    band: ['Ask about LTP Studio', M + 'LTP%20Studio'],
  },
  {
    id: 'factial', name: 'Factial', fam: 'Everyday app', c: '#17a35e', stage: 'build', status: 'In development', plat: ['Web'], word: 'the news.',
    tag: 'How reliable is that news report?',
    short: 'People rate whether a report happened, and happened as reported. Every report earns a Factiality Score.',
    num: ['1–10', 'Factiality Score on every report'],
    one: 'A social network for fact-checking: people rate how reliable a piece of reporting is, never the person who wrote it.',
    h1: 'Rate the reporting, <em>not the reporter.</em>',
    lede: 'Factial is a social network for fact-checking. Share a news report, and readers, journalists and fact-checkers rate how reliable it is. Every report earns a Factiality Score from 1 to 10.',
    ctas: [['Visit factial.net', 'https://www.factial.net'], ['Ask about Factial', M + 'Factial']],
    art: `<div class="mk big"><div class="ttl"><b>News feed</b><div class="tabs"><span class="on">All</span><span>Science</span><span>Climate</span><span>Economy</span></div></div>
${row('CS', 'Coastal flood maps updated for 2030', 'Science · Climate · 214 ratings', score('8.6', '#17a35e'))}
${row('EB', 'Central bank holds rates for a third month', 'Economy · 96 ratings', score('7.4', '#7cc242'))}
${row('HL', 'New study links sleep to memory recall', 'Health · 51 ratings', score('5.8', '#e0a100'))}
${row('VX', 'Viral clip of flooded subway is from 2019', 'Politics · 133 ratings', score('2.4', '#e5484d'))}</div>`,
    feats: [
      { lbl: 'Score', h: 'A score for every report', p: 'Each report, called a Dispatch, gets a Factiality Score from 1 to 10. Fact-checkers count for half of it, journalists for 30% and the public for 20%, and the colour gives the verdict at a glance.',
        art: `<div class="mk">${ring(.86, '8.6', `<b style="font:600 20px var(--disp);color:#17a35e">Highly reliable</b><div style="display:grid;gap:5px;margin-top:12px;font-size:13px;color:var(--soft)"><span><i style="display:inline-block;width:10px;height:10px;border-radius:3px;background:#17a35e;margin-right:8px"></i>8.5 and up · Highly reliable</span><span><i style="display:inline-block;width:10px;height:10px;border-radius:3px;background:#7cc242;margin-right:8px"></i>7 to 8.4 · Reliable</span><span><i style="display:inline-block;width:10px;height:10px;border-radius:3px;background:#e0a100;margin-right:8px"></i>5 to 6.9 · Mixed, needs context</span><span><i style="display:inline-block;width:10px;height:10px;border-radius:3px;background:#f07a3a;margin-right:8px"></i>3 to 4.9 · Questionable</span><span><i style="display:inline-block;width:10px;height:10px;border-radius:3px;background:#e5484d;margin-right:8px"></i>Under 3 · Unreliable</span></div>`)}</div>` },
      { lbl: 'Rate', h: 'Rate with one slider', p: 'Drag along a track from red to emerald with ten stops. Its labels match the ones on every card, and nothing is saved until you press Submit rating. One rating per person, and you can change it later.',
        art: `<div class="mk"><div class="ttl"><b>How reliable is this reporting?</b></div><div style="position:relative;height:12px;border-radius:6px;background:linear-gradient(90deg,#e5484d,#f07a3a,#e0a100,#7cc242,#17a35e);margin:26px 0 14px"><i style="position:absolute;left:72%;top:50%;width:26px;height:26px;margin:-13px 0 0 -13px;border-radius:50%;background:#fff;box-shadow:0 4px 12px #0008"></i></div><div style="display:flex;justify-content:space-between;font-size:11.5px;color:var(--soft);gap:6px"><span>Unreliable</span><span>Questionable</span><span>Mixed</span><span>Reliable</span><span>Highly reliable</span></div><div style="margin-top:22px;display:flex;gap:8px"><span class="btn">Submit rating</span><span class="btn o">Cancel</span></div></div>` },
      { lbl: 'Relay', h: 'Share it with a stance', p: 'Relay someone’s Dispatch and say where you stand, with a comment if you like. Comments and stances never change a score; only ratings do.',
        art: `<div class="mk"><div class="ttl"><b>Relay with a stance</b></div>${row('✓', 'Endorse', 'I believe this reporting is reliable.', '●', 'color:#17a35e')}${row('?', 'Question', 'I have doubts or want others to scrutinize this.', '')}${row('✕', 'Debunk', 'I believe this reporting is false or misleading.', '')}</div>` },
    ],
    also: [['Topics', '22 curated tags', 'Filter the feed by Politics, Science, Health, Climate, Economy, Elections, Europe, the Middle East and more.'], ['Search', 'One search box', 'Search report titles and usernames, with results grouped by kind.'], ['Trending', 'What people relay', 'The top five sources and topics by relays over 90 days, and running counts of reports, relays and ratings.'], ['Tiers', 'Verified journalists and fact-checkers', 'Reviewed by hand and shown as a coloured ring around the person’s picture.'], ['Comments', 'Talk without moving the score', 'Comments with up and down votes, sorted by Top or Newest. They never affect a score.'], ['History', 'Your own record', 'Private Rated and Read tabs and an activity chart. You are never compared with anyone else.']],
    privacy: ['Rated, not tracked', 'An account needs only an email, a username and a password. Your IP address is used only to prevent abuse, never for tracking or advertising, nothing is sold, and your email is never shown publicly.'],
    band: ['Visit factial.net', 'https://www.factial.net'],
  },
];

// each drawing gets a hook so site.css can play a short loop of the app at work (see "live drawings")
module.exports.forEach(a => { a.art = a.art.replace('class="mk big"', `class="mk big live-${a.id}"`); });

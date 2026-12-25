// Basic lessons. Medium and Hard are in lessons-advanced.js. Edit this file to add your own questions.
// Grammar question: ['c', 'sentence with ___', [options], index of the right one]
//                   ['f', 'wrong sentence', 'right sentence', [other right answers]]
// Accent sentence:  *word* = say it louder and longer, | = short pause
// Accent pairs (p): 'right word, same-sounding words > words it is often confused with'
window.LESSONS = {
  grammar: [
    { id: 'first', name: 'Common first mistakes', strict: true,
      rule: 'Check four things in every sentence: a capital letter for I and names, the apostrophe, the verb ending, and spelling.',
      ex: ['i has a meeting on monday', 'I have a meeting on Monday.'],
      q: [
        ['f', 'its very useful for our team', "It's very useful for our team.", [], "It's = it is, so it needs an apostrophe."],
        ['f', 'i dont have any questions', "I don't have any questions.", [], "Write I with a capital letter. Do not = don't."],
        ['f', 'im waiting for there reply', "I'm waiting for their reply.", [], "I'm = I am. Their = belongs to them. There = a place."],
        ['f', 'just tell me how i can join', 'Just tell me how I can join.', [], 'I is always a capital letter, also in the middle of a sentence.'],
        ['f', 'she teach english to beginners', 'She teaches English to beginners.', [], 'She teaches, with -es. Languages like English take a capital letter.'],
        ['f', 'we can meet on friday for 10 minute', 'We can meet on Friday for 10 minutes.', [], 'Days take a capital letter. More than one minute = minutes.']
      ] },
    { id: 'its', name: "It's or its",
      rule: "It's means “it is”. Its means “belongs to it”. Try saying “it is”. If that works, write it's.",
      ex: ['Its a good plan.', "It's a good plan."],
      q: [
        ['c', '___ very important for my job.', ["It's", 'Its'], 0],
        ['c', 'The company changed ___ name.', ["it's", 'its'], 1],
        ['c', '___ a great time to call.', ['Its', "It's"], 1],
        ['f', 'Its easy to use.', "It's easy to use."],
        ['f', "The app saves it's data every night.", 'The app saves its data every night.'],
        ['f', 'I think its a good idea.', "I think it's a good idea."]
      ] },
    { id: 'caps', name: 'Capital I and apostrophes', strict: true,
      rule: "Always write I with a capital letter. Days and names get a capital too. An apostrophe shows missing letters: do not → don't.",
      ex: ['i dont know', "I don't know."],
      q: [
        ['c', 'We ___ ship on Sundays.', ["do'nt", "don't", 'dont'], 1],
        ['f', 'i dont know yet', "I don't know yet."],
        ['c', 'My meeting is on ___.', ['tuesday', 'Tuesday'], 1],
        ['f', 'im planning to call her on monday', "I'm planning to call her on Monday."],
        ['c', "___ ready, and I can't wait.", ["I'm", "i'm", 'Im'], 0],
        ['f', 'they didnt reply so i called again', "They didn't reply, so I called again."]
      ] },
    { id: 'art', name: 'A, an, the',
      rule: 'Use a or an for one thing the listener does not know yet. Use an before a vowel sound. Use the when you both know which one.',
      ex: ['I am engineer.', 'I am an engineer.'],
      q: [
        ['c', 'I have ___ idea for your website.', ['a', 'an', 'no word'], 1],
        ['c', 'She is ___ best seller on our team.', ['a', 'the', 'no word'], 1],
        ['c', 'I work at ___ startup.', ['a', 'an', 'no word'], 0],
        ['f', 'I am engineer.', 'I am an engineer.'],
        ['c', 'He waited ___ hour for the client.', ['a', 'an', 'no word'], 1],
        ['f', 'We sent them email yesterday.', 'We sent them an email yesterday.', ['We sent them the email yesterday.', 'We sent an email to them yesterday.', 'Yesterday we sent them an email.']]
      ] },
    { id: 'now', name: 'I work or I am working',
      rule: 'Use “I work” for habits and facts. Use “I am working” for right now. Know, want, need and like stay simple.',
      ex: ['I am wanting a job.', 'I want a job.'],
      q: [
        ['c', 'Right now I ___ a new website.', ['build', 'am building', 'builds'], 1],
        ['c', 'I ___ emails every morning.', ['write', 'am writing', 'writes'], 0],
        ['f', 'I am knowing the answer.', 'I know the answer.'],
        ['c', 'She ___ more time to decide.', ['is needing', 'need', 'needs'], 2],
        ['f', 'He is wanting a discount.', 'He wants a discount.'],
        ['f', 'Right now we work on it.', 'Right now we are working on it.', ['We are working on it right now.', 'We are working on it now.']]
      ] },
    { id: 'agr', name: 'He wants, they want',
      rule: "With he, she and it, the verb takes -s: she wants. With doesn't, the verb has no -s: she doesn't want.",
      ex: ["She don't agree.", "She doesn't agree."],
      q: [
        ['c', 'My manager ___ with me.', ['agree', 'agrees', 'is agree'], 1],
        ['c', 'The prices ___ too high.', ['are', 'is', 'be'], 0],
        ['f', "She don't like long meetings.", "She doesn't like long meetings."],
        ['c', 'Everyone ___ the plan.', ['like', 'likes', 'liking'], 1],
        ['f', 'He have two offers.', 'He has two offers.', ['He has got two offers.']],
        ['f', 'The customer want a refund.', 'The customer wants a refund.', ['The customers want a refund.']]
      ] },
    { id: 'past', name: 'Finished past',
      rule: 'For a finished time like yesterday or last year, use the past: I met, I sold. After did, use the normal verb: did you send.',
      ex: ["I didn't went.", "I didn't go."],
      q: [
        ['c', 'I ___ her yesterday.', ['meet', 'have met', 'met'], 2],
        ['c', 'Did you ___ the email?', ['send', 'sent', 'sended'], 0],
        ['f', "I didn't went to the office.", "I didn't go to the office."],
        ['c', 'We ___ our target last month.', ['have hit', 'hit', 'hitted'], 1],
        ['f', 'Last year I am working in sales.', 'Last year I worked in sales.', ['Last year I was working in sales.', 'I worked in sales last year.', 'I was working in sales last year.']],
        ['f', 'She selled ten units last week.', 'She sold ten units last week.', ['Last week she sold ten units.']]
      ] },
    { id: 'perf', name: 'I have worked here for…',
      rule: 'Use have + done when something started before and is still true. For + length of time. Since + starting point.',
      ex: ['I work here since 2023.', 'I have worked here since 2023.'],
      q: [
        ['c', 'I ___ here since 2023.', ['work', 'am working', 'have worked'], 2],
        ['c', 'I have known him ___ five years.', ['for', 'since', 'from'], 0],
        ['c', '___ you ever given a pitch?', ['Did', 'Have', 'Are'], 1],
        ['f', 'I am living here since two years.', 'I have lived here for two years.', ['I have been living here for two years.']],
        ['f', 'I have seen him yesterday.', 'I saw him yesterday.'],
        ['f', 'I work here since January.', 'I have worked here since January.', ['I have been working here since January.']]
      ] },
    { id: 'prep', name: 'In, on, at, about',
      rule: 'At a clock time, on a day, in a month or year. Say “discuss the price”, never “discuss about”.',
      ex: ['We discussed about it.', 'We discussed it.'],
      q: [
        ['c', 'The call is ___ 4 p.m.', ['in', 'on', 'at'], 2],
        ['c', "Let's meet ___ Friday.", ['on', 'in', 'at'], 0],
        ['f', 'We need to discuss about the price.', 'We need to discuss the price.', ['We need to talk about the price.']],
        ['c', 'I am good ___ solving problems.', ['in', 'at', 'on'], 1],
        ['f', 'I am interested for this job.', 'I am interested in this job.'],
        ['f', 'It depends of the budget.', 'It depends on the budget.']
      ] },
    { id: 'ask', name: 'Asking questions',
      rule: 'Question word + do/does/is/are + person + verb. After “Can you tell me”, use normal order: where the office is.',
      ex: ['What you do?', 'What do you do?'],
      q: [
        ['c', 'Where ___ work?', ['you', 'do you', 'are you'], 1],
        ['c', 'How long ___ it take?', ['is', 'do', 'does'], 2],
        ['f', 'What you do for work?', 'What do you do for work?'],
        ['c', 'What ___ your budget?', ['is', 'does', 'are'], 0],
        ['f', 'Why you are leaving your job?', 'Why are you leaving your job?'],
        ['f', 'Can you tell me where is the office?', 'Can you tell me where the office is?']
      ] },
    { id: 'pol', name: 'Polite requests',
      rule: 'After can, could, should, would and must, use the plain verb with no “to”. “Could you” and “I would like to” sound polite.',
      ex: ['You must to sign.', 'You must sign.'],
      q: [
        ['c', '___ you send me the file, please?', ['Could', 'Must', 'Should to'], 0],
        ['c', 'You should ___ a follow-up email.', ['to send', 'send', 'sending'], 1],
        ['f', 'Can you to help me?', 'Can you help me?', ['Could you help me?']],
        ['c', 'I ___ like to schedule a call.', ['will', 'am', 'would'], 2],
        ['f', 'I would like know the price.', 'I would like to know the price.'],
        ['f', 'You must to sign here.', 'You must sign here.', ['You have to sign here.', 'You need to sign here.']]
      ] },
    { id: 'cnt', name: 'Much, many, advice',
      rule: 'Information, advice, feedback, work, money and equipment never take -s. Use much with them. Use many with things you can count.',
      ex: ['many informations', 'a lot of information'],
      q: [
        ['c', 'Thanks for the ___.', ['feedbacks', 'feedback'], 1],
        ['c', "We don't have ___ time.", ['much', 'many'], 0],
        ['f', 'She gave me good advices.', 'She gave me good advice.', ['She gave me some good advice.']],
        ['c', 'How ___ customers do you have?', ['much', 'many'], 1],
        ['f', 'I need more informations.', 'I need more information.', ['I need some more information.']],
        ['f', 'There are less people today.', 'There are fewer people today.']
      ] },
    { id: 'pair', name: 'Make, do, say, tell',
      rule: 'Make a decision, make a mistake, do the work, do a favour. Tell a person. Say some words. Explain it to me.',
      ex: ['I did a mistake.', 'I made a mistake.'],
      q: [
        ['c', 'We need to ___ a decision.', ['do', 'make', 'say'], 1],
        ['c', 'Can you ___ me a favour?', ['do', 'make', 'give'], 0],
        ['f', 'He said me the truth.', 'He told me the truth.'],
        ['c', 'She ___ me the price.', ['said', 'spoke', 'told'], 2],
        ['f', 'I did a mistake.', 'I made a mistake.'],
        ['f', 'Please explain me the plan.', 'Please explain the plan to me.', ['Please explain the plan.']]
      ] },
    { id: 'if', name: 'If and when',
      rule: 'After if or when, use the present, even for the future. Put will in the other half: If it rains, we will meet online.',
      ex: ['If it will rain…', 'If it rains…'],
      q: [
        ['c', 'If they ___, we will start on Monday.', ['will agree', 'agree', 'agreed'], 1],
        ['c', 'If I were you, I ___ call them.', ['will', 'am', 'would'], 2],
        ['f', 'If it will rain, we will meet online.', 'If it rains, we will meet online.', ['We will meet online if it rains.']],
        ['c', "I'll call you when I ___ home.", ['get', 'will get', 'got'], 0],
        ['f', 'I will send it when I will finish.', 'I will send it when I finish.', ['I will send it when I have finished.', 'I will send it when I am finished.', 'When I finish, I will send it.']],
        ['f', 'If you will buy today, you save 10%.', 'If you buy today, you save 10%.', ['If you buy today, you will save 10%.']]
      ] },
    { id: 'cmp', name: 'Better, faster, most',
      rule: 'Short words: faster, the fastest. Long words: more popular, the most popular. Never use both together.',
      ex: ['more cheaper', 'cheaper'],
      q: [
        ['c', 'Our service is ___ than theirs.', ['more faster', 'faster', 'more fast'], 1],
        ['c', 'This is the ___ plan.', ['popularest', 'more popular', 'most popular'], 2],
        ['f', 'This phone is more cheaper.', 'This phone is cheaper.'],
        ['c', 'My English is ___ than last year.', ['better', 'more better', 'gooder'], 0],
        ['f', 'She is more taller than me.', 'She is taller than me.', ['She is taller than I am.']],
        ['f', 'It is the most easiest way.', 'It is the easiest way.']
      ] }
  ],

  accent: [
    { id: 'th', name: 'TH', tip: 'Put the tip of your tongue between your teeth and blow air. Do not say T, D or S.',
      p: ['think > sink tink zinc', 'three > tree free', 'thank > tank sank', 'path > pass part pat', 'they > day', 'thought > taught sought tot'],
      s: ['*Thank* you for your *time* today.', 'I *think* | we can *both* win.', 'There are *three* things | that *matter* most.', 'They *thought* about it | for a *month*.', 'This is *worth* more | than the *other* one.'] },
    { id: 'vw', name: 'V and W', tip: 'V: top teeth touch your bottom lip, and it buzzes. W: make your lips round, and your teeth touch nothing.',
      p: ['vest > west', 'very > wary', 'vine > wine', 'west > vest', 'wheel we\'ll > veal', 'while > vile'],
      s: ['We have a *very* good *offer*.', 'The *video* went live | last *Wednesday*.', 'What *value* | do we *give*?', 'I *want* to *invite* you | to *visit* us.', 'Our *vision* is *simple* | and worth *following*.'] },
    { id: 'ie', name: 'Sheet and sit', tip: 'Long EE (leave, sheet): smile and hold the sound. Short I (live, sit): relax your mouth and make it short.',
      p: ['sheep > ship', 'live > leave', 'feel > fill', 'sit > seat', 'reach > rich', 'team > tim'],
      s: ['Please *leave* the *list* | on the *seat*.', 'We *need* to *fix* this | this *week*.', 'I *feel* this *will* work.', 'Each *team* hit its *target*.', 'Keep it *simple* | and *easy* to *read*.'] },
    { id: 'rl', name: 'R and L', tip: 'R: pull your tongue back so it touches nothing. L: the tip of your tongue touches just behind your top teeth.',
      p: ['right write > light', 'load > road rode', 'glass > grass', 'correct > collect', 'pray prey > play', 'lead > read reed'],
      s: ['I *really* like | your *reply*.', "Let's *review* the *results* | *later*.", 'The *price* is *right* | for a *long* time.', 'We *rely* on | *loyal* clients.', '*Clear* words *create* | *real* trust.'] },
    { id: 'pf', name: 'P, B and F', tip: 'P: close your lips, then let out a puff of air. B: same lips, but use your voice. F: top teeth on your lip, and air flows.',
      p: ['pan > fan ban', 'coffee > copy', 'pack > back', 'full > pull bull', 'park > bark', 'fast > past passed'],
      s: ['The *first* step | is a *free* *profile*.', '*People* buy | from *people*.', 'We *prepared* a *brief* | for the *project*.', '*Before* we *finish*, | *any* feedback?', 'This *product* *pays* | for *itself*.'] },
    { id: 'sz', name: 'S, SH and Z', tip: 'S is a sharp hiss. SH is softer, with round lips. Z is a hiss with your voice on, like a bee.',
      p: ['she > see sea', 'ship > sip', 'prize > price', 'sheet > seat', 'ice > eyes', 'shoes > sues choose'],
      s: ['She *sells* the *best* | *shoes* in the city.', 'We *should* *share* | this *session*.', 'His *prices* | are *easy* to see.', 'The *solution* | is *surprisingly* *short*.', '*Is* this *seat* | *yours*?'] },
    { id: 'end', name: 'Word endings', tip: 'Say the last sound of every word: worked ends in T, called ends in D. A missing ending sounds like a grammar mistake.',
      p: ['worked > work', 'called > call', 'asked > ask', 'costs > cost', 'moved > move', 'clients > client'],
      s: ['I *worked* | and *learned* a lot.', 'She *asked* | for the *costs*.', 'We *helped* ten *clients* | last month.', 'He *missed* | two *calls*.', 'They *closed* | and *signed* the deal.'] },
    { id: 'str', name: 'Loud syllables', tip: 'In long words, one part is louder: MARketing, STRAtegy, oppor-TU-nity, COMfortable, pre-SENT (to show).',
      s: ['Let me *present* | our *project*.', 'I *manage* | the *marketing* budget.', "It's a great *opportunity* | for *both* of us.", 'Our *strategy* | is *different*.', "I'm *comfortable* | with the *schedule*."] },
    { id: 'calm', name: 'Calm and confident', tip: 'Stop for one second at each line. Let your voice go down at the end. Slower sounds more confident.',
      s: ["Here's what I *recommend*. | Start *small*.", "That's a *fair* question. | Let me *explain*.", "I'm not the *cheapest*. | I'm the *safest* choice.", 'Give me *two* minutes. | I will make it *worth* it.', 'I *hear* you. | Let us *solve* it *together*.'] }
  ],

  goals: [
    { id: 'interview', name: 'Job interview', who: 'a friendly job interviewer' },
    { id: 'sales', name: 'Sales', who: 'a busy customer who is not sure yet' },
    { id: 'pitch', name: 'Pitch', who: 'an investor who asks short, direct questions' },
    { id: 'marketing', name: 'Marketing', who: 'a marketing manager who wants clear ideas' },
    { id: 'aura', name: 'Confidence', who: 'a person you have just met at a business event' }
  ],

  speaking: [
    { g: 'interview', q: 'Tell me about yourself.', h: ['I work as…', 'Recently, I…', "Now I'm looking for…"], a: "I build websites for small businesses. Recently, I helped a local shop get more online orders. Now I'm looking for a team where I can grow in sales and marketing." },
    { g: 'interview', q: 'What is your biggest strength?', h: ["I'm good at…", 'For example…', 'That helped us…'], a: 'I learn fast, and I finish what I start. In my last project, I learned a new tool in one week and finished two days early. I bring that focus to every job.' },
    { g: 'interview', q: 'Tell me about a mistake you made.', h: ['Once, I…', 'I fixed it by…', 'Now I always…'], a: 'I once sent a client the wrong price. I called them within the hour, explained it and fixed it. Now I check every quote twice before I send it.' },
    { g: 'interview', q: 'Why should we hire you?', h: ['You need someone who…', 'I have done…', 'I will help you…'], a: "You need someone who can sell and also build. I can do both. I'll talk to your customers, find out what they need, and help the team deliver it." },
    { g: 'interview', q: 'Where do you see yourself in three years?', h: ['First, I want to…', 'Then, I would like to…', 'In three years…'], a: 'First, I want to learn this business well and hit my targets. Then, I would like to train new people. In three years, I want to lead a small team.' },
    { g: 'sales', q: "A customer says, “It's too expensive.” What do you say?", h: ['I understand.', 'What are you comparing it with?', 'It pays for itself when…'], a: 'I understand. Price matters. Can I ask what you are comparing it with? If this saves you five hours a week, it can pay for itself quickly.' },
    { g: 'sales', q: 'Start a phone call with someone who does not know you.', h: ['Hi, this is…', "I'll be quick.", 'Is that something you…?'], a: "Hi, this is Sam. I know you weren't expecting my call, so I'll be quick. I help small shops get more online orders. Is that something you're working on right now?" },
    { g: 'sales', q: "A customer says, “I'll think about it.” What do you say?", h: ['Of course.', "What's the main thing…?", 'If I can answer that now…'], a: "Of course, it's a big decision. What's the main thing you'd like to think about? If I can answer it now, I'll save you some time." },
    { g: 'sales', q: 'Ask a happy customer to introduce you to someone.', h: ["I'm glad that…", 'Do you know anyone who…?', 'Could you introduce me?'], a: "I'm glad the new site is working well for you. Do you know anyone else who has the same problem? If so, could you introduce us by email?" },
    { g: 'sales', q: 'Close the deal at the end of a good meeting.', h: ['It sounds like…', 'The next step is…', 'Does that work for you?'], a: "It sounds like this solves your main problem. The next step is simple. I'll send the agreement today, and we can start on Monday. Does that work for you?" },
    { g: 'pitch', q: 'Explain your idea in 30 seconds.', h: ['We help…', 'Today, they…', 'With our app, they…'], a: 'We help busy people learn business English. Today, most apps give everyone the same lessons. Our app listens to you, finds your own mistakes, and turns them into ten minutes of practice a day.' },
    { g: 'pitch', q: 'What problem do you solve?', h: ['Many people…', 'This costs them…', 'We fix this by…'], a: 'Many skilled people lose jobs and customers because they cannot explain their ideas in English. They know the work, but they freeze when they speak. We fix this with short daily speaking practice.' },
    { g: 'pitch', q: 'Why is now the right time for your idea?', h: ['Until recently…', 'Now…', 'That means…'], a: 'Until recently, you needed a teacher to correct your speaking. Now software can listen and give clear feedback in seconds. That means good practice can cost much less.' },
    { g: 'pitch', q: 'An investor asks, “Why are you the right person to do this?”', h: ['I have this problem myself.', 'I have already…', "I won't stop until…"], a: "I have this problem myself, so I know how it feels. I have already built the first version, and I use it every day. I'll keep improving it until it works for people like me." },
    { g: 'pitch', q: 'End your pitch. Ask for exactly what you want.', h: ['We are looking for…', 'We will use it to…', 'Can we…?'], a: 'We are looking for ten companies to test this with their teams. It takes ten minutes a day for one month. Can we set up a short call this week to plan it?' },
    { g: 'marketing', q: 'Describe a product you love, so that I want to buy it.', h: ['Before I had it…', 'Now I…', 'The best part is…'], a: 'Before I had these headphones, I could never focus at home. Now I put them on, and the noise is gone. The best part is the battery. I charge it once a week.' },
    { g: 'marketing', q: 'Say a strong first line for a short video ad.', h: ['Stop…', 'What if you could…?', 'Most people…'], a: 'Most people practise English for years and still feel nervous on a call. What if ten minutes a day could change that? Here is how it works.' },
    { g: 'marketing', q: 'Who is your ideal customer? Describe one person.', h: ['She is…', 'Every day, she…', 'What she really wants is…'], a: 'She owns a small clothing shop. Every day, she answers messages, packs orders and posts photos by herself. What she really wants is more sales without more work.' },
    { g: 'marketing', q: 'Tell a short customer story: before, after, and how.', h: ['Before…', 'After…', 'The difference was…'], a: 'Before, he spent two hours a day answering the same questions. After, he spent twenty minutes. The difference was one clear page that answered everything.' },
    { g: 'marketing', q: 'Announce a new offer to your customers.', h: ['Starting today…', 'You get…', 'It ends on…'], a: 'Starting today, you get your first month free when you join for a year. You keep every feature. The offer ends on Sunday night, so join this week.' },
    { g: 'aura', q: 'Introduce yourself to someone at an event.', h: ["Hi, I'm…", 'I help…', 'What brings you here?'], a: "Hi, I'm Sam. I help small businesses sell more online. I'm here to meet people who are building something new. What brings you here?" },
    { g: 'aura', q: 'Someone in a meeting is wrong. Disagree politely.', h: ['I see your point.', 'I see it differently.', 'What if we…?'], a: 'I see your point about speed. I see it a little differently. If we launch now, support will be hard. What if we test with ten customers first?' },
    { g: 'aura', q: 'Your boss gives you extra work and you are full. Say no politely.', h: ['Thanks for thinking of me.', 'Right now I am…', 'I can do it by…'], a: 'Thanks for thinking of me. Right now I am finishing the client report, and it needs my full attention. I can start this on Thursday. Does that work?' },
    { g: 'aura', q: 'Tell a short story about a hard day.', h: ['Last week…', 'I felt…', 'In the end…'], a: 'Last week, our site stopped working one hour before a launch. I felt stressed, but I stayed calm and called the team. In the end, we fixed it with five minutes to go.' },
    { g: 'aura', q: 'Give someone an honest compliment about their work.', h: ['I really liked how you…', 'It helped me…', 'How did you…?'], a: 'I really liked how you explained the numbers today. It helped me understand the plan quickly. How did you prepare for it?' }
  ],

  typing: [
    { id: 'home', name: 'Home row', note: 'Rest your fingers on A S D F and J K L', w: 'ask sad fall dad glass flask add all half lads shall flash salad had gas lash hall alfalfa dash gaff jag sash fad'.split(' ') },
    { id: 'top', name: 'Top row', note: 'Reach up, then come back to the home row', w: 'we you your type write quiet power report quote tree trust reply further they there week people require purpose outside support high'.split(' ') },
    { id: 'low', name: 'Bottom row', note: 'Reach down, then come back to the home row', w: 'move name client zone next cabin brand box value invoice market combine number visit exam become main magazine volume mix been change'.split(' ') },
    { id: 'com', name: 'Common words', note: 'The words you will type every day', w: 'the and you that have with this from they will would there their what about which when make can time just know people into good some could than other work first well way even because any these give most'.split(' ') },
    { id: 'cap', name: 'Capitals and names', note: 'Use the Shift key on the opposite side', s: ['I met Anna and David in London on Monday.', 'Please send it to Maria before Friday.', 'My first meeting with Google is in March.', 'Are you free on Tuesday or Wednesday?', 'I think English will help me in Sales and Marketing.'] },
    { id: 'num', name: 'Numbers and symbols', note: 'Reach for the top line without looking', s: ['The price is $25 for 3 months, or $80 a year.', 'Sales grew 40% in 2025, from 1,200 to 1,680.', 'Call me at 10:30 or after 4 p.m.', 'Save 15% when you buy 2 or more.', 'We have 7 offers, 12 clients and 1 big goal.'] },
    { id: 'biz', name: 'Business sentences', note: 'Learn useful sentences while you type', s: ['Thank you for your time today. I will send the details this afternoon.', 'Could we schedule a short call this week to discuss the next steps?', 'I understand your concern, and I would like to help you fix it.', 'We help small businesses save time and win more customers.', "I'm following up on my last email. Do you have any questions?", 'Based on what you told me, I recommend the basic plan.', 'I learn quickly, I work hard, and I finish what I start.', "Let me explain how it works, and then I'll answer your questions.", 'It was great to meet you. I look forward to working together.', 'What is the biggest problem your team has right now?'] },
    { id: 'own', name: 'Your corrected sentences', note: 'Type the right version, so your fingers remember it', s: [] }
  ]
}

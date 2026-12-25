// Medium (l: 2) and Hard (l: 3) lessons. Same format as lessons.js.
{
  const L = window.LESSONS
  L.grammar.forEach(t => t.l = 1)
  L.speaking.forEach(x => x.l = 1)

  L.grammar.push(
    // ---------- Medium ----------
    { id: 'had', l: 2, name: 'Had done: the earlier past',
      rule: 'When you talk about two past events, use had + done for the one that happened first.',
      ex: ['I was tired because I have worked all night.', 'I was tired because I had worked all night.'],
      q: [
        ['c', 'When I arrived, the meeting ___.', ['has already started', 'had already started', 'already starts'], 1],
        ['c', 'She ___ the contract before the client called.', ['had signed', 'has signed', 'signs'], 0],
        ['f', "I didn't recognise him because he has changed a lot.", "I didn't recognise him because he had changed a lot.", ["I didn't recognize him because he had changed a lot."]],
        ['c', 'We were late because we ___ the train.', ['have missed', 'miss', 'had missed'], 2],
        ['f', 'By the time we launched, our rival has taken the market.', 'By the time we launched, our rival had taken the market.', ['By the time we launched, our rival had already taken the market.']],
        ['f', 'He was nervous because he has never given a pitch before.', 'He was nervous because he had never given a pitch before.']
      ] },
    { id: 'pas', l: 2, name: 'It was built, it is sent',
      rule: 'Use be + done when the result matters more than the person: The report is sent. The app was built.',
      ex: ['The email was wrote.', 'The email was written.'],
      q: [
        ['c', 'The report ___ every Friday.', ['sends', 'is sent', 'is sending'], 1],
        ['c', 'The new office ___ next month.', ['will be opened', 'will opened', 'will be open it'], 0],
        ['f', 'The email was wrote by our manager.', 'The email was written by our manager.'],
        ['c', 'All prices ___ last year.', ['were raised', 'was raised', 'are raise'], 0],
        ['f', 'This app was build in two weeks.', 'This app was built in two weeks.'],
        ['f', 'My payment is not received yet.', 'My payment has not been received yet.', ['My payment has not been received.', 'My payment was not received yet.', "My payment hasn't been received yet."]]
      ] },
    { id: 'rel', l: 2, name: 'Who, which, that, whose',
      rule: 'Who for people, which or that for things, whose for “belongs to”. Do not repeat the person or thing with he or it.',
      ex: ['The tool which it saves time', 'The tool which saves time'],
      q: [
        ['c', 'I met a founder ___ company grew very fast.', ['who', 'which', 'whose'], 2],
        ['c', 'We need a tool ___ saves time.', ['what', 'that', 'who'], 1],
        ['f', 'The man which runs the shop is friendly.', 'The man who runs the shop is friendly.', ['The man that runs the shop is friendly.']],
        ['c', 'The client ___ called yesterday wants a demo.', ['who', 'which', 'whose'], 0],
        ['f', 'This is the product which it sells the most.', 'This is the product which sells the most.', ['This is the product that sells the most.']],
        ['f', 'Everything what he said was true.', 'Everything he said was true.', ['Everything that he said was true.']]
      ] },
    { id: 'ing', l: 2, name: 'To do or doing',
      rule: 'Doing: after enjoy, avoid, suggest, finish, and after words like for, at, about. To do: after want, decide, hope, agree.',
      ex: ['I look forward to meet you.', 'I look forward to meeting you.'],
      q: [
        ['c', 'We decided ___ the price.', ['lowering', 'lower', 'to lower'], 2],
        ['c', 'I enjoy ___ with clients.', ['to work', 'working', 'work'], 1],
        ['f', 'I suggest to start small.', 'I suggest starting small.', ['I suggest that we start small.', 'I suggest we start small.', 'I suggest that you start small.', 'I suggest you start small.']],
        ['c', 'She is good at ___ problems.', ['solving', 'solve', 'to solve'], 0],
        ['f', 'Thank you for give me this chance.', 'Thank you for giving me this chance.'],
        ['f', 'I look forward to meet you.', 'I look forward to meeting you.', ['I am looking forward to meeting you.']]
      ] },
    { id: 'if2', l: 2, name: 'If I had, I would',
      rule: 'For something not real now, use the past after if and would in the other half: If we had more time, we would test it.',
      ex: ['If I would know, I would tell you.', 'If I knew, I would tell you.'],
      q: [
        ['c', 'If we ___ more budget, we would hire two people.', ['have', 'had', 'would have'], 1],
        ['c', 'What ___ you do if a client said no?', ['would', 'will', 'do'], 0],
        ['f', 'If I would know the answer, I would tell you.', 'If I knew the answer, I would tell you.', ['I would tell you if I knew the answer.']],
        ['c', 'I would accept the offer if it ___ better.', ['is', 'would be', 'were'], 2],
        ['f', 'If she had more time, she will join us.', 'If she had more time, she would join us.', ['If she has more time, she will join us.']],
        ['f', 'What would happen if we will double the price?', 'What would happen if we doubled the price?', ['What will happen if we double the price?', 'What would happen if we double the price?']]
      ] },
    { id: 'link', l: 2, name: 'Although, despite, because of',
      rule: 'Although and because + a full sentence. Despite and because of + a thing. Never use although and but together.',
      ex: ['Despite of the rain', 'Despite the rain'],
      q: [
        ['c', '___ the high price, people buy it.', ['Although', 'Because', 'Despite'], 2],
        ['c', 'We were late ___ the traffic.', ['because of', 'because', 'although'], 0],
        ['f', 'Although it is small, but it works well.', 'Although it is small, it works well.', ['It is small, but it works well.']],
        ['c', '___ it was expensive, we bought it.', ['Despite', 'Although', 'Because of'], 1],
        ['f', 'Despite of the rain, we had many visitors.', 'Despite the rain, we had many visitors.', ['In spite of the rain, we had many visitors.', 'We had many visitors despite the rain.']],
        ['f', 'Because of we were busy, we missed the call.', 'Because we were busy, we missed the call.', ['We missed the call because we were busy.']]
      ] },
    { id: 'phr', l: 2, name: 'Work phrasal verbs',
      rule: 'Follow up = contact again. Set up = arrange. Turn down = say no. Look into = check. With me or it, put the word in the middle: pick me up.',
      ex: ['Can you pick up me?', 'Can you pick me up?'],
      q: [
        ['c', "I'll ___ with you next week.", ['follow on', 'follow up', 'follow in'], 1],
        ['c', 'They ___ our offer because the price was too high.', ['turned down', 'turned up', 'turned in'], 0],
        ['f', 'Can you pick up me at six?', 'Can you pick me up at six?'],
        ['c', "We'll ___ the problem and call you back.", ['look after', 'look up to', 'look into'], 2],
        ['c', 'Could you ___ a call with the new client?', ['set up', 'set off', 'set out'], 0],
        ['f', 'I got the file, but I forgot to send back it.', 'I got the file, but I forgot to send it back.']
      ] },
    { id: 'tone', l: 2, name: 'Professional requests',
      rule: 'Say “I want you to call”, “wait for a reply”, “reply to me”, “would you mind sending”. Soften bad news with “I\'m afraid”.',
      ex: ['I want that you call me.', 'I want you to call me.'],
      q: [
        ['c', 'Would you mind ___ the file again?', ['to send', 'send', 'sending'], 2],
        ['c', "I'm afraid we ___ meet that date.", ["can't", "don't can", 'not can'], 0],
        ['f', 'I want that you call me back.', 'I want you to call me back.', ['I would like you to call me back.']],
        ['c', '___ I ask what your budget is?', ['Do', 'May', 'Would'], 1],
        ['f', 'I am waiting your reply.', 'I am waiting for your reply.'],
        ['f', 'Please reply me by Friday.', 'Please reply to me by Friday.', ['Please reply by Friday.']]
      ] },
    // ---------- Hard ----------
    { id: 'if3', l: 3, name: 'If we had known',
      rule: 'For a past you cannot change: if + had done, would have done. Never put would after if.',
      ex: ['If I would have known, I would have come.', 'If I had known, I would have come.'],
      q: [
        ['c', 'If we ___ earlier, we would have won the deal.', ['would have started', 'had started', 'have started'], 1],
        ['c', 'I would have called if I ___ your number.', ['had had', 'have had', 'would have'], 0],
        ['f', 'If I would have known, I would have helped.', 'If I had known, I would have helped.', ['Had I known, I would have helped.', 'I would have helped if I had known.']],
        ['c', 'She ___ the job if she had prepared.', ['would get', 'will have got', 'would have got'], 2],
        ['f', 'If they had asked, we would lowered the price.', 'If they had asked, we would have lowered the price.'],
        ['f', 'We could won if we had moved faster.', 'We could have won if we had moved faster.', ['If we had moved faster, we could have won.']]
      ] },
    { id: 'inv', l: 3, name: 'Not only does it save…',
      rule: 'When a sentence starts with never, rarely, only then or not only, put the helper before the person: Never have I seen.',
      ex: ['Never I have seen this.', 'Never have I seen this.'],
      q: [
        ['c', 'Not only ___ time, but it also cuts costs.', ['it saves', 'does it save', 'it does save'], 1],
        ['c', 'Rarely ___ such a strong pitch.', ['have I heard', 'I have heard', 'I heard'], 0],
        ['f', 'Never I have seen such fast growth.', 'Never have I seen such fast growth.', ['I have never seen such fast growth.']],
        ['c', 'Under no circumstances ___ your password.', ['you should share', 'you share', 'should you share'], 2],
        ['f', 'Only then we understood the problem.', 'Only then did we understand the problem.'],
        ['f', 'No sooner we had launched than the orders came in.', 'No sooner had we launched than the orders came in.']
      ] },
    { id: 'part', l: 3, name: 'Having finished the report…',
      rule: 'Having done = after doing. The person who did it must come right after the comma: Having read it, I called her.',
      ex: ['Have read it, I called her.', 'Having read it, I called her.'],
      q: [
        ['c', '___ the report, she sent it to the board.', ['Have finished', 'Having finished', 'Being finish'], 1],
        ['c', '___ by the results, the investor asked for a call.', ['Impressing', 'Having impressed', 'Impressed'], 2],
        ['f', 'Been new to the city, I asked for help.', 'Being new to the city, I asked for help.'],
        ['c', 'Walking into the room, ___.', ['I noticed the screen', 'the screen surprised me', 'the screen was noticed'], 0],
        ['f', 'Have worked in sales for years, I know what buyers want.', 'Having worked in sales for years, I know what buyers want.'],
        ['f', 'Not know the answer, he asked his manager.', 'Not knowing the answer, he asked his manager.']
      ] },
    { id: 'mod3', l: 3, name: 'Should have, must have',
      rule: 'Should have done = it was right, but it did not happen. Must have done = I am almost sure. Might have done = maybe.',
      ex: ['You should told me.', 'You should have told me.'],
      q: [
        ['c', 'The lights are off. They ___ gone home.', ['should have', 'must have', 'must'], 1],
        ['c', "We ___ tested it first. Now it's broken.", ['should have', 'must have', 'can have'], 0],
        ['f', 'You should told me earlier.', 'You should have told me earlier.'],
        ['c', "I'm not sure, but she ___ missed the email.", ['must', 'should', 'might have'], 2],
        ['f', 'He must forgot the meeting.', 'He must have forgotten the meeting.', ['He must have forgot the meeting.']],
        ['f', "They can't had seen the offer.", "They can't have seen the offer."]
      ] },
    { id: 'col', l: 3, name: 'Words that go together',
      rule: 'Meet a deadline, reach an agreement, raise money, have an impact, take a step. Prices rise, but people raise prices.',
      ex: ['do a big impact', 'have a big impact'],
      q: [
        ['c', 'We need to ___ the deadline.', ['reach', 'meet', 'do'], 1],
        ['c', 'They ___ two million in funding.', ['rose', 'grew', 'raised'], 2],
        ['f', 'This will do a big impact on sales.', 'This will have a big impact on sales.', ['This will make a big impact on sales.']],
        ['c', 'The price has ___ by ten percent.', ['risen', 'raised', 'rose'], 0],
        ['c', 'We finally ___ an agreement.', ['arrived', 'reached', 'got to'], 1],
        ['f', 'We must do a step back and look at the plan.', 'We must take a step back and look at the plan.']
      ] },
    { id: 'conf', l: 3, name: 'Affect or effect',
      rule: 'Affect is the action, effect is the result. Advise is the action, advice is the thing. Lose is not win, loose is not tight.',
      ex: ['It will effect sales.', 'It will affect sales.'],
      q: [
        ['c', 'How will this ___ our sales?', ['effect', 'affect'], 1],
        ['c', 'The new price had a strong ___ on demand.', ['effect', 'affect'], 0],
        ['f', "We can't afford to loose this client.", "We can't afford to lose this client."],
        ['c', 'This car is very ___. It uses little fuel.', ['economic', 'economical'], 1],
        ['f', 'Could you advice me on the price?', 'Could you advise me on the price?'],
        ['c', 'Please ___ that the data is correct.', ['ensure', 'assure', 'insure'], 0]
      ] },
    { id: 'abs', l: 3, name: 'Trust, honesty, most clients',
      rule: 'No “the” for general ideas: Trust takes time. Use “the” when you say which one: the trust of our clients. Say most clients or most of our clients.',
      ex: ['The honesty is important.', 'Honesty is important.'],
      q: [
        ['c', 'In business, ___ is everything.', ['the trust', 'trust', 'a trust'], 1],
        ['c', 'We want to win ___ of our clients.', ['the trust', 'trust', 'a trust'], 0],
        ['f', 'The honesty is important in the sales.', 'Honesty is important in sales.'],
        ['c', '___ people prefer a short email.', ['Most of', 'The most', 'Most'], 2],
        ['f', 'The most of our clients stay with us.', 'Most of our clients stay with us.'],
        ['f', 'She gave us a useful information.', 'She gave us useful information.', ['She gave us some useful information.', 'She gave us a useful piece of information.']]
      ] },
    { id: 'what', l: 3, name: 'What we need is…',
      rule: 'To make a point strong: What we need is time. It was the price that stopped them. Say “the reason is that”, not “because”.',
      ex: ['What he said it was true.', 'What he said was true.'],
      q: [
        ['c', 'What we need ___ more time.', ['are', 'is', 'it is'], 1],
        ['c', 'It was the price ___ stopped them.', ['that', 'what', 'who'], 0],
        ['f', 'What he said it was true.', 'What he said was true.'],
        ['c', 'What ___ most is how fast we reply.', ['matter', 'is matter', 'matters'], 2],
        ['f', 'The reason is because we lack time.', 'The reason is that we lack time.'],
        ['f', 'It was our support team who they fixed it.', 'It was our support team who fixed it.', ['It was our support team that fixed it.']]
      ] }
  )

  // Longer accent sentences for Medium and Hard
  const more = {
    th: ['My *brother* and I | *thought* the *weather* was better | on *Thursday*.', '*Nothing* is worth more | than the *truth* | in the *long* run.', 'The *third* method | is *smoother* | than the *other* three.'],
    vw: ['We were *very* worried | that the *wave* of visitors | would *overwhelm* us.', '*Every* weekend, | we *review* the *whole* service.', 'The *value* we offer | is *wider* | than the *average* vendor.'],
    ie: ['If we *reach* the *limit*, | the *system* | will *keep* the list.', 'These *fifteen* teams | will *finish* | by the *end* of the week.', 'It *seems* simple, | but it *really* is | a *deep* issue.'],
    rl: ['The *regional* leader | *clearly* explained | the *rules*.', '*Larger* retailers | *rarely* lower | their *regular* prices.', 'Our *results* | were *really* remarkable | this *quarter*.'],
    pf: ['Our *profit* depends | on *people* who pay | for *performance*.', '*Perhaps* the *problem* | is *bigger* | than the *budget*.', '*Five* of our partners | *prefer* | a *fixed* price.'],
    sz: ['She *suggested* | a *shorter* session | because the *schedule* was busy.', 'These *sessions* | are *designed* | to *raise* sales.', '*Successful* businesses | *share* | the *same* vision.'],
    end: ['We *launched* it, | *tested* it, | and *improved* it | in *six* weeks.', 'The *costs* dropped, | and the *clients* | *stayed*.', 'She *explained* the *facts* | and *answered* | all the *questions*.'],
    str: ['The *development* team | *presented* | a *comprehensive* strategy.', '*Photography* and *advertising* | are *necessary* | for the *campaign*.', 'Our *competitors* | *underestimated* | the *opportunity*.'],
    calm: ['Here is the *truth*. | We can do it *fast*, | or we can do it *right*.', "I *understand* your concern. | *Before* we discuss price, | let's talk about *value*.", "You don't need *more* tools. | You need *one* | that *works*."]
  }
  L.accent.forEach(a => a.h = more[a.id])

  L.speaking.push(
    { l: 2, g: 'interview', q: 'Tell me about a time you worked with a difficult person.', h: ['We disagreed about…', 'I tried to understand…', 'In the end, we…'], a: 'I once worked with a designer who rejected every idea. Instead of arguing, I asked him what a good result looked like. It turned out he was worried about the deadline. We agreed on a smaller first version, and we delivered it on time.' },
    { l: 3, g: 'interview', q: 'What salary do you expect, and how do you justify it?', h: ['Based on the role and the market…', 'What I bring is…', "I'm open to discussing…"], a: "Based on the role and what similar companies pay, I'm looking for a salary at the upper end of your range. What I bring is direct sales experience and the ability to build what I sell. I'm open to discussing the full package, including growth." },
    { l: 3, g: 'interview', q: 'Give me one good reason not to hire you.', h: ['To be honest…', 'What I have done about it is…', 'It would only matter if…'], a: 'To be honest, I have less experience than some other candidates. What I have done about it is ask for difficult work early, so I learn quickly. It would only matter if you needed someone who never asks questions.' },
    { l: 2, g: 'sales', q: "The customer already uses your competitor. Why should they switch?", h: ['What do you like about it?', "Where we're different is…", 'You could try it with…'], a: "They make a good product, so I understand why you chose them. Can I ask what you wish it did better? Where we're different is support. You could try us with one team for a month and compare the results." },
    { l: 3, g: 'sales', q: 'The buyer demands a 40% discount or they walk away. Respond.', h: ['I want to make this work.', 'If we lower the price, we would have to…', 'What if, instead, we…?'], a: "I want to make this work, but I won't promise something we can't deliver well. If we lower the price that much, we would have to remove onboarding and support. What if, instead, we start with fewer seats and grow when you see results?" },
    { l: 3, g: 'sales', q: 'A loyal customer is angry because your team missed a deadline. Win back their trust.', h: ['You have every right to be upset.', 'Here is exactly what happened…', 'What I can commit to is…'], a: 'You have every right to be upset. We promised Friday, and we missed it. We underestimated the testing, and we should have told you sooner. What I can commit to is a finished version on Tuesday, and a call from me every day until then.' },
    { l: 2, g: 'pitch', q: 'How will you make money? Explain it so anyone can understand.', h: ['We charge…', 'Each customer pays…', 'It costs us…'], a: 'We charge a monthly fee for each person who uses the app. The first week is free, so people can feel the difference. It costs us very little to add a new customer, so the business gets stronger as we grow.' },
    { l: 3, g: 'pitch', q: 'An investor says, “A big company could copy this in a month.” Respond.', h: ["They could copy the features, but…", 'What is much harder to copy is…', 'By the time they notice…'], a: 'They could copy the features, but features are not why people stay. What is much harder to copy is what we learn from every mistake our users make. By the time a big company notices this market, we intend to know these customers better than anyone.' },
    { l: 3, g: 'pitch', q: 'Your numbers missed the target last quarter. Explain it to investors with confidence.', h: ['We missed our target by…', 'The main cause was…', 'We have already changed…'], a: 'We missed our target, and I want to be direct about why. We spent too much time on small customers who left quickly. We have already changed who we sell to, and the early signs are good. Here is what I expect to show you next quarter.' },
    { l: 2, g: 'marketing', q: 'Compare two ways to reach your customers. Which would you choose, and why?', h: ['On the one hand…', 'On the other hand…', 'I would start with…'], a: 'On the one hand, paid ads bring visitors quickly. On the other hand, they stop the moment you stop paying. I would start with short, useful videos, because they build trust and keep working for months.' },
    { l: 3, g: 'marketing', q: 'Your campaign failed. Present what you learned to the board.', h: ['We set out to…', 'What we got wrong was…', 'As a result, we will…'], a: 'We set out to reach new customers, and we did, but few of them bought. What we got wrong was the message. We talked about features when people wanted a result. As a result, we will test three messages on a small budget before we spend more.' },
    { l: 3, g: 'marketing', q: 'Position a premium product against a cheaper rival, without attacking them.', h: ['If price is what matters most…', 'Our customers choose us because…', 'What it really costs is…'], a: 'If price is what matters most, there are cheaper options, and some of them are good. Our customers choose us because they cannot afford mistakes. They are not paying for more features. They are paying to stop worrying.' },
    { l: 2, g: 'aura', q: 'You are interrupted in a meeting. Take back control politely.', h: ["I'd like to finish this point.", 'Then I want to hear…', 'As I was saying…'], a: "I'd like to finish this point, and then I really want to hear your view. As I was saying, we have two options, and only one of them fits our budget. Now, what were you going to add?" },
    { l: 3, g: 'aura', q: 'You must tell your team about a difficult decision they will not like. Speak.', h: ["I'll be direct with you.", 'We considered…', 'What happens next is…'], a: "I'll be direct with you. We are closing this project. We considered three other options, and none of them gave us a real chance. I know how much work you put in. What happens next is that I will speak to each of you today about your new role." },
    { l: 3, g: 'aura', q: 'Someone questions your experience in front of a group. Answer calmly.', h: ["That's a fair question.", 'What I can show you is…', 'Judge me on…'], a: "That's a fair question. I haven't done this for twenty years. What I can show you is what I've done in the last twelve months, and the results are on the screen behind me. Judge me on that." }
  )

  L.typing.splice(L.typing.length - 1, 0,
    { id: 'mail', name: 'Emails and links', note: 'Hard keys: @ / _ : ( ) and quotes', s: ['Send the draft to team_lead@example.com (not to sales@example.com).', 'See https://example.com/pricing for details; the code is "SAVE-20".', 'Subject: Re: Q3 budget (final version) - please reply by 5:00 p.m.', "It's 30% faster & 2x cheaper, isn't it? Yes: see page 14/15."] },
    { id: 'pro', name: 'Long professional text', note: 'Keep one steady speed from start to finish', s: ['Thank you for taking the time to speak with us yesterday. As discussed, I have attached a revised proposal that reflects your budget and your preferred start date.', "Although the results were lower than we expected, we now understand the cause, and we have already changed our approach for the next quarter.", 'Not only does this reduce the time your team spends on reports, but it also gives every manager a clear view of what matters most.', "I appreciate your honest feedback. Had we known about the delay earlier, we would have warned you. Here is what we'll do to put it right."] })
}

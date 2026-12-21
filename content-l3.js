/*
 * Level 3 content — 20 passages, 15 lines each.
 * Each line has ONE error (wrong / extra / missing) OR NO error.
 * "No mistake" lines are plain strings (no markers).
 */
const LEVEL_3 = [
  {
    id: "l3-1", level: 3, title: "The Importance of Sleep", theme: "Health & study", source: "HKDSE-style · Language Systems",
    lines: [
      "Many students do not get enough sleep during exam season.",
      "They often {stays|stay|subject–verb agreement} up late to revise their lessons.",
      "This can make them feel tired and they cannot concentrate in {the|unnecessary word} class.",
      "Sleep is an important part of {+a|article} healthy lifestyle.",
      "Doctors recommend that teenagers sleep for at least eight hours.",
      "A lack of sleep can {effect|affect|word form} our ability to learn.",
      "We should avoid using our phones {before|unnecessary word} before bedtime.",
      "Going to bed early helps us {+to|infinitive marker} feel refreshed in the morning.",
      "A good night's sleep {improve|improves|subject–verb agreement} our mood and memory.",
      "Our bodies need rest to stay strong and healthy.",
      "Caffeine can {keeps|keep|modal verb} us awake at night.",
      "We should try to sleep {+at|preposition} the same time every night.",
      "A regular routine helps us fall asleep more easily.",
      "Staying up {too|unnecessary word} very late is also unhealthy.",
      "Getting enough rest {are|is|subject–verb agreement} the key to doing well in exams."
    ]
  },
  {
    id: "l3-2", level: 3, title: "Technology and Teenagers", theme: "Technology & society", source: "HKAL-style · Use of English",
    lines: [
      "Technology has changed the way we live and study.",
      "Smartphones {allows|allow|subject–verb agreement} us to find information quickly.",
      "Many teenagers spend too much time on {the|unnecessary word} their phones.",
      "Using smartphones for too long can lead {+to|preposition} eye problems.",
      "We can use the internet to do research for our projects.",
      "It {are|is|subject–verb agreement} important to take regular breaks from screens.",
      "Some apps help us to stay organised and {managing|manage|gerund or infinitive} our time.",
      "However, we should not rely on technology {to|for|preposition} everything.",
      "Face-to-face communication is still very {importance|important|word form}.",
      "Parents should guide their children {on|in|preposition} using the internet safely.",
      "Cyberbullying is a problem that affects many young {peoples|people|singular or plural}.",
      "We must learn to use technology {responsible|responsibly|adverb or adjective}.",
      "Technology itself is neither good {or|nor|conjunction} bad.",
      "It is the way we use it that {matter|matters|subject–verb agreement} most.",
      "Balance is the key to a healthy digital life."
    ]
  },
  {
    id: "l3-3", level: 3, title: "Exercise and Fitness", theme: "Health & sport", source: "HKCEE-style · Paper 1B Proofreading",
    lines: [
      "Regular exercise is good for both our body and mind.",
      "Many people {does|do|subject–verb agreement} not do enough exercise every week.",
      "Going for a walk every day is {+a|article} simple and effective way to stay active.",
      "I like to play basketball, badminton and {also|unnecessary word} swimming.",
      "Stretching before exercise can prevent injuries.",
      "We should {drinks|drink|modal verb} plenty of water after we exercise.",
      "Exercise releases chemicals that make us feel {happily|happy|adverb or adjective}.",
      "Team sports also teach us how to work {to|with|preposition} others.",
      "It is better to exercise {regular|regularly|adverb or adjective} than to exercise a lot once a week.",
      "People who exercise regularly tend to sleep {more good|better|comparative or superlative}.",
      "We should choose activities that we enjoy so that we keep {do|doing|gerund or infinitive} them.",
      "A healthy diet is just as important {than|as|conjunction} regular exercise.",
      "Fitness is a lifelong habit that brings many benefits.",
      "Last year, I {begin|began|verb tense} jogging three times a week.",
      "I feel stronger and more energetic {then|than|word form} before."
    ]
  },
  {
    id: "l3-4", level: 3, title: "Studying for Exams", theme: "School & study", source: "HKDSE-style · Language Systems",
    lines: [
      "Preparing for exams can be stressful but rewarding.",
      "A good study plan {help|helps|subject–verb agreement} you manage your time better.",
      "You should {to|unnecessary word} start revising early and not leave everything to the last minute.",
      "Taking regular breaks can help improve {+your|possessive} concentration.",
      "Getting enough rest before an exam is very important.",
      "If you feel nervous, take a few deep {breath|breaths|singular or plural} and relax.",
      "Reviewing past papers is an effective way {+to|infinitive marker} prepare.",
      "It helps you understand the format {for|of|preposition} the exam.",
      "You should not {compares|compare|subject–verb agreement} yourself with others too much.",
      "Everyone has their own pace of {learn|learning|word form}.",
      "Staying calm during the exam is half the battle.",
      "Read each question carefully before you {writes|write|subject–verb agreement} your answer.",
      "Good preparation builds confidence and reduces {anxious|anxiety|word form}.",
      "After the exam, review your mistakes so you can {improves|improve|modal verb}.",
      "Remember that one exam does not define your whole future."
    ]
  },
  {
    id: "l3-5", level: 3, title: "Climate Change", theme: "Environment", source: "HKAL-style · Use of English",
    lines: [
      "Climate change is one of the biggest challenges facing the world today.",
      "The average temperature of the earth {are|is|subject–verb agreement} rising.",
      "Burning fossil fuels releases gases that trap heat {on|in|preposition} the atmosphere.",
      "Rising sea levels threaten many coastal {city|cities|singular or plural}.",
      "Extreme weather events are becoming more frequent.",
      "We can all help by using less energy and {reduce|reducing|gerund or infinitive} waste.",
      "Governments should invest {on|in|preposition} renewable energy sources.",
      "Solar and wind power are clean and {renew|renewable|word form}.",
      "We should plant more trees because they absorb carbon {dioxides|dioxide|singular or plural}.",
      "Small changes in our daily habits can add {+up|preposition} to a big difference.",
      "We should not waste food or {waters|water|singular or plural}.",
      "Education is important {because of|because|conjunction} people need to understand the problem.",
      "Many young people are calling for stronger {actions|action|singular or plural}.",
      "If we act now, we can still protect our planet {to|for|preposition} future generations.",
      "Everyone has a part to play in solving this global problem."
    ]
  },
  {
    id: "l3-6", level: 3, title: "Fast Food and Health", theme: "Health & food", source: "HKCEE-style · Paper 1B Proofreading",
    lines: [
      "Fast food is popular because it is cheap and convenient.",
      "However, it often {contain|contains|subject–verb agreement} too much fat and salt.",
      "Eating too much fast food can lead {+to|preposition} health problems.",
      "Obesity is a growing problem among young {peoples|people|singular or plural}.",
      "We should not eat fast food too often.",
      "A balanced diet should include plenty of fruit and {vegetable|vegetables|singular or plural}.",
      "Home-cooked meals are usually {healthy|healthier|comparative or superlative} than fast food.",
      "We can make healthier choices when we eat {out|unnecessary word} out.",
      "Drinking water instead of sugary drinks is a good {habits|habit|singular or plural}.",
      "Regular exercise helps to balance the calories we {takes|take|subject–verb agreement} in.",
      "Parents should teach their children about healthy {eat|eating|word form}.",
      "Reading food labels can help us make better {choice|choices|singular or plural}.",
      "Good nutrition is the foundation of good health.",
      "Last month, I {decide|decided|verb tense} to eat less junk food.",
      "I feel much better since I changed my diet."
    ]
  },
  {
    id: "l3-7", level: 3, title: "The Effects of Social Media", theme: "Technology & society", source: "HKDSE-style · Language Systems",
    lines: [
      "Social media has both positive and negative effects on young people.",
      "It allows us to connect with friends and share {idea|ideas|singular or plural}.",
      "However, too much screen time can {harmful|harm|word form} our mental health.",
      "Some people {feels|feel|subject–verb agreement} anxious when they compare themselves to others.",
      "We should remember that online images are not always real.",
      "Many photos are edited or {filter|filtered|verb tense} before they are posted.",
      "Cyberbullying is a serious issue that we must {prevent|prevents|modal verb}.",
      "We should report harmful content {for|to|preposition} the platform or an adult.",
      "It is wise {+to|infinitive marker} limit the time we spend on social media.",
      "Spending time with family and friends in person is {valuably|valuable|adverb or adjective}.",
      "Social media can also be a source of useful {informations|information|singular or plural}.",
      "We should think carefully before we {posts|post|subject–verb agreement} anything.",
      "Once something is online, it is hard to remove it completely.",
      "Using social media wisely can help us learn and grow.",
      "The key is to stay in control of our online habits."
    ]
  },
  {
    id: "l3-8", level: 3, title: "Hobbies and Well-being", theme: "Leisure & health", source: "HKCEE-style · Paper 1B Proofreading",
    lines: [
      "Having a hobby is important for our mental well-being.",
      "Hobbies help us relax and take a break {of|from|preposition} our studies.",
      "They also give us a sense of {achieve|achievement|word form}.",
      "Some hobbies, like sports, keep us physically {actively|active|adverb or adjective}.",
      "Creative hobbies such as painting and writing reduce stress.",
      "Learning a new skill can {boosts|boost|modal verb} our confidence.",
      "We should choose a hobby that we {real|really|adverb or adjective} enjoy.",
      "It is never too late {+to|infinitive marker} pick up a new hobby.",
      "Hobbies can also help us make new {friend|friends|singular or plural}.",
      "Joining a club is a great way to meet people with similar interests.",
      "Some people turn their hobbies {in|into|preposition} successful careers.",
      "We should make time for our hobbies even when we are busy.",
      "A balanced life includes work, rest and play.",
      "Last year, I {take|took|verb tense} up photography as a hobby.",
      "Taking photos helps me notice the beauty around me."
    ]
  },
  {
    id: "l3-9", level: 3, title: "Tourism and Culture", theme: "Travel & culture", source: "HKDSE-style · Language Systems",
    lines: [
      "Tourism can bring many benefits to a country.",
      "It creates jobs and helps the local {economies|economy|singular or plural} grow.",
      "Tourists also bring new ideas and {culture|cultural|word form} exchange.",
      "However, too many visitors can damage the {environments|environment|singular or plural}.",
      "We should be responsible tourists when we travel.",
      "Respecting local customs and traditions is very {importance|important|word form}.",
      "We should learn a few phrases in the local {languages|language|singular or plural}.",
      "Buying local products helps {supporting|support|gerund or infinitive} small businesses.",
      "We should not leave rubbish {behind|unnecessary word} behind us.",
      "Some famous places are being damaged by over-tourism.",
      "Governments can limit the number of visitors {+to|preposition} protect these sites.",
      "Tourism can help people understand different {culture|cultures|singular or plural}.",
      "Travelling teaches us to be open-minded and tolerant.",
      "Last summer, I {visit|visited|verb tense} a heritage site with my family.",
      "I learned a lot about the history of my own city."
    ]
  },
  {
    id: "l3-10", level: 3, title: "Education and the Future", theme: "School & future", source: "HKAL-style · Use of English",
    lines: [
      "Education is the key to a better future.",
      "It gives us the knowledge and skills we {needs|need|subject–verb agreement} in life.",
      "Education is not only about passing {exam|exams|singular or plural}.",
      "It also teaches us how to think {critical|critically|adverb or adjective}.",
      "Good teachers inspire students to love learning.",
      "We should be curious and never stop {ask|asking|gerund or infinitive} questions.",
      "Learning does not stop when we {finishes|finish|subject–verb agreement} school.",
      "Many adults continue to learn new skills {on|in|preposition} their careers.",
      "Online courses make education more {access|accessible|word form}.",
      "We should use every opportunity {+to|infinitive marker} improve ourselves.",
      "Education can help people escape {from|unnecessary word} poverty.",
      "An educated society is usually more peaceful and {prosper|prosperous|word form}.",
      "We should respect people with different opinions.",
      "Last term, I {join|joined|verb tense} a debate club to improve my thinking.",
      "I believe lifelong learning is the path to success."
    ]
  },
  {
    id: "l3-11", level: 3, title: "Mental Health", theme: "Health & well-being", source: "HKDSE-style · Language Systems",
    lines: [
      "Mental health is just as important as physical health.",
      "Many people feel stressed or anxious {in|at|preposition} some point in their lives.",
      "It is normal {+to|infinitive marker} feel sad sometimes.",
      "We should not ignore our feelings or pretend they do not {exists|exist|subject–verb agreement}.",
      "Talking to someone we trust can help us feel better.",
      "Exercise and enough sleep can {improves|improve|modal verb} our mood.",
      "Taking deep breaths is a simple way {+to|infinitive marker} calm down.",
      "We should not be afraid {of|unnecessary word} to ask for help.",
      "There is no shame {on|in|preposition} having a mental health problem.",
      "Friends should support each other {while|during|preposition} difficult times.",
      "Schools should teach students how to manage {stresses|stress|singular or plural}.",
      "A balanced lifestyle helps protect our mental {healthy|health|word form}.",
      "Being kind to ourselves is an important skill.",
      "Last month, our school {hold|held|verb tense} a talk on mental wellness.",
      "I learned that seeking help is a sign of strength, not weakness."
    ]
  },
  {
    id: "l3-12", level: 3, title: "Public Transport in Hong Kong", theme: "City life & transport", source: "HKCEE-style · Paper 1B Proofreading",
    lines: [
      "Hong Kong has one of the best public transport systems in the world.",
      "The MTR is fast, clean and very {reliability|reliable|word form}.",
      "Buses and minibuses reach areas that the MTR does not {covers|cover|subject–verb agreement}.",
      "We should queue up and let passengers get off {first|unnecessary word} first.",
      "Using public transport helps reduce traffic congestion.",
      "It is also better for the environment {then|than|word form} driving private cars.",
      "The Octopus card is {+a|article} very convenient way to pay for fares.",
      "We should give up our seats {+to|preposition} people in need.",
      "It is important to be considerate {for|to|preposition} other passengers.",
      "We should not eat or drink {in|on|preposition} the trains.",
      "Keeping the stations clean is everyone's responsibility.",
      "Public transport allows people to travel {safe|safely|adverb or adjective}.",
      "It connects different parts of the city together.",
      "Last week, I {take|took|verb tense} the tram for the first time.",
      "I enjoyed the slow ride and the view of the streets."
    ]
  },
  {
    id: "l3-13", level: 3, title: "Space Exploration", theme: "Science & future", source: "HKAL-style · Use of English",
    lines: [
      "Space exploration has fascinated people for many years.",
      "Scientists have learned a great deal {for|about|preposition} the universe.",
      "Satellites help us predict the weather and {communication|communicate|word form} globally.",
      "Astronauts risk their lives {+to|infinitive marker} explore space.",
      "Space missions are very expensive.",
      "Some people think the money should be spent on problems on {the earth|earth|article}.",
      "Others argue that space research brings many practical {benefit|benefits|singular or plural}.",
      "Technologies developed for space {is|are|subject–verb agreement} often used in our daily life.",
      "Learning about space inspires young people {+to|infinitive marker} study science.",
      "We should continue to explore the universe carefully.",
      "Space debris is becoming a serious {problems|problem|singular or plural}.",
      "Countries should work together {in|on|preposition} space projects.",
      "Cooperation is better than competition in space.",
      "Last year, a new telescope {send|sent|verb tense} amazing images back to earth.",
      "I hope humans will one day live on another planet."
    ]
  },
  {
    id: "l3-14", level: 3, title: "An Ageing Population", theme: "Society", source: "HKDSE-style · Language Systems",
    lines: [
      "Hong Kong's population is getting older.",
      "People are living longer {because|because of|conjunction} better healthcare.",
      "An ageing population brings both challenges and {opportunity|opportunities|singular or plural}.",
      "We need more nurses and doctors {+to|infinitive marker} care for the elderly.",
      "Hospitals and care homes may become overcrowded.",
      "Younger people may need to pay higher taxes {+to|preposition} support the elderly.",
      "However, older people have much wisdom and {experiences|experience|singular or plural}.",
      "Many elderly people still make valuable contributions {for|to|preposition} society.",
      "We should respect and take care {of|unnecessary word} of our elders.",
      "Families should spend more time with their grandparents.",
      "Technology can help the elderly live more {independent|independently|adverb or adjective}.",
      "Governments should plan carefully for the future.",
      "A society that cares for its elderly is a healthy society.",
      "Last month, I {visit|visited|verb tense} my grandfather in a care home.",
      "He told me many interesting stories about his youth."
    ]
  },
  {
    id: "l3-15", level: 3, title: "Media Literacy", theme: "Media & society", source: "HKDSE-style · Language Systems",
    lines: [
      "Media literacy is an important skill in the modern world.",
      "We receive information from many different {source|sources|singular or plural} every day.",
      "Not all of this information is accurate or {rely|reliable|word form}.",
      "We should check the facts before we {believes|believe|subject–verb agreement} what we read.",
      "Fake news can spread very quickly online.",
      "It often uses strong emotions {+to|infinitive marker} make people share it.",
      "We should be careful {about|unnecessary word} about trusting a single source.",
      "Looking at different sources helps us form a fair {opinions|opinion|singular or plural}.",
      "We should question the purpose {for|of|preposition} the message.",
      "Is the writer trying to inform us or persuade us?",
      "Advertisements are designed to influence our {choice|choices|singular or plural}.",
      "We should think critically about the media we {consumes|consume|subject–verb agreement}.",
      "Schools should teach students how to evaluate information.",
      "Last term, I {learn|learned|verb tense} how to spot fake news in class.",
      "Being media literate helps us make better decisions."
    ]
  },
  {
    id: "l3-16", level: 3, title: "Managing Money", theme: "Money & life skills", source: "HKCEE-style · Paper 1B Proofreading",
    lines: [
      "Learning to manage money is an essential life skill.",
      "Many young people do not know how to {saving|save|gerund or infinitive} properly.",
      "We should make {+a|article} simple budget to track our spending.",
      "Saving a little money every week can add {+up|preposition} over time.",
      "We should think carefully before buying things we do not need.",
      "It is easy to spend money {for|on|preposition} things we quickly forget.",
      "Credit cards can be dangerous if we {spends|spend|subject–verb agreement} too much.",
      "We should not borrow money unless it is really {necessarily|necessary|adverb or adjective}.",
      "Keeping a record of our spending helps us see where the money {go|goes|subject–verb agreement}.",
      "Setting a savings goal gives us {motivate|motivation|word form}.",
      "Parents can teach their children about money from a young age.",
      "Understanding the value of money is important.",
      "We should learn to tell the difference between needs and wants.",
      "Last month, I {start|started|verb tense} saving for a new bicycle.",
      "I am proud of how much I have saved so far."
    ]
  },
  {
    id: "l3-17", level: 3, title: "Learning a Language", theme: "Education & culture", source: "HKDSE-style · Language Systems",
    lines: [
      "Learning a new language opens many doors.",
      "It allows us to communicate with people from other {country|countries|singular or plural}.",
      "English is important because it is widely used in {businesses|business|singular or plural}.",
      "Learning Mandarin is also useful {to|for|preposition} Hong Kong students.",
      "We should practise speaking as often {than|as|conjunction} possible.",
      "Making mistakes is a natural part of {learn|learning|word form}.",
      "We should not be afraid {+to|infinitive marker} speak.",
      "Watching films and listening to songs can help us {improving|improve|gerund or infinitive}.",
      "Reading is a great way to build {vocabularies|vocabulary|singular or plural}.",
      "We can keep a notebook {+to|infinitive marker} write down new words.",
      "Language learning takes time and patience.",
      "A good teacher can make lessons interesting and fun.",
      "Travelling is a wonderful way to practise a language.",
      "Last year, I {begin|began|verb tense} learning Japanese.",
      "I hope to visit Japan and use what I have learned."
    ]
  },
  {
    id: "l3-18", level: 3, title: "Sportsmanship", theme: "Sport & values", source: "HKCEE-style · Paper 1B Proofreading",
    lines: [
      "Sportsmanship means playing fair and respecting others.",
      "Winning is not the only thing that {matter|matters|subject–verb agreement} in sport.",
      "We should congratulate our opponents {weather|whether|word form} we win or lose.",
      "Good sportsmen accept defeat {in|with|preposition} grace.",
      "We should not blame the referee or our teammates when we lose.",
      "Playing fair makes sport enjoyable for {every body|everyone|pronoun}.",
      "We should follow the rules even when nobody {are|is|subject–verb agreement} watching.",
      "Cheating may bring a short-term win but it {destroy|destroys|subject–verb agreement} trust.",
      "We should respect the decisions of the {referees|referee|singular or plural}.",
      "Teamwork and honesty are more important than victory.",
      "We should support our teammates and encourage {each|one|pronoun} another.",
      "A good attitude on the field shows good character.",
      "Sports can teach us valuable lessons about life.",
      "Last season, our team {lose|lost|verb tense} the final by one point.",
      "We still felt proud because we had tried our best."
    ]
  },
  {
    id: "l3-19", level: 3, title: "Community Service", theme: "Community & values", source: "HKDSE-style · Language Systems",
    lines: [
      "Community service benefits both the community and the volunteers.",
      "It helps people in need and {strengthen|strengthens|subject–verb agreement} our society.",
      "Volunteering can also teach us new {skill|skills|singular or plural}.",
      "We can help in many ways, such as tutoring or cleaning parks.",
      "Small acts of kindness can make a big difference.",
      "We should choose volunteer work that matches our {interest|interests|singular or plural}.",
      "Helping others makes us feel useful and {value|valued|word form}.",
      "It also helps us understand the problems {on|in|preposition} our community.",
      "Working with different people improves our communication.",
      "We should volunteer regularly, not just {once|unnecessary word} once in a while.",
      "Schools can organise volunteer programmes for students.",
      "Parents should encourage their children {+to|infinitive marker} help others.",
      "Giving our time is often more valuable than giving money.",
      "Last summer, I {join|joined|verb tense} a beach clean-up activity.",
      "I felt proud to do something good for the environment."
    ]
  },
  {
    id: "l3-20", level: 3, title: "Artificial Intelligence", theme: "Technology & future", source: "HKAL-style · Use of English",
    lines: [
      "Artificial intelligence is changing the world quickly.",
      "AI can perform tasks that once {require|required|verb tense} human intelligence.",
      "It is used in many fields, from medicine {+to|preposition} entertainment.",
      "AI assistants can answer questions and help us organise our {days|day|singular or plural}.",
      "However, some people worry that AI will replace human {worker|workers|singular or plural}.",
      "We should learn new skills {+to|infinitive marker} prepare for the future.",
      "AI should be designed to serve people, not {controls|control|subject–verb agreement} them.",
      "We must make sure AI is used {ethical|ethically|adverb or adjective}.",
      "There are concerns about privacy and {secure|security|word form}.",
      "Governments should make laws {+to|infinitive marker} regulate AI.",
      "Education is important so that people understand AI.",
      "AI can help doctors diagnose diseases more {accurate|accurately|adverb or adjective}.",
      "It can also help farmers grow more food.",
      "Last year, our school {introduce|introduced|verb tense} an AI workshop.",
      "I am excited to see how AI will shape our future."
    ]
  }
];

if (typeof module !== "undefined" && module.exports) {
  module.exports = LEVEL_3;
}

/*
 * Level 2 content — 20 passages, 15 lines each.
 * Each line has ONE error: wrong / extra / missing.
 * Markers: {wrong|correct|tag}  {extra|tag}  {+word|tag}
 */
const LEVEL_2 = [
  {
    id: "l2-1", level: 2, title: "My School Life", theme: "School & education", source: "HKCEE-style · Paper 1B Proofreading",
    lines: [
      "I have been studying at this school {since|for|preposition} three years.",
      "My favourite subjects are English and {also|unnecessary word} Mathematics.",
      "I enjoy {play|playing|gerund or infinitive} basketball with my classmates after school.",
      "Our school has {+a|article} big library where we can borrow many books.",
      "My teachers are always willing {+to|infinitive marker} help us with our problems.",
      "I am looking forward to the coming {of|unnecessary word} summer holiday.",
      "Every morning, I {takes|take|subject–verb agreement} the bus to school.",
      "We have four lessons {+in|preposition} the morning and three in the afternoon.",
      "I usually eat lunch {together|unnecessary word} with my friends.",
      "After school, I join the choir practice {+in|preposition} the music room.",
      "The school rules require us {+to|infinitive marker} wear the proper uniform.",
      "My classmates {is|are|subject–verb agreement} friendly and helpful.",
      "We have to submit our homework {on|unnecessary word} by Friday.",
      "Our principal {give|gives|subject–verb agreement} a speech every Monday.",
      "I am proud {+of|preposition} being a student of this school."
    ]
  },
  {
    id: "l2-2", level: 2, title: "A Visit to the Science Museum", theme: "Culture & science", source: "HKAL-style · Use of English",
    lines: [
      "Last month, my class visited {+the|article} Hong Kong Science Museum.",
      "We saw {about|unnecessary word} many interesting exhibits there.",
      "The guide explained {+to|preposition} us the history of science.",
      "I was {amazing|amazed|word form} by the dinosaur fossils.",
      "Some exhibits were interactive and very {interested|interesting|word form}.",
      "We stayed there for three hours and {we|unnecessary word} learned a lot.",
      "There {was|were|subject–verb agreement} many hands-on activities for children.",
      "We tried {+to|infinitive marker} make a simple electric circuit.",
      "The museum is {freely|free|word form} of charge for students.",
      "Science can help us {+to|infinitive marker} understand the world.",
      "I learned that the earth {move|moves|subject–verb agreement} around the sun.",
      "The staff were friendly and {help|helpful|word form} to visitors.",
      "We should not touch the exhibits {with|unnecessary word} unless allowed.",
      "The trip {make|made|verb tense} me more interested in science.",
      "I hope to visit the museum {again|unnecessary word} one more time."
    ]
  },
  {
    id: "l2-3", level: 2, title: "Travelling Abroad", theme: "Travel", source: "HKDSE-style · Language Systems",
    lines: [
      "Travelling can broaden our {horizon|horizons|singular or plural} and teach us new things.",
      "I have never been {+to|preposition} Japan, but I hope to go there one day.",
      "When we travel, we should respect {to|unnecessary word} the local culture.",
      "Learning a few {phrase|phrases|singular or plural} in the local language is useful.",
      "We should also try {to|unnecessary word} the local food even if it looks strange.",
      "In the end, travelling is {+a|article} wonderful way to learn about the world.",
      "Before a trip, we should {checks|check|subject–verb agreement} the weather in our destination.",
      "It is wise {+to|infinitive marker} buy travel insurance before going abroad.",
      "We should keep our passport {safely|safe|word form} at all times.",
      "Meeting local people makes a trip more {meaning|meaningful|word form}.",
      "Some people prefer to travel {by|on|preposition} a guided tour.",
      "Travelling with family {are|is|subject–verb agreement} always fun.",
      "We should not {to|unnecessary word} forget to bring enough money.",
      "Last year, my aunt {travel|travelled|verb tense} to Europe with her friends.",
      "Travel teaches us {to|unnecessary word} to be more independent."
    ]
  },
  {
    id: "l2-4", level: 2, title: "My Best Friend", theme: "Friendship", source: "HKCEE-style · Paper 1B Proofreading",
    lines: [
      "My best friend and I have {knew|known|verb tense} each other for ten years.",
      "She is always willing to listen {to|unnecessary word} to my problems.",
      "Whenever I am sad, she will try {+to|infinitive marker} cheer me up.",
      "We often study together and help each {another|other|pronoun} with homework.",
      "She is more hardworking than me and {she|unnecessary word} never gives up.",
      "I am really lucky {+to|infinitive marker} have a friend like her.",
      "We first {meet|met|verb tense} in primary school.",
      "She is good at {solve|solving|gerund or infinitive} difficult maths problems.",
      "We share many {interest|interests|singular or plural} and hobbies.",
      "True friends should support {each|one|pronoun} another.",
      "We sometimes {disagrees|disagree|subject–verb agreement} but we never stay angry.",
      "A good friend is someone you can {trusted|trust|word form}.",
      "She always encourages me {+to|infinitive marker} do my best.",
      "Friendship is one of the most {more precious|precious|comparative or superlative} things in life.",
      "I hope our friendship will last {for|unnecessary word} forever."
    ]
  },
  {
    id: "l2-5", level: 2, title: "My Part-time Job", theme: "Work & money", source: "HKDSE-style · Language Systems",
    lines: [
      "Many secondary students take {+a|article} part-time job in the holidays.",
      "Working part-time can teach us {about|unnecessary word} responsibility.",
      "Last summer, I {work|worked|verb tense} in a small bookshop.",
      "My job was {+to|infinitive marker} help customers find books.",
      "I learned to be patient {to|with|preposition} difficult customers.",
      "The manager {pay|paid|verb tense} me an hourly wage.",
      "I earned some money and {saves|saved|verb tense} most of it.",
      "Students should balance work and {studies|study|word form} carefully.",
      "Working too many hours can {affects|affect|modal verb} our studies.",
      "It is important {+to|infinitive marker} follow the labour laws.",
      "I was proud {of|unnecessary word} to earn my own money.",
      "The experience {were|was|subject–verb agreement} very valuable to me.",
      "I learned how to communicate with {peoples|people|singular or plural}.",
      "A part-time job helps us understand the value {of|unnecessary word} of money.",
      "I would like {+to|infinitive marker} work there again next holiday."
    ]
  },
  {
    id: "l2-6", level: 2, title: "Study Skills", theme: "School & study", source: "HKCEE-style · Paper 1B Proofreading",
    lines: [
      "Good study habits can help us {learning|learn|gerund or infinitive} more effectively.",
      "We should make {+a|article} study timetable before exams.",
      "It is better to study {regularly|unnecessary word} every day than to cram.",
      "Taking regular breaks {improve|improves|subject–verb agreement} our concentration.",
      "We should find a quiet place {+to|infinitive marker} study.",
      "Making notes helps us {remembering|remember|gerund or infinitive} important points.",
      "Some students prefer to study {at|in|preposition} the library.",
      "We should review our notes {regular|regularly|adverb or adjective}.",
      "Asking questions is a good way {+to|infinitive marker} learn.",
      "Sleeping enough is as important {than|as|conjunction} studying hard.",
      "We should not study for too many hours {with|unnecessary word} without rest.",
      "A clear goal {give|gives|subject–verb agreement} us motivation.",
      "Different subjects require different {method|methods|singular or plural}.",
      "Last term, I {improve|improved|verb tense} my results by studying smarter.",
      "Good planning is the key {+to|preposition} success."
    ]
  },
  {
    id: "l2-7", level: 2, title: "Online Learning", theme: "Technology & study", source: "HKDSE-style · Language Systems",
    lines: [
      "Online learning has become more common {on|in|preposition} recent years.",
      "Students can attend lessons {+from|preposition} home.",
      "We need a stable internet connection {+to|infinitive marker} join the classes.",
      "Teachers share notes and videos {to|with|preposition} their students.",
      "One advantage is that we can learn {in|at|preposition} our own pace.",
      "However, online lessons can be {distracted|distracting|word form}.",
      "We should switch off our phones {during|unnecessary word} while studying.",
      "It is easy {+to|infinitive marker} fall behind if we are not careful.",
      "Asking questions online is not as easy {than|as|conjunction} in person.",
      "Some students {finds|find|subject–verb agreement} it hard to focus at home.",
      "We should take part {on|in|preposition} online discussions.",
      "Online learning teaches us {+to|infinitive marker} be independent.",
      "Last year, I {use|used|verb tense} many online resources for revision.",
      "The platform we used was simple and {ease|easy|word form} to use.",
      "Technology can make learning more {flexibly|flexible|adverb or adjective}."
    ]
  },
  {
    id: "l2-8", level: 2, title: "E-books or Paper Books", theme: "Reading & technology", source: "HKAL-style · Use of English",
    lines: [
      "Some people prefer e-books while others {prefers|prefer|subject–verb agreement} paper books.",
      "E-books are convenient because we can carry many books {+in|preposition} one device.",
      "Paper books do not need electricity {or|unnecessary word} to read.",
      "Reading on a screen for too long can hurt our {eye|eyes|singular or plural}.",
      "E-books are usually cheaper {then|than|word form} paper books.",
      "Paper books have a special smell that many readers {loves|love|subject–verb agreement}.",
      "We can adjust the font size {+in|preposition} an e-book.",
      "A printed book does not break if we {dropped|drop|verb tense} it.",
      "Many libraries now offer both physical and {digitally|digital|adverb or adjective} books.",
      "It is easy {+to|infinitive marker} search for a word in an e-book.",
      "Some studies show that reading on paper helps us {remembering|remember|gerund or infinitive} more.",
      "We should not read in the dark {with|unnecessary word} no matter what we use.",
      "The choice depends {in|on|preposition} personal preference.",
      "I usually read novels {in|on|preposition} paper but study notes on a tablet.",
      "Both kinds of books have their own {advantage|advantages|singular or plural}."
    ]
  },
  {
    id: "l2-9", level: 2, title: "Recycling in Our School", theme: "Environment", source: "HKCEE-style · Paper 1B Proofreading",
    lines: [
      "Our school started a recycling programme {on|in|preposition} September.",
      "Every classroom has {+a|article} bin for paper and one for plastic.",
      "Students are encouraged {+to|infinitive marker} sort their rubbish.",
      "We should rinse bottles {before|unnecessary word} before putting them in the bin.",
      "The green club {collect|collects|subject–verb agreement} the bins every Friday.",
      "Recycling reduces the amount of waste we {sends|send|subject–verb agreement} to landfills.",
      "We made posters {+to|infinitive marker} remind students to recycle.",
      "Using both sides of paper can save many {tree|trees|singular or plural}.",
      "Some students bring their own water bottles {to|unnecessary word} to school.",
      "The amount of waste has {decrease|decreased|verb tense} since the programme began.",
      "Recycling is good {to|for|preposition} the environment.",
      "We should not put food waste {on|in|preposition} the recycling bins.",
      "Small actions can make a big {different|difference|word form}.",
      "Everyone should {does|do|modal verb} their part to protect the planet.",
      "I am glad our school {are|is|subject–verb agreement} taking action."
    ]
  },
  {
    id: "l2-10", level: 2, title: "Life in the City", theme: "Community & city life", source: "HKDSE-style · Language Systems",
    lines: [
      "Living in a city has both advantages and {disadvantage|disadvantages|singular or plural}.",
      "Cities offer many job {opportunity|opportunities|singular or plural}.",
      "Public transport in Hong Kong is convenient and {efficiency|efficient|word form}.",
      "However, city life can be very {stressfully|stressful|adverb or adjective}.",
      "The air in the city is often {much|more|comparative or superlative} polluted than in the countryside.",
      "Rent and prices are usually {high|higher|comparative or superlative} in the city.",
      "There are many parks where people can {relaxing|relax|gerund or infinitive}.",
      "Some people prefer the quiet life {on|in|preposition} the countryside.",
      "Cities are always {very|unnecessary word} crowded during rush hours.",
      "We should be polite {to|unnecessary word} to others on public transport.",
      "City life {provide|provides|subject–verb agreement} many forms of entertainment.",
      "It is easy {+to|infinitive marker} find good restaurants in the city.",
      "Too much noise can affect our {healthy|health|word form}.",
      "I enjoy the convenience of living {+in|preposition} the city.",
      "Every place has its own unique {charms|charm|singular or plural}."
    ]
  },
  {
    id: "l2-11", level: 2, title: "Food Culture in Hong Kong", theme: "Food & culture", source: "HKCEE-style · Paper 1B Proofreading",
    lines: [
      "Hong Kong is famous {of|for|preposition} its delicious food.",
      "Visitors love to try local dishes such {like|as|conjunction} egg tarts and fish balls.",
      "There are restaurants everywhere, from street stalls {+to|preposition} luxury hotels.",
      "Dim sum is a traditional meal that many families {enjoys|enjoy|subject–verb agreement}.",
      "People usually drink tea {during|unnecessary word} while eating dim sum.",
      "Street food is cheap, tasty and {convenience|convenient|word form}.",
      "We should eat a balanced diet even though there {is|are|subject–verb agreement} many temptations.",
      "Cooking at home is a good way {+to|infinitive marker} save money.",
      "My grandmother taught me {+how|missing word} to make sweet soup.",
      "Food festivals are held {on|in|preposition} different parts of the city.",
      "Eating together helps families {bonding|bond|gerund or infinitive}.",
      "We should try new dishes to {broadens|broaden|subject–verb agreement} our experience.",
      "Too much fried food is not good {to|for|preposition} our health.",
      "Last weekend, I {try|tried|verb tense} a new noodle shop with my friends.",
      "Hong Kong truly deserves its name as a food {paradises|paradise|singular or plural}."
    ]
  },
  {
    id: "l2-12", level: 2, title: "Sports and Health", theme: "Health & sport", source: "HKDSE-style · Language Systems",
    lines: [
      "Regular exercise {keep|keeps|subject–verb agreement} our body healthy.",
      "Playing sports can help us {+to|infinitive marker} relieve stress.",
      "We should do at least thirty minutes {of|unnecessary word} of exercise every day.",
      "Swimming is a good exercise {to|for|preposition} the whole body.",
      "Team sports teach us cooperation and {patient|patience|word form}.",
      "We should warm up {before|unnecessary word} before we exercise.",
      "Drinking enough water is important {while|during|preposition} exercise.",
      "Too much exercise can also {cause|causes|modal verb} injuries.",
      "Wearing proper shoes {help|helps|subject–verb agreement} to prevent injuries.",
      "Some people prefer exercising {on|in|preposition} the morning.",
      "Exercise can improve our mood and {concentrations|concentration|singular or plural}.",
      "We should choose a sport that we really {enjoys|enjoy|subject–verb agreement}.",
      "Last month, I {join|joined|verb tense} the school badminton team.",
      "Being active helps us to stay {health|healthy|word form}.",
      "A healthy body leads {+to|preposition} a healthy mind."
    ]
  },
  {
    id: "l2-13", level: 2, title: "Social Media", theme: "Technology & society", source: "HKDSE-style · Language Systems",
    lines: [
      "Social media {play|plays|subject–verb agreement} a big role in teenagers' lives.",
      "It helps us stay connected {to|with|preposition} our friends.",
      "We can share photos and messages {on|in|preposition} a moment.",
      "However, we should be careful {about|unnecessary word} about sharing private information.",
      "Not everything we see online {are|is|subject–verb agreement} true.",
      "We should think twice before {believe|believing|gerund or infinitive} what we read.",
      "Spending too much time online can be {harm|harmful|word form} to our health.",
      "Cyberbullying is a serious problem that we must {prevents|prevent|modal verb}.",
      "We should treat others online {with|unnecessary word} with respect.",
      "It is important {+to|infinitive marker} protect our online privacy.",
      "Some people compare their lives {to|with|preposition} others on social media.",
      "This can make us feel unhappy {about|with|preposition} our own lives.",
      "We should set a limit {+on|preposition} how much time we spend online.",
      "Social media can be useful {unless|if|conjunction} we use it wisely.",
      "Balance is the key {+to|preposition} a healthy digital life."
    ]
  },
  {
    id: "l2-14", level: 2, title: "Time Management", theme: "Study skills", source: "HKCEE-style · Paper 1B Proofreading",
    lines: [
      "Managing our time well is an important {skills|skill|singular or plural}.",
      "We should make {+a|article} list of things we need to do.",
      "Setting priorities helps us finish the most important tasks {first|unnecessary word} first.",
      "We should avoid {waste|wasting|gerund or infinitive} time on our phones.",
      "Breaking big tasks into small steps {make|makes|subject–verb agreement} them easier.",
      "It is useful {+to|infinitive marker} set a time limit for each task.",
      "We should plan some time {to|for|preposition} rest and fun too.",
      "Procrastination is a common problem {between|among|preposition} students.",
      "We can use a calendar or a diary {+to|infinitive marker} stay organised.",
      "Doing homework early leaves more time for {relax|relaxing|gerund or infinitive}.",
      "Good time management reduces {stressful|stress|word form}.",
      "We should learn to say no {to|unnecessary word} to things that waste time.",
      "A well-planned day helps us achieve {much|more|comparative or superlative}.",
      "Last term, I {start|started|verb tense} planning my revision early.",
      "Time is precious, so we should use {them|it|pronoun} wisely."
    ]
  },
  {
    id: "l2-15", level: 2, title: "My Reading Habits", theme: "Reading & leisure", source: "HKCEE-style · Paper 1B Proofreading",
    lines: [
      "I love reading and usually {finishes|finish|subject–verb agreement} two books a month.",
      "I like stories that are full {with|of|preposition} adventure.",
      "My favourite books are novels, comics and {biography|biographies|singular or plural}.",
      "Reading before bed helps me {to sleep|sleep|gerund or infinitive} better.",
      "I always carry a book {with|unnecessary word} with me when I go out.",
      "The school library is a good place {+to|infinitive marker} discover new books.",
      "I often exchange books {to|with|preposition} my friends.",
      "Some books are so interesting that I cannot put {it|them|pronoun} down.",
      "Reading widely can improve our {vocabularies|vocabulary|singular or plural}.",
      "We should choose books that suit our {ages|age|singular or plural} and level.",
      "A good book can change the way we {thinks|think|subject–verb agreement}.",
      "I set myself a goal to read {at|unnecessary word} at least one book each month.",
      "Last year, I {readed|read|verb tense} over twenty books.",
      "Reading is a habit that can last {for|unnecessary word} a lifetime.",
      "I believe reading makes us {wisely|wise|adverb or adjective}."
    ]
  },
  {
    id: "l2-16", level: 2, title: "Music and Culture", theme: "Music & arts", source: "HKDSE-style · Language Systems",
    lines: [
      "Music is an important part {in|of|preposition} every culture.",
      "Different countries have their own traditional {instrument|instruments|singular or plural}.",
      "Listening to music can {calms|calm|modal verb} us down.",
      "Some people play music {+to|infinitive marker} express their feelings.",
      "Learning an instrument takes time and {patient|patience|word form}.",
      "My brother plays the guitar and {sing|sings|subject–verb agreement} in a band.",
      "We can learn about a culture {through|unnecessary word} through its music.",
      "Music festivals bring people {apart|together|adverb or adjective}.",
      "Some songs are written {+in|preposition} languages we do not understand.",
      "Even so, we can still enjoy the {melodies|melody|singular or plural}.",
      "Music has the power {+to|infinitive marker} bring back memories.",
      "Many students listen to music while {do|doing|gerund or infinitive} homework.",
      "We should be careful not to play music too {loud|loudly|adverb or adjective}.",
      "Last month, I {attend|attended|verb tense} a concert with my family.",
      "I think life would be boring {with|without|preposition} music."
    ]
  },
  {
    id: "l2-17", level: 2, title: "Protecting the Environment", theme: "Environment", source: "HKAL-style · Use of English",
    lines: [
      "Protecting the environment is everyone's {responsibilities|responsibility|singular or plural}.",
      "We should reduce the amount of plastic we {uses|use|subject–verb agreement}.",
      "Carrying a reusable bag is a simple way {+to|infinitive marker} help.",
      "We should switch off lights when we leave {a|unnecessary word} a room.",
      "Saving water is important because fresh water is {limit|limited|word form}.",
      "Trees absorb carbon dioxide and {produces|produce|subject–verb agreement} oxygen.",
      "We should not cut down trees {with|unnecessary word} without a good reason.",
      "Air pollution affects the health {for|of|preposition} many people.",
      "Governments should pass laws {+to|infinitive marker} protect the environment.",
      "Every small action can add up {+to|preposition} a big change.",
      "We should buy products that are friendly {for|to|preposition} the environment.",
      "Recycling paper saves trees and {reduces|reduce|subject–verb agreement} waste.",
      "Some animals are in danger because of {lose|loss|word form} of habitat.",
      "Last year, my family {start|started|verb tense} composting at home.",
      "If we all work together, we can make {+a|article} difference."
    ]
  },
  {
    id: "l2-18", level: 2, title: "Volunteering", theme: "Community service", source: "HKDSE-style · Language Systems",
    lines: [
      "Volunteering is a meaningful way {+to|infinitive marker} spend our free time.",
      "It allows us to help others and {gains|gain|subject–verb agreement} experience.",
      "Many schools encourage students {+to|infinitive marker} join volunteer programmes.",
      "We can visit the elderly and chat {to|with|preposition} them.",
      "Helping others can give us a sense {of|unnecessary word} of satisfaction.",
      "Volunteer work teaches us to be {gratefully|grateful|adverb or adjective}.",
      "We should treat everyone we help {with|unnecessary word} with kindness.",
      "Some students help to clean {up|unnecessary word} up the beaches.",
      "Beach clean-ups protect marine {lives|life|singular or plural}.",
      "We can also tutor younger students {on|in|preposition} their studies.",
      "Volunteering looks good on our {records|record|singular or plural} too.",
      "However, the real reward is helping {other|others|pronoun}.",
      "Last summer, I {join|joined|verb tense} a volunteer group in my district.",
      "We raised money {to|for|preposition} a children's charity.",
      "Giving our time is often more valuable {then|than|word form} giving money."
    ]
  },
  {
    id: "l2-19", level: 2, title: "Technology in Daily Life", theme: "Technology", source: "HKDSE-style · Language Systems",
    lines: [
      "Technology has changed the way we {lives|live|word form} and work.",
      "We can now do many things {+with|preposition} just a few taps on a phone.",
      "Online shopping saves time and {moneys|money|singular or plural}.",
      "However, we should be careful {about|unnecessary word} about online scams.",
      "Smart home devices can control lights and {airs|air|singular or plural} conditioners.",
      "Some people worry that technology makes us {lazily|lazy|adverb or adjective}.",
      "We should find a balance between screen time and {reality|real|word form} life.",
      "Artificial intelligence is becoming more common {on|in|preposition} our lives.",
      "It can help doctors to diagnose {disease|diseases|singular or plural}.",
      "We must use new technology {responsible|responsibly|adverb or adjective}.",
      "Technology should serve people, not {controls|control|subject–verb agreement} them.",
      "Learning about technology is useful {to|for|preposition} our future careers.",
      "We should keep learning {+to|infinitive marker} keep up with changes.",
      "Last year, our school {introduce|introduced|verb tense} coding lessons.",
      "The future will be shaped {with|by|preposition} technology."
    ]
  },
  {
    id: "l2-20", level: 2, title: "My Dream Career", theme: "Future & careers", source: "HKCEE-style · Paper 1B Proofreading",
    lines: [
      "Everyone has dreams {for|about|preposition} their future career.",
      "I want {+to|infinitive marker} become a nurse when I grow up.",
      "Nurses take care of sick {peoples|people|singular or plural}.",
      "They work hard and must be {patience|patient|word form}.",
      "My aunt is a nurse and she {love|loves|subject–verb agreement} her job.",
      "She says helping patients recover gives her great {satisfy|satisfaction|word form}.",
      "To become a nurse, I need {+to|infinitive marker} study science subjects.",
      "I should also improve my English {+because|conjunction} it is important.",
      "Nurses need good communication {skill|skills|singular or plural}.",
      "I plan to volunteer at a hospital {+to|infinitive marker} gain experience.",
      "Working in healthcare is challenging {but|unnecessary word} but rewarding.",
      "We should choose a career that matches our {interest|interests|singular or plural}.",
      "Hard work and determination can help us {achieving|achieve|gerund or infinitive} our goals.",
      "Last year, I {join|joined|verb tense} the school's first-aid club.",
      "I believe I can make {+a|article} difference in people's lives."
    ]
  }
];

if (typeof module !== "undefined" && module.exports) {
  module.exports = LEVEL_2;
}

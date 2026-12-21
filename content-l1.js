/*
 * Level 1 content — 20 passages, 15 lines each (one wrong word per line).
 * Markers: {wrong|correct|tag}  — see parser.js for the full format.
 */
const LEVEL_1 = [
  {
    id: "l1-1", level: 1, title: "My Favourite Hobby", theme: "School & leisure", source: "HKCEE-style · Paper 1B Proofreading",
    lines: [
      "Reading is one of my favourite {hobby.|hobbies.|singular or plural}.",
      "I usually spend two {hour|hours|singular or plural} reading every day.",
      "Books {takes|take|subject–verb agreement} me to different worlds.",
      "My mother often buys new books for {I.|me.|pronoun}.",
      "Reading {help|helps|subject–verb agreement} me to relax after school.",
      "I want to {becoming|become|gerund or infinitive} a writer in the future.",
      "I have {writed|written|verb tense} two short stories for my class.",
      "My favourite author {write|writes|subject–verb agreement} exciting adventure stories.",
      "I enjoy {to borrow|borrowing|gerund or infinitive} books from the school library.",
      "Sometimes my eyes get {tire|tired|word form} after reading for a long time.",
      "My parents encourage me to read {much|more|comparative or superlative} books.",
      "I like stories that {is|are|subject–verb agreement} full of adventure and mystery.",
      "A good book can {teaches|teach|modal verb} us important lessons about life.",
      "Last month, I {finish|finished|verb tense} a very long novel about the sea.",
      "I think reading is {a|the|article} best way to learn new things."
    ]
  },
  {
    id: "l1-2", level: 1, title: "A Day at the Beach", theme: "Leisure & holidays", source: "HKCEE-style · Paper 1B Proofreading",
    lines: [
      "Last Sunday, my family and I {go|went|verb tense} to the beach.",
      "The weather {were|was|subject–verb agreement} sunny and hot.",
      "We {swim|swam|verb tense} in the sea for two hours.",
      "My brother {builds|built|verb tense} a big sandcastle near the water.",
      "After that, we {eat|ate|verb tense} our lunch under a tall tree.",
      "We {bring|brought|verb tense} sandwiches, fruit and cold drinks.",
      "My sister collected many beautiful {shell|shells|singular or plural}.",
      "The sea water was clean and {comfortable|comfortably|adverb or adjective} cool.",
      "We {plays|played|verb tense} beach volleyball in the afternoon.",
      "My father taught me to swim {good|well|adverb or adjective}.",
      "We should always swim in {a|the|article} safe area with a lifeguard.",
      "I forgot to put on sunscreen, so my skin {get|got|verb tense} red.",
      "There {was|were|subject–verb agreement} many people on the beach.",
      "In the evening, we watched the {sunsets|sunset|singular or plural} together.",
      "We returned home {happy|happily|adverb or adjective} after a wonderful day."
    ]
  },
  {
    id: "l1-3", level: 1, title: "Saving the Environment", theme: "Environment", source: "HKDSE-style · Language Systems",
    lines: [
      "Pollution is a serious problem in many {city.|cities.|singular or plural}.",
      "Factories {produces|produce|subject–verb agreement} a lot of waste every day.",
      "We should not {threw|throw|modal verb} rubbish into the sea.",
      "Recycling can {helps|help|modal verb} to save natural resources.",
      "Planting trees {make|makes|subject–verb agreement} our city greener.",
      "If everyone {do|does|subject–verb agreement} their part, the world will be better.",
      "We can use public transport {in|to|preposition} reduce air pollution.",
      "Turning off the lights {save|saves|subject–verb agreement} a lot of energy.",
      "Plastic bags are harmful {for|to|preposition} the environment.",
      "Many animals lose their homes {so|because|conjunction} of deforestation.",
      "We should buy products with {less|fewer|comparative or superlative} packages.",
      "It is important {protect|to protect|gerund or infinitive} our planet.",
      "Our school {have|has|subject–verb agreement} started many green programmes.",
      "Last year, my school {plant|planted|verb tense} one hundred trees.",
      "Everyone can make a {different|difference|word form} by taking small actions."
    ]
  },
  {
    id: "l1-4", level: 1, title: "Healthy Eating", theme: "Health", source: "HKDSE-style · Language Systems",
    lines: [
      "Eating a balanced diet {are|is|subject–verb agreement} important for our health.",
      "We should eat more fruit and {vegetable.|vegetables.|singular or plural}.",
      "Fast food {contain|contains|subject–verb agreement} too much fat and salt.",
      "Drinking water helps our body to function {good|well|adverb or adjective}.",
      "We should not skip breakfast because it {give|gives|subject–verb agreement} us energy.",
      "A healthy lifestyle can {prevents|prevent|modal verb} many diseases.",
      "My mother cooks {deliciously|delicious|adverb or adjective} meals at home.",
      "We should eat {slow|slowly|adverb or adjective} and enjoy our food.",
      "Too much sugar is bad {to|for|preposition} our teeth.",
      "Vegetables are rich in vitamins and {mineral.|minerals.|singular or plural}.",
      "I try to drink at {less|least|word form} eight glasses of water a day.",
      "Eating regular meals helps us to stay {health|healthy|word form}.",
      "Snacks like chips and candy {has|have|subject–verb agreement} little nutrition.",
      "Last week, I {try|tried|verb tense} a new kind of healthy soup.",
      "A good breakfast gives us a strong {starting|start|word form} to the day."
    ]
  },
  {
    id: "l1-5", level: 1, title: "My School Library", theme: "School & reading", source: "HKCEE-style · Paper 1B Proofreading",
    lines: [
      "Our school library {have|has|subject–verb agreement} more than ten thousand books.",
      "It is open {on|from|preposition} Monday to Friday after school.",
      "I usually borrow two or three {book|books|singular or plural} every week.",
      "The librarian helps us to find the books we {wants|want|subject–verb agreement}.",
      "We must keep quiet {at|in|preposition} the library.",
      "The library {become|became|verb tense} very popular after the renovation.",
      "There is a quiet corner {which|where|relative pronoun} we can study.",
      "Students can use computers to search {to|for|preposition} information.",
      "I enjoy {to read|reading|gerund or infinitive} magazines about science.",
      "The reading room is always clean and {tidily|tidy|adverb or adjective}.",
      "Borrowing books is free {of|for|preposition} all students.",
      "We should return books {in|on|preposition} time.",
      "Reading widely can {improves|improve|modal verb} our writing skills.",
      "Yesterday, I {find|found|verb tense} an interesting book about space.",
      "The library is a wonderful {places|place|singular or plural} to learn."
    ]
  },
  {
    id: "l1-6", level: 1, title: "My Family", theme: "Family life", source: "HKCEE-style · Paper 1B Proofreading",
    lines: [
      "There {is|are|subject–verb agreement} five people in my family.",
      "My father works {like|as|preposition} a doctor in a public hospital.",
      "My mother is a teacher who {teach|teaches|subject–verb agreement} English.",
      "My elder sister {study|studies|subject–verb agreement} at a university.",
      "My younger brother and I often {plays|play|subject–verb agreement} together.",
      "We have dinner {in|at|preposition} seven o'clock every evening.",
      "On Sundays, we like to go {to|for|preposition} a picnic in the park.",
      "My grandparents live {to|with|preposition} us and tell us stories.",
      "My mother cooks delicious food {to|for|preposition} the whole family.",
      "I help my father {washing|wash|gerund or infinitive} the car on weekends.",
      "My family {are|is|subject–verb agreement} very important to me.",
      "We always celebrate birthdays {happy|happily|adverb or adjective} together.",
      "Last year, we {travel|travelled|verb tense} to Japan for a holiday.",
      "My parents encourage me to study {hardly|hard|adverb or adjective}.",
      "I am lucky to have a loving and {support|supportive|word form} family."
    ]
  },
  {
    id: "l1-7", level: 1, title: "Keeping a Pet", theme: "Animals & pets", source: "HKCEE-style · Paper 1B Proofreading",
    lines: [
      "Many people in Hong Kong keep {pet|pets|singular or plural} at home.",
      "My family has a small dog {call|called|verb tense} Lucky.",
      "We {get|got|verb tense} him from an animal shelter last year.",
      "Lucky {are|is|subject–verb agreement} friendly and full of energy.",
      "I take him for a walk {two|twice|word form} every day.",
      "He likes to {chasing|chase|gerund or infinitive} birds in the park.",
      "Taking care of a pet {require|requires|subject–verb agreement} a lot of time.",
      "We must feed him and give him clean {waters|water|singular or plural}.",
      "Pets can help us to feel {more happy|happier|comparative or superlative} and less lonely.",
      "I learned to be responsible {from|for|preposition} looking after Lucky.",
      "We should never {hurts|hurt|modal verb} animals.",
      "Last month, Lucky {learn|learned|verb tense} a new trick.",
      "He can sit and shake hands {by|with|preposition} his paw.",
      "Having a pet is a big {responsible|responsibility|word form}.",
      "I think everyone should be kind {for|to|preposition} animals."
    ]
  },
  {
    id: "l1-8", level: 1, title: "The Mid-Autumn Festival", theme: "Festivals", source: "HKDSE-style · Language Systems",
    lines: [
      "The Mid-Autumn Festival {fall|falls|subject–verb agreement} in autumn.",
      "It is one of the most important {festival|festivals|singular or plural} in Hong Kong.",
      "Families get together {for|to|preposition} enjoy the full moon.",
      "We {eats|eat|subject–verb agreement} mooncakes and many kinds of fruit.",
      "Children carry colourful lanterns {in|at|preposition} night.",
      "My family usually {have|has|subject–verb agreement} a big dinner.",
      "We watch the moon and {tells|tell|subject–verb agreement} stories.",
      "The festival symbolises reunion and {happy|happiness|word form}.",
      "I like the lanterns because they are {beautifully|beautiful|adverb or adjective}.",
      "People give mooncakes as {gift|gifts|singular or plural} to relatives.",
      "The moon looks especially {brightly|bright|adverb or adjective} on this night.",
      "We should be {carefully|careful|adverb or adjective} with candles and fire.",
      "Last year, I {make|made|verb tense} a lantern with my father.",
      "The festival reminds us to {treasures|treasure|word form} our family.",
      "I always look forward {for|to|preposition} this special day."
    ]
  },
  {
    id: "l1-9", level: 1, title: "Chinese New Year", theme: "Festivals", source: "HKDSE-style · Language Systems",
    lines: [
      "Chinese New Year is the {big|biggest|comparative or superlative} festival in China.",
      "It usually {come|comes|subject–verb agreement} in January or February.",
      "People clean their houses {after|before|preposition} the festival begins.",
      "We decorate our home with red {couplet|couplets|singular or plural}.",
      "Red is a lucky colour that {bring|brings|subject–verb agreement} good fortune.",
      "Children receive red packets {to|from|preposition} their parents.",
      "We wear new clothes and {visits|visit|subject–verb agreement} our relatives.",
      "During the festival, we eat many delicious {dish|dishes|singular or plural}.",
      "The lion dance is always {excited|exciting|word form} to watch.",
      "People set off firecrackers to {scares|scare|gerund or infinitive} away bad luck.",
      "I enjoy {to receive|receiving|gerund or infinitive} lucky money.",
      "We should greet our elders {polite|politely|adverb or adjective}.",
      "The holiday usually {last|lasts|subject–verb agreement} for several days.",
      "Last year, my family {visit|visited|verb tense} our grandmother in the New Territories.",
      "Chinese New Year is a time for family and {celebrate|celebration|word form}."
    ]
  },
  {
    id: "l1-10", level: 1, title: "Our Sports Day", theme: "School & sport", source: "HKCEE-style · Paper 1B Proofreading",
    lines: [
      "Our school held its sports day {in|on|preposition} a sunny Saturday.",
      "All the students {was|were|subject–verb agreement} very excited.",
      "I took part {on|in|preposition} the one hundred metre race.",
      "My best friend {wins|won|verb tense} the long jump competition.",
      "The cheering team shouted {loud|loudly|adverb or adjective} for us.",
      "We wore our house colours {of|with|preposition} pride.",
      "Running in the relay {require|requires|subject–verb agreement} teamwork.",
      "I practised very hard {to|for|preposition} several weeks before the day.",
      "Winning is not as important {than|as|conjunction} taking part.",
      "The teachers encouraged us to do our {good|best|comparative or superlative}.",
      "After the events, there {were|was|subject–verb agreement} a prize ceremony.",
      "I felt proud when I {receive|received|verb tense} a medal.",
      "Sports help us to stay healthy and {making|make|gerund or infinitive} friends.",
      "Everyone should do some exercise {regular|regularly|adverb or adjective}.",
      "Our sports day was a great {succeed|success|word form}."
    ]
  },
  {
    id: "l1-11", level: 1, title: "A Camping Trip", theme: "Outdoor adventure", source: "HKCEE-style · Paper 1B Proofreading",
    lines: [
      "Last weekend, my classmates and I {go|went|verb tense} camping.",
      "We chose a campsite {nearly|near|preposition} a quiet river.",
      "Everyone {bring|brought|verb tense} a tent and a sleeping bag.",
      "Setting up a tent is {hard|harder|comparative or superlative} than it looks.",
      "We collected dry wood {for|to|preposition} make a campfire.",
      "The sky was full of bright {star|stars|singular or plural} at night.",
      "We cooked noodles and {roasts|roasted|verb tense} some sausages.",
      "The food tasted {deliciously|delicious|adverb or adjective} in the fresh air.",
      "We told stories and {sings|sang|verb tense} songs around the fire.",
      "In the morning, I {hear|heard|verb tense} birds singing in the trees.",
      "Camping {teach|teaches|subject–verb agreement} us to work in a team.",
      "We must keep the campsite clean and {tidily|tidy|adverb or adjective}.",
      "Everyone should {learns|learn|modal verb} some basic outdoor skills.",
      "We packed up and {leave|left|verb tense} early the next morning.",
      "I will never {forgot|forget|word form} this wonderful trip."
    ]
  },
  {
    id: "l1-12", level: 1, title: "Going Shopping", theme: "Daily life", source: "HKDSE-style · Language Systems",
    lines: [
      "I like to go shopping {to|with|preposition} my mother at the weekend.",
      "There are many big shopping {mall|malls|singular or plural} in Hong Kong.",
      "The shops are always crowded and {noise|noisy|word form}.",
      "My mother is good at finding cheap {price|prices|singular or plural}.",
      "We bought a new pair of shoes {to|for|preposition} my brother.",
      "I prefer {pay|paying|gerund or infinitive} with an electronic wallet.",
      "Shop assistants should treat customers {polite|politely|adverb or adjective}.",
      "We should compare prices {after|before|preposition} we buy anything.",
      "Too much shopping can {wastes|waste|modal verb} our money.",
      "It is wise to buy things we really {need|needs|subject–verb agreement}.",
      "Last week, I {buy|bought|verb tense} a birthday present for my friend.",
      "The mall has a food court {which|where|relative pronoun} we can eat.",
      "We usually take the MTR {for|to|preposition} avoid the traffic.",
      "Shopping can be fun {unless|if|conjunction} we spend wisely.",
      "I {learn|learned|verb tense} to save money for things I really want."
    ]
  },
  {
    id: "l1-13", level: 1, title: "A Rainy Day", theme: "Daily life", source: "HKCEE-style · Paper 1B Proofreading",
    lines: [
      "It {were|was|subject–verb agreement} raining heavily yesterday morning.",
      "The rain {begun|began|verb tense} while I was walking to school.",
      "I forgot to bring my umbrella, so I {get|got|verb tense} wet.",
      "Many students were late {because|because of|conjunction} the rain.",
      "The streets were covered {by|with|preposition} puddles of water.",
      "Cars moved {slow|slowly|adverb or adjective} through the flooded roads.",
      "Rain is important {for|to|preposition} plants and crops.",
      "Without rain, the land would become very {dryly|dry|adverb or adjective}.",
      "During the typhoon, we should stay {at|in|preposition} a safe place.",
      "The weather report said the rain would {stops|stop|verb tense} by evening.",
      "I like the sound of rain {in|on|preposition} the window.",
      "After the rain, the air feels fresh and {cleanly|clean|adverb or adjective}.",
      "We can see a beautiful rainbow {at|in|preposition} the sky.",
      "Rainy days are good for staying home and {read|reading|gerund or infinitive}.",
      "Every season {have|has|subject–verb agreement} its own beauty."
    ]
  },
  {
    id: "l1-14", level: 1, title: "My Neighbourhood", theme: "Community", source: "HKDSE-style · Language Systems",
    lines: [
      "I have lived in my neighbourhood {since|for|preposition} ten years.",
      "It is a quiet and {peace|peaceful|word form} place to live.",
      "There is a park {which|where|relative pronoun} children can play.",
      "Many neighbours {knows|know|subject–verb agreement} each other well.",
      "We have a small market {nearly|near|preposition} our building.",
      "The market sells fresh {vegetable|vegetables|singular or plural} and fruit.",
      "In the morning, elderly people {does|do|subject–verb agreement} exercise in the park.",
      "There are several good restaurants {on|in|preposition} the area.",
      "I enjoy {to walk|walking|gerund or infinitive} around the neighbourhood.",
      "The community centre offers many {activity|activities|singular or plural}.",
      "We should keep our neighbourhood clean and {safety|safe|word form}.",
      "Being a good neighbour means helping {each|one|pronoun} another.",
      "Last year, we {celebrate|celebrated|verb tense} the Mid-Autumn Festival together.",
      "A friendly neighbourhood makes people feel {happily|happy|adverb or adjective}.",
      "I am glad to live in such a caring {communities|community|singular or plural}."
    ]
  },
  {
    id: "l1-15", level: 1, title: "Using Technology", theme: "Technology", source: "HKDSE-style · Language Systems",
    lines: [
      "Technology {play|plays|subject–verb agreement} an important role in our lives.",
      "We use smartphones to communicate {to|with|preposition} our friends.",
      "The internet gives us access {for|to|preposition} a world of information.",
      "Students can learn many things {in|on|preposition} the internet.",
      "However, we should use technology {wise|wisely|adverb or adjective}.",
      "Spending too much time online can {harms|harm|modal verb} our health.",
      "My eyes feel {tiring|tired|word form} after using the computer for hours.",
      "We should take regular {break|breaks|singular or plural} from our screens.",
      "Technology helps doctors to {saves|save|gerund or infinitive} many lives.",
      "It also allows people to work {at|from|preposition} home.",
      "Online learning became popular {for|during|preposition} the pandemic.",
      "We must protect our personal {informations|information|singular or plural}.",
      "Last year, I {learn|learned|verb tense} to make a simple website.",
      "Technology is a useful tool {unless|if|conjunction} we use it carefully.",
      "The future will bring even more amazing {invention|inventions|singular or plural}."
    ]
  },
  {
    id: "l1-16", level: 1, title: "My Favourite Movie", theme: "Entertainment", source: "HKCEE-style · Paper 1B Proofreading",
    lines: [
      "My favourite movie {are|is|subject–verb agreement} an animated film about a lion.",
      "I first {watch|watched|verb tense} it when I was eight years old.",
      "The story {teach|teaches|subject–verb agreement} us about courage and friendship.",
      "The main character is a young lion {call|called|verb tense} Simba.",
      "The music in the film is very {moved|moving|word form}.",
      "I have seen the film {much|many|comparative or superlative} times.",
      "Watching movies can help us to {relaxes|relax|gerund or infinitive} after school.",
      "I prefer watching movies {in|at|preposition} home with my family.",
      "The cinema has a very large {screens|screen|singular or plural}.",
      "We should not talk {while|during|preposition} the movie.",
      "A good story makes us think and {feeling|feel|word form} deeply.",
      "My friends and I often discuss the movies we {sees|see|subject–verb agreement}.",
      "Last weekend, I {go|went|verb tense} to the cinema with my classmates.",
      "Movies are a wonderful form {for|of|preposition} entertainment.",
      "I hope to {becoming|become|word form} a film director one day."
    ]
  },
  {
    id: "l1-17", level: 1, title: "Learning Music", theme: "Music & arts", source: "HKDSE-style · Language Systems",
    lines: [
      "I have been learning the piano {since|for|preposition} five years.",
      "My music teacher {are|is|subject–verb agreement} patient and encouraging.",
      "I {practises|practise|subject–verb agreement} the piano every day after dinner.",
      "Playing music {help|helps|subject–verb agreement} me to relax.",
      "I enjoy {to play|playing|gerund or infinitive} both classical and pop songs.",
      "Learning a new song takes a lot of {patient|patience|word form}.",
      "Last month, I {take|took|verb tense} part in a school concert.",
      "I felt nervous but {exciting|excited|word form} before the performance.",
      "The audience clapped {loud|loudly|adverb or adjective} when I finished.",
      "Music connects people from different {culture|cultures|singular or plural}.",
      "My favourite composer {are|is|subject–verb agreement} Beethoven.",
      "Listening to music can {improves|improve|modal verb} our mood.",
      "I want to join the school {orchestras|orchestra|singular or plural} next year.",
      "Playing an instrument requires {regularly|regular|adverb or adjective} practice.",
      "Music brings joy {for|to|preposition} people everywhere."
    ]
  },
  {
    id: "l1-18", level: 1, title: "Doing Charity Work", theme: "Community service", source: "HKCEE-style · Paper 1B Proofreading",
    lines: [
      "My classmates and I joined a charity {activities|activity|singular or plural} last month.",
      "We helped to collect money {to|for|preposition} poor families.",
      "Volunteering {are|is|subject–verb agreement} a meaningful way to spend time.",
      "We visited an elderly home and {talks|talked|verb tense} to the old people.",
      "The elderly residents {was|were|subject–verb agreement} happy to see us.",
      "We performed songs and {give|gave|verb tense} them small gifts.",
      "Helping others makes us feel {warmly|warm|adverb or adjective} inside.",
      "We should care {for|about|preposition} people in need.",
      "Even small acts of kindness can {makes|make|modal verb} a big difference.",
      "The charity event raised a lot of {moneys|money|singular or plural}.",
      "I learned to be {gratefully|grateful|adverb or adjective} for what I have.",
      "Many people donated food and {cloth|clothes|singular or plural}.",
      "Last year, our school {organise|organised|verb tense} a flag-selling day.",
      "Doing good for others is {it|its|pronoun} own reward.",
      "I plan to continue {volunteer|volunteering|gerund or infinitive} in the future."
    ]
  },
  {
    id: "l1-19", level: 1, title: "My Summer Holiday", theme: "Holidays", source: "HKDSE-style · Language Systems",
    lines: [
      "Last summer, my family and I {travel|travelled|verb tense} to Thailand.",
      "It {were|was|subject–verb agreement} my first time visiting the country.",
      "We stayed in a hotel {nearly|near|preposition} the beach.",
      "The weather was hot and {sun|sunny|adverb or adjective} every day.",
      "We went swimming and {rides|rode|verb tense} on an elephant.",
      "The local food was spicy but very {taste|tasty|word form}.",
      "I tried many new {dish|dishes|singular or plural} during the trip.",
      "We visited some beautiful temples and {takes|took|verb tense} many photos.",
      "Travelling is a great way to learn {for|about|preposition} other cultures.",
      "I bought some souvenirs {to|for|preposition} my friends.",
      "The trip was relaxing and {enjoy|enjoyable|word form}.",
      "We should respect the local customs when we {travels|travel|subject–verb agreement}.",
      "I made many happy {memory|memories|singular or plural} on this holiday.",
      "Learning a few local words {are|is|subject–verb agreement} useful.",
      "I look forward to my next {adventures|adventure|singular or plural}."
    ]
  },
  {
    id: "l1-20", level: 1, title: "My Favourite Food", theme: "Food & culture", source: "HKCEE-style · Paper 1B Proofreading",
    lines: [
      "My favourite food {are|is|subject–verb agreement} rice noodles with beef.",
      "It is a popular dish {on|in|preposition} Hong Kong.",
      "The noodles are soft and the soup is very {taste|tasty|word form}.",
      "My grandmother {cook|cooks|subject–verb agreement} this dish very well.",
      "She uses fresh beef and many kinds of {vegetable|vegetables|singular or plural}.",
      "I usually eat it {at|for|preposition} lunch at the weekend.",
      "The restaurant near my home {serve|serves|subject–verb agreement} the best noodles.",
      "We should eat {an|a|article} balanced diet, not just our favourite food.",
      "Too much oily food is bad {to|for|preposition} our health.",
      "Cooking at home is often {healthy|healthier|comparative or superlative} than eating out.",
      "I want to learn how to {cooking|cook|gerund or infinitive} this dish myself.",
      "Last month, I {try|tried|verb tense} to make it with my mother.",
      "The soup was too {salt|salty|word form} because I added too much sauce.",
      "Food brings people {apart|together|adverb or adjective}.",
      "I think sharing a meal is a wonderful way to show {loving|love|word form}."
    ]
  }
];

if (typeof module !== "undefined" && module.exports) {
  module.exports = LEVEL_1;
}

/* mem321.en.js — 由 assemble_en.py 產生（題庫：bank/321-psalms.json ＋ mem_en_code.js）。請勿手改；要改題庫改 JSON、要改程式改 mem_en_code.js，再重新組裝。 */
const MEM_BOOK = "Psalms", MEM_REF = "Psalm", MEM_ABBR = ["Ps", "Psalms"], MEM_UNIT = "Psalm", MEM_APP = "321 Psalms Study Notes";
const MEM_BANK = {
  1: { ask: ["What is the blessed man’s delight?", 2, 2], cloze: ["law", "streams of water"],
       keys: [["Law", "Meditating on the LORD’s law day and night", "1:2"], ["Tree", "Like a tree planted by the streams of water", "1:3"], ["Way", "The LORD knows the way of the righteous", "1:6"]],
       pic: "A great tree planted by the streams of water: its roots reach into the water, its branches are full of fruit, and its leaves are fresh and green." },
  2: { ask: ["What are all those who take refuge in him?", 12, 12], cloze: ["fear", "take refuge"],
       keys: [["Laugh", "He who sits in the heavens will laugh", "2:4"], ["Son", "The LORD said, “You are my son”", "2:7"], ["Refuge", "Blessed are all those who take refuge in him", "2:12"]],
       pic: "The Lord on his throne in heaven sits at ease and smiles, while the kings of the nations on earth stand in a ring making an uproar; one person quietly slips into the shadow of the throne." },
  3: { ask: ["He laid himself down and slept, and he awakened. Who sustains him?", 5, 5], cloze: ["laid myself down and slept", "tens of thousands"],
       keys: [["Shield", "The LORD is a shield around me", "3:3"], ["Sleep", "I laid myself down and slept. I awakened", "3:5"], ["Salvation", "Salvation belongs to the LORD", "3:8"]],
       pic: "Many shadows surround a small bed, and the person on it sleeps in peace; a great shield stands all around the bed, and light shines from it." },
  4: { ask: ["What is the psalmist to do when he is on his bed?", 4, 4], cloze: ["new wine", "safety"],
       keys: [["Relief", "Give me relief from my distress", "4:1"], ["Search", "Search your own heart on your bed", "4:4"], ["Safety", "You make me live in safety", "4:8"]],
       pic: "A quiet bed at night, with moonlight outside the window; beside the pillow are a cup of new wine and a handful of grain, and the person on the bed sleeps with a smile." },
  5: { ask: ["What does the psalmist say he will do before the LORD in the morning?", 3, 3], cloze: ["morning", "watch expectantly"],
       keys: [["Morning", "In the morning I will lay my requests before you", "5:3"], ["Loving kindness", "In the abundance of your loving kindness I will come into your house", "5:7"], ["Shield", "Favor surrounds him as with a shield", "5:12"]],
       pic: "The first light of morning shines in through the window; an open Bible lies on the table, and beside it someone clasps both hands, as if a shield were all around." },
  6: { ask: ["What does the psalmist say the LORD has heard?", 9, 9], cloze: ["weeping", "accepts"],
       keys: [["Tears", "Every night I flood my bed with my tears", "6:6"], ["Heal", "The LORD, heal me", "6:2"], ["Heard", "The LORD has heard the voice of my weeping", "6:8"]],
       pic: "A person sits weeping on the edge of the bed at night; a hand reaches out from the light and gently holds up his face." },
  7: { ask: ["What does the psalmist say to the LORD in verse 1?", 1, 1], cloze: ["refuge", "lion"],
       keys: [["Refuge", "I take refuge in you", "7:1"], ["Searched", "The righteous God searches minds and hearts", "7:9"], ["Thanks", "I will give thanks to the LORD according to his righteousness", "7:17"]],
       pic: "A person hides in a strong cave in the mountain, while shadows come chasing outside; inside the cave a lamp shines on his heart." },
  8: { ask: ["Considering the heavens, the moon and the stars, what does the psalmist ask about man?", 4, 4], cloze: ["think", "crowned"],
       keys: [["Majestic", "How majestic is your name in all the earth", "8:1"], ["Heavens", "I consider your heavens, the work of your fingers", "8:3"], ["Crown", "You crowned him with glory and honor", "8:5"]],
       pic: "A night sky full of stars and the moon; below, a tiny person looks up, and on his head is a crown made of light." },
  9: { ask: ["What does the psalmist say the LORD will also be for the oppressed?", 9, 9], cloze: ["high tower", "trust"],
       keys: [["Thanks", "I will give thanks to the LORD with my whole heart", "9:1"], ["Tower", "A high tower for the oppressed", "9:9"], ["Hope", "The hope of the poor shall not perish forever", "9:18"]],
       pic: "A high tower with the oppressed standing on top of it and a river flowing below; he sings and proclaims at the same time." },
  10: { ask: ["Whom does the psalmist say the LORD helps?", 14, 14], cloze: ["your ear", "fatherless"],
       keys: [["Why", "Why do you stand far off?", "10:1"], ["In your hand", "You take it into your hand; you help the victim and the fatherless", "10:14"], ["King", "The LORD is King forever and ever", "10:16"]],
       pic: "A child stands far off, crying; a great King bends down from his throne and turns his ear to listen." },
  11: { ask: ["Where is the LORD’s throne?", 4, 4], cloze: ["throne", "eyes"],
       keys: [["Refuge", "In the LORD, I take refuge", "11:1"], ["Throne", "The LORD is on his throne in heaven", "11:4"], ["See", "The upright shall see his face", "11:7"]],
       pic: "A high throne in heaven, with a pair of eyes looking down from above; below, one person has not fled but stands there quietly." },
  12: { ask: ["What are the LORD’s words like?", 6, 6], cloze: ["flawless", "seven times"],
       keys: [["Silver", "As silver refined in a clay furnace, purified seven times", "12:6"], ["Groaning", "The groaning of the needy", "12:5"], ["Keep", "You will keep them", "12:7"]],
       pic: "Silver in the furnace fire is refined until it gleams; beside it an open Bible gives off the same light." },
  13: { ask: ["In what does the psalmist say his heart rejoices?", 5, 5], cloze: ["loving kindness", "sing"],
       keys: [["How long", "How long will you forget me?", "13:1"], ["Light", "Give light to my eyes", "13:3"], ["Sing", "I will sing to the LORD", "13:6"]],
       pic: "A person kneels at the window as the sky outside slowly brightens; his face turns from tears to singing." },
  14: { ask: ["What has the fool said in his heart?", 1, 1], cloze: ["salvation", "restores the fortunes"],
       keys: [["Fool", "The fool has said in his heart, “There is no God”", "14:1"], ["Seek", "To see if there were any who sought after God", "14:2"], ["Refuge", "The LORD is his refuge", "14:6"]],
       pic: "A pair of loving eyes in heaven looks down on the earth; on the earth one person lifts his head to seek, while another points at the empty air and shakes his head." },
  15: { ask: ["Who shall dwell in the LORD’s sanctuary?", 2, 2], cloze: ["what is right", "truth"],
       keys: [["Who", "Who shall dwell in your sanctuary?", "15:1"], ["Truth", "He speaks truth in his heart", "15:2"], ["Unshaken", "He who does these things shall never be shaken", "15:5"]],
       pic: "A person walks toward the tent on the hill with no gift in his hands, only an honest face; the door of the tent stands open for him." },
  16: { ask: ["What does the psalmist say the LORD assigned to him?", 5, 5], cloze: ["portion", "pleasant places"],
       keys: [["Portion", "The LORD assigned my portion and my cup", "16:5"], ["Before me", "I have set the LORD always before me", "16:8"], ["Path", "You will show me the path of life", "16:11"]],
       pic: "A green plot of land measured out with lines, lying in a pleasant place; a hand holds up a cup, and in the cup is light." },
  17: { ask: ["Under what does the psalmist ask God to hide him?", 8, 8], cloze: ["apple", "wings"],
       keys: [["Apple of the eye", "Keep me as the apple of your eye", "17:8"], ["Wings", "Hide me under the shadow of your wings", "17:8"], ["Face", "I shall see your face in righteousness", "17:15"]],
       pic: "Under one great outspread wing a person rests quietly; the light of the wing falls on his eyes." },
  18: { ask: ["What does the psalmist say to the LORD at the very beginning?", 1, 1], cloze: ["rock", "fortress"],
       keys: [["Love", "I love you, the LORD, my strength", "18:1"], ["Rock", "The LORD is my rock", "18:2"], ["Lamp", "You will light my lamp", "18:28"]],
       pic: "A person stands on a rock with a lamp in his hand, and the lamplight shines into the deep darkness." },
  19: { ask: ["What do the heavens declare?", 1, 1], cloze: ["restoring", "enlightening"],
       keys: [["Heavens", "The heavens declare the glory of God", "19:1"], ["Law", "The LORD’s law is perfect", "19:7"], ["Honey", "Sweeter also than honey", "19:10"]],
       pic: "In the blue sky the sun runs like a strong man; on the earth a Bible lies open, and honey flows from its pages." },
  20: { ask: ["What does the psalmist say some trust in?", 7, 7], cloze: ["chariots", "stand upright"],
       keys: [["Trouble", "May the LORD answer you in the day of trouble", "20:1"], ["Name", "We trust in the name of the LORD our God", "20:7"], ["Upright", "But we rise up, and stand upright", "20:8"]],
       pic: "Chariots and horses are lined up on one side; on the other side a crowd lifts up banners, and on the banners is written the name of God." },
  21: { ask: ["In what does the king rejoice?", 1, 1], cloze: ["strength", "salvation"],
       keys: [["Rejoice", "The king rejoices in your strength", "21:1"], ["Crown", "You set a crown of fine gold on his head", "21:3"], ["Trust", "The king trusts in the LORD", "21:7"]],
       pic: "A king wearing a golden crown lifts both hands high in joy; the golden light on his head is given from heaven." },
  22: { ask: ["What does the psalmist cry out to God at the very beginning?", 1, 1], cloze: ["forsaken", "groaning"],
       keys: [["Why", "My God, my God, why have you forsaken me?", "22:1"], ["Heard", "When the afflicted cried to him, he heard", "22:24"], ["Kingdom", "The kingdom is the LORD’s", "22:28"]],
       pic: "A person cries out in the dark, and his voice rises upward; in heaven an ear bends down toward him." },
  23: { ask: ["What is the LORD to me?", 1, 1], cloze: ["shepherd", "shadow of death"],
       keys: [["Shepherd", "The LORD is my shepherd", "23:1"], ["With me", "For you are with me", "23:4"], ["Overflow", "My cup runs over", "23:5"]],
       pic: "A shepherd leads his sheep across green pastures, and the sheep drink quietly; in the distance is the dark valley, and the shepherd’s staff shines ahead." },
  24: { ask: ["Who may ascend to the LORD’s hill?", 3, 4], cloze: ["clean hands and a pure heart", "falsehood"],
       keys: [["Belongs", "The earth is the LORD’s, with its fullness", "24:1"], ["Clean", "Clean hands and a pure heart", "24:4"], ["King", "The King of glory will come in", "24:7"]],
       pic: "A high city gate is being lifted up; outside, a King of glory comes walking in, and the people inside lift their heads to welcome him." },
  25: { ask: ["What does the psalmist ask the LORD to show him?", 4, 4], cloze: ["truth", "wait"],
       keys: [["Lift up", "To you I lift up my soul", "25:1"], ["Ways", "Show me your ways", "25:4"], ["Friendship", "The friendship of the LORD is with those who fear him", "25:14"]],
       pic: "A person stands at a fork in the road and looks up to heaven; from heaven a path of light comes down and points the way ahead." },
  26: { ask: ["What does the psalmist ask the LORD to do to him?", 2, 2], cloze: ["prove", "truth"],
       keys: [["Examine", "Examine me, the LORD, and prove me", "26:2"], ["Love", "I love the habitation of your house", "26:8"], ["Bless", "In the congregations I will bless the LORD", "26:12"]],
       pic: "A person whose hands have been washed clean stands on level ground, and before him is the house with its door open." },
  27: { ask: ["What is the one thing the psalmist says he will seek after?", 4, 4], cloze: ["all the days of my life", "beauty"],
       keys: [["Light", "The LORD is my light", "27:1"], ["Dwell", "To dwell in the LORD’s house all the days of my life", "27:4"], ["Wait", "Wait for the LORD", "27:14"]],
       pic: "In the dark of night a lamp shines before the tent; a person under the lamp lifts his head, and the light is reflected in his eyes." },
  28: { ask: ["What is the LORD to the psalmist?", 7, 7], cloze: ["Blessed", "shield"],
       keys: [["Silent", "My rock, do not be silent to me", "28:1"], ["Shield", "The LORD is my strength and my shield", "28:7"], ["Shepherd", "Be their shepherd, and bear them up forever", "28:9"]],
       pic: "A person lifts his hands and cries out toward the sanctuary; an answering voice comes from within it, and his face begins to smile." },
  29: { ask: ["What will the LORD give to his people?", 11, 11], cloze: ["King", "peace"],
       keys: [["Glory", "Ascribe to the LORD glory and strength", "29:1"], ["Voice", "The LORD’s voice is powerful", "29:4"], ["Peace", "The LORD will bless his people with peace", "29:11"]],
       pic: "Thunder roars over the great waters; a King sits enthroned above the waters, and a beam of light from the sky falls on the heads of the people." },
  30: { ask: ["Weeping may stay for the night, but what comes in the morning?", 5, 5], cloze: ["a moment", "a lifetime"],
       keys: [["Healed", "You have healed me", "30:2"], ["Morning", "Weeping may stay for the night, but joy comes in the morning", "30:5"], ["Dancing", "You have turned my mourning into dancing", "30:11"]],
       pic: "The dark night is almost over and morning light comes in through a window; the one wearing sackcloth takes it off and begins to dance." },
  31: { ask: ["What does the psalmist commend into the LORD’s hand?", 5, 5], cloze: ["spirit", "redeem"],
       keys: [["Commend", "Into your hand I commend my spirit", "31:5"], ["Hand", "My times are in your hand", "31:15"], ["Courage", "Take courage, all you who hope in the LORD", "31:24"]],
       pic: "Two great hands hold up a tiny point of light; that point of light is a person’s spirit, perfectly still." },
  32: { ask: ["What is said of the one whose disobedience is forgiven?", 1, 1], cloze: ["forgiven", "deceit"],
       keys: [["Forgiven", "Whose disobedience is forgiven, whose sin is covered", "32:1"], ["Confess", "I will confess my transgressions to the LORD", "32:5"], ["Hiding place", "You are my hiding place", "32:7"]],
       pic: "A person lays the heavy bundle from his back at God’s feet, stands up with ease, and smiles." },
  33: { ask: ["What does the psalmist say we should sing to the LORD?", 3, 3], cloze: ["word", "breath"],
       keys: [["Song", "Sing to him a new song", "33:3"], ["Made", "By the LORD’s word, the heavens were made", "33:6"], ["Shield", "He is our help and our shield", "33:20"]],
       pic: "A person holding a ten-stringed lyre sings toward a sky full of stars, and the sky answers with light." },
  34: { ask: ["To whom is the LORD near?", 18, 18], cloze: ["broken heart", "crushed spirit"],
       keys: [["Bless", "I will bless the LORD at all times", "34:1"], ["Taste", "Oh taste and see that the LORD is good", "34:8"], ["Near", "The LORD is near to those who have a broken heart", "34:18"]],
       pic: "A person holds a cup in both hands and tastes a mouthful of honey-like light, with tears in his eyes and a smile on his face." },
  35: { ask: ["What does the psalmist say his soul shall be in the LORD?", 9, 9], cloze: ["witnesses", "bereaving"],
       keys: [["Salvation", "Tell my soul, “I am your salvation”", "35:3"], ["Joyful", "My soul shall be joyful in the LORD", "35:9"], ["Righteousness", "My tongue shall talk about your righteousness all day long", "35:28"]],
       pic: "A person in the crowd hangs his head; a word comes from heaven, and he lifts his head with light on his face." },
  36: { ask: ["What does the psalmist say is with the LORD?", 9, 9], cloze: ["spring", "see light"],
       keys: [["Loving kindness", "Your loving kindness is in the heavens", "36:5"], ["Spring", "With you is the spring of life", "36:9"], ["Light", "In your light we will see light", "36:9"]],
       pic: "A river flows out of the light of heaven; by the river stands a tree, and a person bends down to drink." },
  37: { ask: ["What are we to commit to the LORD?", 5, 5], cloze: ["delight", "Commit"],
       keys: [["Commit", "Commit your way to the LORD", "37:5"], ["Rest", "Rest in the LORD, and wait patiently for him", "37:7"], ["Holds", "The LORD holds him up with his hand", "37:24"]],
       pic: "A person places a bundle of cares in God’s hand, sits down, and waits quietly." },
  38: { ask: ["In whom does the psalmist say he hopes?", 15, 15], cloze: ["hope", "answer"],
       keys: [["Burden", "My iniquities are like a heavy burden", "38:4"], ["Hope", "I hope in you, the LORD", "38:15"], ["Help", "Hurry to help me, Lord, my salvation", "38:22"]],
       pic: "A person carrying a heavy pack kneels before God, and a hand reaches out to take the pack from him." },
  39: { ask: ["In whom does the psalmist say his hope is?", 7, 7], cloze: ["wait", "hope"],
       keys: [["Watch", "I will watch my ways", "39:1"], ["Short", "You have made my days hand widths", "39:5"], ["Hope", "My hope is in you", "39:7"]],
       pic: "An open palm with one short line on it; the person beside it lifts his head and looks up to heaven." },
  40: { ask: ["Where does the psalmist say God’s law is?", 8, 8], cloze: ["ears", "law"],
       keys: [["Waited", "I waited patiently for the LORD", "40:1"], ["Song", "He has put a new song in my mouth", "40:3"], ["Heart", "Your law is within my heart", "40:8"]],
       pic: "A person is pulled up out of a miry pit, stands on a rock, and sings a new song." },
  41: { ask: ["What is said of the one who considers the poor?", 1, 1], cloze: ["considers", "deliver"],
       keys: [["Consider", "Blessed is he who considers the poor", "41:1"], ["Sustain", "The LORD will sustain him on his sickbed", "41:3"], ["Integrity", "You uphold me in my integrity", "41:12"]],
       pic: "A sick person lies in bed; a hand straightens his bedding for him, and a warm lamp stands by the bedside." },
  42: { ask: ["To what does the psalmist compare his soul’s panting after God?", 1, 1], cloze: ["pants", "living God"],
       keys: [["Thirst", "As the deer pants for the water brooks, so my soul pants after you", "42:1"], ["Tears", "My tears have been my food day and night", "42:3"], ["Hope", "Hope in God!", "42:5"]],
       pic: "A deer stands beside the water brook and lowers its head to drink, and the water reflects the light of heaven." },
  43: { ask: ["What does the psalmist ask God to send out to lead him?", 3, 3], cloze: ["light", "altar"],
       keys: [["Light", "Send out your light and your truth", "43:3"], ["Harp", "I will praise you on the harp", "43:4"], ["Hope", "Hope in God!", "43:5"]],
       pic: "A person holds a harp, and before him a path of light leads to the altar on the hill." },
  44: { ask: ["What does the psalmist say their fathers have told them?", 1, 1], cloze: ["all day long", "slaughter"],
       keys: [["Told", "Our fathers have told us", "44:1"], ["Forgotten", "Yet we haven’t forgotten you", "44:17"], ["Redeem", "Redeem us for your loving kindness’ sake", "44:26"]],
       pic: "An old man by the fire tells the story to the children; the firelight shines on the children’s faces, and the stars in the sky are listening too." },
  45: { ask: ["What does the psalmist say his heart overflows with?", 1, 1], cloze: ["throne", "anointed"],
       keys: [["Theme", "My heart overflows with a noble theme", "45:1"], ["Throne", "Your throne is forever and ever", "45:6"], ["Righteousness", "You have loved righteousness, and hated wickedness", "45:7"]],
       pic: "A pen writes beautiful words on the page; beside it a king sits on an everlasting throne, with the gleam of the oil of gladness on his head." },
  46: { ask: ["What does God tell us to do?", 10, 10], cloze: ["still", "exalted"],
       keys: [["Refuge", "God is our refuge", "46:1"], ["With us", "The LORD of Armies is with us", "46:7"], ["Still", "Be still, and know that I am God", "46:10"]],
       pic: "The waves of the sea roar and the mountains shake; on the shore an elderly man sits quietly, and behind him the city of God shines." },
  47: { ask: ["What does the psalmist call all the nations to do?", 1, 1], cloze: ["clap", "great King"],
       keys: [["Clap", "Oh clap your hands, all you nations", "47:1"], ["King", "He is a great King over all the earth", "47:2"], ["Understanding", "Sing praises with understanding", "47:7"]],
       pic: "A great crowd arrives from every direction, clapping their hands and shouting toward the throne." },
  48: { ask: ["What does the psalmist say the LORD is?", 1, 1], cloze: ["palaces", "guide"],
       keys: [["Great", "Great is the LORD", "48:1"], ["Thought", "We have thought about your loving kindness in the middle of your temple", "48:9"], ["Guide", "He will be our guide even to death", "48:14"]],
       pic: "A city on a high mountain, with its temple buildings shining; an elderly man leads a child by the hand toward the city gate." },
  49: { ask: ["What does the psalmist say God will redeem?", 15, 15], cloze: ["redeem", "receive"],
       keys: [["Wisdom", "My mouth will speak words of wisdom", "49:3"], ["Redeem", "God will redeem my soul", "49:15"], ["Carry", "When he dies he will carry nothing away", "49:17"]],
       pic: "One hand holds gold coins; another hand, reaching down from heaven, takes hold of a person’s soul." },
  50: { ask: ["What sacrifice does God say to offer to him?", 14, 14], cloze: ["thanksgiving", "Call on me"],
       keys: [["Thanksgiving", "Offer to God the sacrifice of thanksgiving", "50:14"], ["Call", "Call on me in the day of trouble", "50:15"], ["Honor", "And you will honor me", "50:15"]],
       pic: "A person brings the word “thanks” as a gift, holding it up to God in both hands; God’s hand reaches down from heaven toward him." },
  51: { ask: ["What does the psalmist ask God to create in him?", 10, 10], cloze: ["clean heart", "right spirit"],
       keys: [["Mercy", "Have mercy on me according to your loving kindness", "51:1"], ["Clean", "Create in me a clean heart", "51:10"], ["Spirit", "The sacrifices of God are a broken spirit", "51:17"]],
       pic: "A person kneels, holding a heart in both hands, and God’s hand gently washes that heart pure white." },
  52: { ask: ["What does the psalmist say he is like?", 8, 8], cloze: ["olive tree", "loving kindness"],
       keys: [["Endures", "God’s loving kindness endures continually", "52:1"], ["Tree", "Like a green olive tree in God’s house", "52:8"], ["Thanks", "I will give you thanks forever", "52:9"]],
       pic: "A green olive tree grows beside the house of God, thick with branches and leaves, and under the tree someone is giving thanks." },
  53: { ask: ["What has the fool said in his heart?", 1, 1], cloze: ["Zion", "glad"],
       keys: [["Fool", "The fool has said in his heart, “There is no God”", "53:1"], ["Seek", "To see if there are any who seek after God", "53:2"], ["Glad", "Jacob shall rejoice, and Israel shall be glad", "53:6"]],
       pic: "A pair of eyes in heaven searches downward; on the earth one person lifts his head and raises his hands toward heaven." },
  54: { ask: ["What does the psalmist say God is to him?", 4, 4], cloze: ["helper", "sustains"],
       keys: [["Name", "Save me, God, by your name", "54:1"], ["Helper", "God is my helper", "54:4"], ["Offering", "With a free will offering, I will sacrifice to you", "54:6"]],
       pic: "A lonely person, and a hand from the light holding him up at the waist; in his hands he carries a small free will offering." },
  55: { ask: ["What does the psalmist urge us to cast on the LORD?", 22, 22], cloze: ["burden", "sustain"],
       keys: [["Wings", "Oh that I had wings like a dove!", "55:6"], ["Cry", "Evening, morning, and at noon, I will cry out in distress", "55:17"], ["Cast", "Cast your burden on the LORD", "55:22"]],
       pic: "A dove flies off into the distance; a heavy bundle is let down from the dove’s back and caught by a pair of hands." },
  56: { ask: ["What does the psalmist say he will do when he is afraid?", 3, 3], cloze: ["trust", "not be afraid"],
       keys: [["Afraid", "When I am afraid, I will put my trust in you", "56:3"], ["Tears", "You put my tears into your container", "56:8"], ["Light", "To walk before God in the light of the living", "56:13"]],
       pic: "A container hangs from God’s hand, and inside it are shining tears, gathered drop by drop." },
  57: { ask: ["What does the psalmist say about his heart?", 7, 7], cloze: ["steadfast", "Wake up"],
       keys: [["Shadow", "In the shadow of your wings, I will take refuge", "57:1"], ["Steadfast", "My heart is steadfast, God", "57:7"], ["Loving kindness", "Your great loving kindness reaches to the heavens", "57:10"]],
       pic: "A pair of great wings is spread wide, and under them a person stands quietly; there is a song in his mouth, and the lute and harp are at his side." },
  58: { ask: ["At the end of the psalm, what does it say men shall say?", 11, 11], cloze: ["reward", "judges"],
       keys: [["Question", "Do you indeed speak righteousness, silent ones?", "58:1"], ["Reward", "Most certainly there is a reward for the righteous", "58:11"], ["Judges", "Most certainly there is a God who judges the earth", "58:11"]],
       pic: "A pair of scales is set in heaven with a hand steadying it, and the people on earth look up and wait." },
  59: { ask: ["What does the psalmist say he will sing aloud of in the morning?", 16, 16], cloze: ["morning", "refuge"],
       keys: [["High", "Set me on high", "59:1"], ["Morning", "I will sing aloud of your loving kindness in the morning", "59:16"], ["Tower", "You have been my high tower", "59:16"]],
       pic: "The light of early morning falls on a high tower, and on the tower a person opens his mouth and sings aloud." },
  60: { ask: ["What does the psalmist say is vain?", 11, 11], cloze: ["vain", "do valiantly"],
       keys: [["Restore", "Restore us, again", "60:1"], ["Banner", "You have given a banner to those who fear you", "60:4"], ["Through God", "Through God we will do valiantly", "60:12"]],
       pic: "A banner waves in the wind; under it a small group of people, hand in hand, look up to heaven." },
  61: { ask: ["From where does the psalmist say he will call to God when his heart is overwhelmed?", 2, 2], cloze: ["overwhelmed", "rock"],
       keys: [["Overwhelmed", "When my heart is overwhelmed", "61:2"], ["Refuge", "You have been a refuge for me", "61:3"], ["Dwell", "I will dwell in your tent forever", "61:4"]],
       pic: "A person stands at the end of the earth and lifts his head to call toward heaven, and a high rock comes down from heaven." },
  62: { ask: ["In whom alone does the psalmist say his soul rests?", 1, 1], cloze: ["silent", "high tower"],
       keys: [["Wait", "My soul is silent, waiting for God alone", "62:1"], ["Rock", "He alone is my rock", "62:2"], ["Pour out", "Pour out your heart before him", "62:8"]],
       pic: "A person sits on a rock with eyes closed, a calm face, and a slight smile on his lips." },
  63: { ask: ["What does the psalmist say God’s loving kindness is better than?", 3, 3], cloze: ["loving kindness", "life"],
       keys: [["Thirst", "In a dry and weary land, where there is no water, my soul thirsts for you", "63:1"], ["Loving kindness", "Your loving kindness is better than life", "63:3"], ["Close", "My soul stays close to you", "63:8"]],
       pic: "In a desolate wilderness a person lifts up his face, and clear water comes down from heaven to moisten his lips." },
  64: { ask: ["What does the psalmist ask God to hear in his complaint?", 1, 1], cloze: ["declare", "take refuge"],
       keys: [["Complaint", "Hear my voice, God, in my complaint", "64:1"], ["Hide", "Hide me", "64:2"], ["Declare", "They shall declare the work of God", "64:9"]],
       pic: "A person huddles in a hidden place, with the shadows of many arrows outside; a hand gently covers his head." },
  65: { ask: ["How does the psalm address God?", 2, 2], cloze: ["crown", "grace"],
       keys: [["Prayer", "You who hear prayer", "65:2"], ["River", "The river of God is full of water", "65:9"], ["Crown", "You crown the year with your grace", "65:11"]],
       pic: "A calendar of the year wearing a golden crown; there is grain in the fields, and the river runs full." },
  66: { ask: ["What does the psalmist say all the earth should do toward God?", 1, 1], cloze: ["declare", "cried"],
       keys: [["Shout", "Make a joyful shout to God, all the earth!", "66:1"], ["Abundance", "But you brought us to the place of abundance", "66:12"], ["Listened", "Most certainly, God has listened", "66:19"]],
       pic: "People of all the earth lift both hands and shout for joy; the sea is parted, and the crowd walks across on dry land." },
  67: { ask: ["What does the psalmist ask God to do for us?", 1, 1], cloze: ["bless", "all nations"],
       keys: [["Bless", "May God bless us", "67:1"], ["Known", "That your way may be known on earth", "67:2"], ["Praise", "Let all the peoples praise you", "67:3"]],
       pic: "God’s face shines like the sun, and people of every kind on the earth lift their heads and shout for joy together." },
  68: { ask: ["What is God in his holy habitation?", 5, 5], cloze: ["fatherless", "families"],
       keys: [["Father", "God in his holy habitation is a father of the fatherless", "68:5"], ["Family", "God sets the lonely in families", "68:6"], ["Burdens", "The Lord, who daily bears our burdens", "68:19"]],
       pic: "A loving father opens his arms wide, and the fatherless, the widows, and the lonely walk one by one into a house with its lamps lit." },
  69: { ask: ["Why does the psalmist ask God to save him?", 1, 1], cloze: ["prayer", "abundance"],
       keys: [["Waters", "Save me, for the waters have come up to my neck", "69:1"], ["Loving kindness", "Your loving kindness is good", "69:16"], ["Magnify", "I will magnify him with thanksgiving", "69:30"]],
       pic: "A person stands in deep water with both hands lifted high, and a rope comes down from heaven." },
  70: { ask: ["What does the psalmist say God is to him?", 5, 5], cloze: ["poor and needy", "delay"],
       keys: [["Hurry", "Hurry, God, to deliver me", "70:1"], ["Exalted", "Let God be exalted!", "70:4"], ["Help", "You are my help and my deliverer", "70:5"]],
       pic: "A person stretches out his hand as far as it will go; a hand from heaven reaches swiftly toward him, and the two hands are about to clasp." },
  71: { ask: ["What does the psalmist say the Lord GOD has been to him from his youth?", 5, 5], cloze: ["taught", "gray-haired"],
       keys: [["Youth", "You are my confidence from my youth", "71:5"], ["Old age", "Don’t reject me in my old age", "71:9"], ["Declare", "Declaring your strength to the next generation", "71:18"]],
       pic: "A white-haired old man holds a child by the hand and points the child to the light in heaven." },
  72: { ask: ["What will he do when the needy cries?", 12, 12], cloze: ["deliver", "precious"],
       keys: [["Righteousness", "He will judge your people with righteousness", "72:2"], ["Pity", "He will have pity on the poor and needy", "72:13"], ["Name", "His name endures forever", "72:17"]],
       pic: "A king bends down and lifts up a poor man, and the people nearby are all smiling." },
  73: { ask: ["What does the psalmist say God is to him?", 26, 26], cloze: ["fails", "portion"],
       keys: [["Slipped", "My steps had nearly slipped", "73:2"], ["Sanctuary", "Until I entered God’s sanctuary", "73:17"], ["Portion", "God is my portion", "73:26"]],
       pic: "A person walks to the edge of the rock and his foot almost slips, but a hand takes firm hold of his right hand." },
  74: { ask: ["What does the psalmist say God has been to him from of old?", 12, 12], cloze: ["of old", "salvation"],
       keys: [["Why", "Why have you rejected us forever?", "74:1"], ["King", "God is my King of old", "74:12"], ["Praise", "Let the poor and needy praise your name", "74:21"]],
       pic: "A sanctuary in ruins; beside it a person looks up to heaven, where a King sits enthroned, and light shines on the ruins." },
  75: { ask: ["Who alone is the judge, putting down one and lifting up another?", 7, 7], cloze: ["judge", "puts down"],
       keys: [["Thanks", "We give thanks to you, God", "75:1"], ["Judge", "But God is the judge", "75:7"], ["Sing", "I will sing praises to the God of Jacob", "75:9"]],
       pic: "One pair of great hands lifts a person up high, and another pair gently sets another person down low; both of them look toward heaven." },
  76: { ask: ["When God arose to judgment, whom did he arise to save?", 8, 8], cloze: ["judgment", "humble"],
       keys: [["Known", "In Judah, God is known", "76:1"], ["Dwelling", "His dwelling place is in Zion", "76:2"], ["Save", "To save all the humble ones of the earth", "76:8"]],
       pic: "A shining tabernacle on Mount Zion; all around below the mountain, people lift their heads and come to know him." },
  77: { ask: ["What does the psalmist say he will remember?", 11, 11], cloze: ["wonders", "meditate"],
       keys: [["Cry", "I cry to God for help", "77:1"], ["Remember", "I will remember your wonders of old", "77:11"], ["Flock", "Like a flock", "77:20"]],
       pic: "At night a person sits by the window and opens an old diary, and on every page is the print of God’s hand." },
  78: { ask: ["What does the psalmist say they will tell to the generation to come?", 4, 4], cloze: ["hide", "telling"],
       keys: [["Tell", "Telling to the generation to come the praises of the LORD", "78:4"], ["Merciful", "But he, being merciful, forgave iniquity", "78:38"], ["Shepherd", "He was their shepherd according to the integrity of his heart", "78:72"]],
       pic: "An old man sits by the fire telling stories, and the children sitting around him listen wide-eyed, completely absorbed." },
  79: { ask: ["For the sake of what does the psalmist ask God to help them?", 9, 9], cloze: ["pasture", "all generations"],
       keys: [["How long", "How long, the LORD?", "79:5"], ["Help", "Help us for the glory of your name", "79:9"], ["Sheep", "We, the sheep of your pasture, will give you thanks", "79:13"]],
       pic: "A flock of sheep stands in the pasture with the shepherd in front, and the sheep lift their heads toward the shepherd." },
  80: { ask: ["What does the psalmist ask God to do to them?", 3, 3], cloze: ["Turn", "shine"],
       keys: [["Shepherd", "Shepherd of Israel, you who lead Joseph like a flock", "80:1"], ["Turn", "Turn us again", "80:3"], ["Vine", "You brought a vine out of Egypt", "80:8"]],
       pic: "A shepherd stands on the hill, and the flock turns back to look at him; his face shines like the sun." },
  81: { ask: ["What does God tell you to do, so that he will fill it?", 10, 10], cloze: ["land of Egypt", "Open your mouth wide"],
       keys: [["Shout", "Make a joyful shout to the God of Jacob", "81:1"], ["Open", "Open your mouth wide, and I will fill it", "81:10"], ["Honey", "I will satisfy you with honey out of the rock", "81:16"]],
       pic: "A person opens his mouth wide, and a handful of wheat and honey falls from heaven, filling his hands." },
  82: { ask: ["Whom does God say to defend?", 3, 3], cloze: ["Defend", "Rescue"],
       keys: [["Judge", "God presides in the great assembly. He judges among the gods", "82:1"], ["Rescue", "Rescue the weak and needy", "82:4"], ["Arise", "Arise, God, judge the earth", "82:8"]],
       pic: "A judge sits in a high seat with the needy standing before him; the judge comes down from his high place and lifts them up." },
  83: { ask: ["What does the psalmist ask God not to do?", 1, 1], cloze: ["seek", "Most High"],
       keys: [["Silent", "God, don’t keep silent", "83:1"], ["Alliance", "They have conspired together with one mind and form an alliance", "83:5"], ["Know", "That they may know that you are the Most High over all the earth", "83:18"]],
       pic: "In a noisy crowd one lonely person at prayer lifts his head and cries out; the clouds in the sky split open, and a beam of light shines down." },
  84: { ask: ["What does the psalmist say the LORD’s dwellings are like?", 1, 1], cloze: ["A day", "doorkeeper"],
       keys: [["Dwelling", "How lovely are your dwellings", "84:1"], ["Sparrow", "The sparrow has found a home", "84:3"], ["Day", "A day in your courts is better than a thousand elsewhere", "84:10"]],
       pic: "A little sparrow flies into the house of God and builds a nest beside the altar; at the door a doorkeeper smiles as he keeps watch." },
  85: { ask: ["What do mercy and truth do?", 10, 10], cloze: ["meet together", "kissed"],
       keys: [["Forgiven", "You have forgiven the iniquity of your people", "85:2"], ["Meet", "Mercy and truth meet together", "85:10"], ["Way", "Righteousness goes before him, and prepares the way for his steps", "85:13"]],
       pic: "Two travelers stand at a crossroads, one named Mercy and one named Truth, and the two meet and shake hands." },
  86: { ask: ["What does the psalmist say the Lord is?", 5, 5], cloze: ["truth", "undivided"],
       keys: [["Hear", "Hear, the LORD, and answer me", "86:1"], ["Good", "For you, Lord, are good", "86:5"], ["Undivided", "Make my heart undivided to fear your name", "86:11"]],
       pic: "A servant lifts his head to look at his Lord, and the Lord bends down and turns his ear to listen, the two of them face to face." },
  87: { ask: ["What will those who sing and those who dance all say?", 7, 7], cloze: ["sing", "springs"],
       keys: [["Mountain", "His foundation is in the holy mountains", "87:1"], ["Loves", "The LORD loves the gates of Zion", "87:2"], ["Springs", "All my springs are in you", "87:7"]],
       pic: "A city on a mountain with its gates open; people from every direction go in singing and dancing, and in the middle of the city is a spring." },
  88: { ask: ["When does the psalmist say he has cried before God?", 1, 1], cloze: ["day and night", "Turn your ear"],
       keys: [["Cried", "I have cried day and night before you", "88:1"], ["Hands", "I have called on you daily; I have spread out my hands to you", "88:9"], ["Morning", "In the morning, my prayer comes before you", "88:13"]],
       pic: "A person in the darkness still holds up both hands, and on the horizon there is a faint thread of light." },
  89: { ask: ["What does the psalmist say he will sing of forever?", 1, 1], cloze: ["faithfulness", "all generations"],
       keys: [["Sing", "I will sing of the loving kindness of the LORD", "89:1"], ["Foundation", "Righteousness and justice are the foundation of your throne", "89:14"], ["Light", "They walk in the light of your presence", "89:15"]],
       pic: "A person walks in the light with a child, and the two of them sing with one voice." },
  90: { ask: ["What does the psalmist ask God to teach us?", 12, 12], cloze: ["count", "wisdom"],
       keys: [["Dwelling", "You have been our dwelling place for all generations", "90:1"], ["Count", "Teach us to count our days", "90:12"], ["Work", "Establish the work of our hands", "90:17"]],
       pic: "A person holds a calendar in his hands with every day marked off; he lifts his head, and in the distance a home is shining." },
  91: { ask: ["Where will he who dwells in the secret place of the Most High rest?", 1, 1], cloze: ["shadow", "fortress"],
       keys: [["Secret place", "He who dwells in the secret place of the Most High", "91:1"], ["Feathers", "He will cover you with his feathers", "91:4"], ["Answer", "He will call on me, and I will answer him", "91:15"]],
       pic: "A great bird spreads its wings and the little birds hide under its feathers; outside there is wind and rain, but inside it is very quiet." },
  92: { ask: ["Like what shall the righteous flourish?", 12, 12], cloze: ["palm tree", "courts"],
       keys: [["Morning", "To proclaim your loving kindness in the morning", "92:2"], ["Palm", "The righteous shall flourish like the palm tree", "92:12"], ["Fruit", "They will still produce fruit in old age", "92:14"]],
       pic: "A tall palm tree planted beside the house of God, full of fruit, and beside it a white-haired old man smiles." },
  93: { ask: ["From when does the psalmist say the LORD’s throne is established?", 2, 2], cloze: ["many waters", "is mighty"],
       keys: [["Reigns", "The LORD reigns!", "93:1"], ["Throne", "Your throne is established from long ago", "93:2"], ["Mighty", "The LORD on high is mighty", "93:4"]],
       pic: "A King clothed with majesty sits on high; under his feet are the surging great waters, and the waves have all grown still." },
  94: { ask: ["When the psalmist said, “My foot is slipping!” what held him up?", 18, 18], cloze: ["loving kindness", "comforts"],
       keys: [["Shine", "Shine out", "94:1"], ["Held", "Your loving kindness held me up", "94:18"], ["Comfort", "Your comforts delight my soul", "94:19"]],
       pic: "A person’s foot slips on the road, and a hand holds him up firmly; beside him is a comforting light." },
  95: { ask: ["What does the psalmist say you must not do?", 8, 8], cloze: ["pasture", "harden your heart"],
       keys: [["Sing", "Let’s sing to the LORD", "95:1"], ["Worship", "Oh come, let’s worship and bow down", "95:6"], ["Hear", "Today, oh that you would hear his voice!", "95:7"]],
       pic: "A person kneels on the mountainside, his heart as soft as clay; there is a voice from heaven, and he turns his ear to listen." },
  96: { ask: ["What does the psalmist call us to sing to the LORD?", 1, 1], cloze: ["new song", "marvelous works"],
       keys: [["New", "Sing to the LORD a new song", "96:1"], ["Proclaim", "Proclaim his salvation from day to day", "96:2"], ["Declare", "Declare his glory among the nations", "96:3"]],
       pic: "People of every kind stand around in a circle, all singing a new song with one voice, and the song flies out in every direction." },
  97: { ask: ["What should all who love the LORD do?", 10, 10], cloze: ["hate evil", "preserves"],
       keys: [["Rejoice", "The LORD reigns! Let the earth rejoice!", "97:1"], ["Foundation", "Righteousness and justice are the foundation of his throne", "97:2"], ["Light", "Light is sown for the righteous", "97:11"]],
       pic: "A world in darkness, and a beam of light pouring down from heaven; there are smiles on the faces of the righteous." },
  98: { ask: ["What does the psalmist call us to sing to the LORD?", 1, 1], cloze: ["salvation", "faithfulness"],
       keys: [["New", "Sing to the LORD a new song", "98:1"], ["Seen", "All the ends of the earth have seen the salvation of our God", "98:3"], ["Clap", "Let the rivers clap their hands", "98:8"]],
       pic: "The sea and the mountains clap their hands like people, the sound of trumpets is in the sky, and everyone shouts for joy together." },
  99: { ask: ["What does the psalmist say the LORD, our God, is?", 9, 9], cloze: ["Exalt", "is holy!"],
       keys: [["Reigns", "The LORD reigns!", "99:1"], ["Justice", "He loves justice and establishes equity", "99:4"], ["Holy", "The LORD, our God, is holy", "99:9"]],
       pic: "A holy King sits on his throne; beside him are Moses, Aaron, and Samuel, and all the people bow down." },
  100: { ask: ["The psalmist says we are his people, and the sheep of his what?", 3, 3], cloze: ["made us", "pasture"],
       keys: [["Shout", "Shout for joy to the LORD, all you lands!", "100:1"], ["Sheep", "The sheep of his pasture", "100:3"], ["Good", "For the LORD is good", "100:5"]],
       pic: "A flock of sheep follows a little path and walks in through a wide-open gate; inside the gate is the shepherd, with a smile on his face." },
  101: { ask: ["With what kind of heart does the psalmist say he will walk within his house?", 2, 2], cloze: ["wisely", "perfect heart"],
       keys: [["Sing", "I will sing of loving kindness and justice", "101:1"], ["Way", "I will behave myself wisely in a perfect way", "101:2"], ["House", "I will walk within my house with a perfect heart", "101:2"]],
       pic: "A person hangs a sign on the door of his house with the word “Honest” written on it, and the family sits smiling around the table." },
  102: { ask: ["What does the psalmist say about God and his years?", 27, 27], cloze: ["forever", "all generations"],
       keys: [["Ear", "Turn your ear to me", "102:2"], ["Endure", "But you, the LORD, will endure forever", "102:12"], ["Destitute", "He has responded to the prayer of the destitute", "102:17"]],
       pic: "In the middle of drifting cloud and smoke stands a mountain that does not move, and from the mountain a hand reaches down to the ground." },
  103: { ask: ["How far does the psalmist say the LORD has removed our transgressions from us?", 12, 12], cloze: ["merciful", "iniquities"],
       keys: [["Praise", "Praise the LORD, my soul", "103:1"], ["Far", "So far has he removed our transgressions from us", "103:12"], ["Compassion", "Like a father has compassion on his children", "103:13"]],
       pic: "A light in the east and a light in the west with a long, long road between them, and a person lays down on the road the bundle from his back." },
  104: { ask: ["What does the psalmist exclaim about the LORD’s works?", 24, 24], cloze: ["wisdom", "riches"],
       keys: [["Clothed", "You are clothed with honor and majesty", "104:1"], ["Many", "How many are your works!", "104:24"], ["Sing", "I will sing to the LORD as long as I live", "104:33"]],
       pic: "Mountains, waters, birds, beasts, and fields: each one has a hand of light carefully feeding it." },
  105: { ask: ["What does the psalmist call us to do among the peoples?", 1, 1], cloze: ["Seek", "marvelous works"],
       keys: [["Thanks", "Give thanks to the LORD!", "105:1"], ["Seek", "Seek his face forever more", "105:4"], ["Covenant", "He has remembered his covenant forever", "105:8"]],
       pic: "A person holds a history book in his hands and tells it to the people gathered around him, and in its pages are many shining stories." },
  106: { ask: ["What does the psalmist say they have done together with their fathers?", 6, 6], cloze: ["sinned", "done wickedly"],
       keys: [["Good", "For he is good", "106:1"], ["Sinned", "We have sinned with our fathers", "106:6"], ["Saved", "He saved them for his name’s sake", "106:8"]],
       pic: "A long, long road with marker stones standing on both sides; the people on the road look back as they walk, picking up the LORD’s deeds one by one." },
  107: { ask: ["What did they do in their trouble?", 6, 6], cloze: ["cry", "haven"],
       keys: [["Redeemed", "Let the redeemed by the LORD say so", "107:2"], ["Cried", "They cried to the LORD in their trouble", "107:6"], ["Calm", "He makes the storm a calm, so that its waves are still", "107:29"]],
       pic: "A small boat in the wind and waves, with the people on board lifting both hands high; the wind stops, the waves grow still, and the boat comes in to its haven." },
  108: { ask: ["What does the psalmist say about his heart?", 1, 1], cloze: ["steadfast", "dawn"],
       keys: [["Steadfast", "My heart is steadfast, God", "108:1"], ["Wake up", "Wake up, harp and lyre!", "108:2"], ["Loving kindness", "Your loving kindness is great above the heavens", "108:4"]],
       pic: "Just at daybreak a person rises with harp and lyre in his arms, and the sound of the strings carries up to the sky." },
  109: { ask: ["The psalmist says they are his adversaries; but what is he doing?", 4, 4], cloze: ["in prayer", "evil for good"],
       keys: [["Prayer", "But I am in prayer", "109:4"], ["Bless", "They may curse, but you bless", "109:28"], ["Right hand", "He will stand at the right hand of the needy", "109:31"]],
       pic: "Many people surround one person, who bows his head in prayer; the Lord at his right hand steadies him by the shoulder." },
  110: { ask: ["Where does the LORD tell my Lord to sit?", 1, 1], cloze: ["right hand", "footstool"],
       keys: [["Right hand", "Sit at my right hand", "110:1"], ["Rod", "The rod of your strength sent out of Zion", "110:2"], ["Priest", "You are a priest forever in the order of Melchizedek", "110:4"]],
       pic: "A King sits on his throne with someone seated at his right hand, and the dew of early morning falls from the sky." },
  111: { ask: ["What does the psalm say the fear of the LORD is?", 10, 10], cloze: ["beginning", "understanding"],
       keys: [["Thanks", "I will give thanks to the LORD with my whole heart", "111:1"], ["Great", "The LORD’s works are great", "111:2"], ["Wisdom", "The fear of the LORD is the beginning of wisdom", "111:10"]],
       pic: "A person stands at a desk with his hand on an open book; there is light in its pages, and he begins to smile and give thanks." },
  112: { ask: ["What happens for the upright in the darkness?", 4, 4], cloze: ["darkness", "righteous"],
       keys: [["Delight", "He fears the LORD and delights greatly in his commandments", "112:1"], ["Light", "Light dawns in the darkness for the upright", "112:4"], ["Giving", "He has dispersed, he has given to the poor", "112:9"]],
       pic: "A person in the darkness carries a lamp, with light on his face; with his other hand he passes bread to someone by the roadside." },
  113: { ask: ["Whom does the LORD raise up out of the dust?", 7, 7], cloze: ["stoops down", "lifts up"],
       keys: [["Who", "Who is like the LORD, our God?", "113:5"], ["Stoops", "He stoops down to see in heaven and in the earth", "113:6"], ["Raises", "He raises up the poor out of the dust", "113:7"]],
       pic: "The Lord who is seated on high bends down and stretches out his hand to lift a poor man up out of the dust." },
  114: { ask: ["What did he turn the rock into?", 8, 8], cloze: ["Tremble", "spring"],
       keys: [["Went out", "Israel went out of Egypt", "114:1"], ["Fled", "The sea saw it, and fled", "114:3"], ["Spring", "He turned the flint into a spring of waters", "114:8"]],
       pic: "The dry rock splits open and clear water gushes out; the hills and the lambs dance together." },
  115: { ask: ["For the sake of what does the psalmist say glory is to be given to the LORD’s name?", 1, 1], cloze: ["glory", "truth"],
       keys: [["Glory", "Not to us be the glory", "115:1"], ["Heavens", "Our God is in the heavens", "115:3"], ["Trust", "Trust in the LORD!", "115:9"]],
       pic: "A person lifts a trophy high above his head with both hands raised, and a hand from heaven takes the trophy." },
  116: { ask: ["What question does the psalmist ask about repaying the LORD for all his benefits?", 12, 12], cloze: ["give", "cup of salvation"],
       keys: [["Love", "I love the LORD", "116:1"], ["Give", "What will I give to the LORD?", "116:12"], ["Cup", "I will take the cup of salvation", "116:13"]],
       pic: "A person lifts up a cup filled with light, his eyes looking toward heaven." },
  117: { ask: ["What does the psalmist call all the nations to do?", 1, 1], cloze: ["all you nations", "faithfulness"],
       keys: [["Nations", "Praise the LORD, all you nations!", "117:1"], ["Loving kindness", "His loving kindness is great toward us", "117:2"], ["Forever", "The LORD’s faithfulness endures forever", "117:2"]],
       pic: "A group of people of different skin colors and dress stand in a circle, all lifting their heads at once to praise toward heaven." },
  118: { ask: ["What day does the psalmist say this is?", 24, 24], cloze: ["cornerstone", "marvelous"],
       keys: [["Refuge", "It is better to take refuge in the LORD than to put confidence in man", "118:8"], ["Stone", "The stone which the builders rejected has become the cornerstone", "118:22"], ["Day", "This is the day that the LORD has made", "118:24"]],
       pic: "A stone the builders had tossed aside is set at the corner of the house and becomes the most important stone, and the people nearby marvel." },
  119: { ask: ["What does the psalmist say your word is to him?", 105, 105], cloze: ["feet", "path"],
       keys: [["Pure", "How can a young man keep his way pure?", "119:9"], ["Lamp", "Your word is a lamp to my feet", "119:105"], ["Sheep", "I have gone astray like a lost sheep", "119:176"]],
       pic: "A person walks a road at night carrying a lamp; the lamplight falls on a small patch before his feet, and the road opens up ahead of him one step at a time." },
  120: { ask: ["The psalmist says that in his distress he cried to the LORD. What did the LORD do?", 1, 1], cloze: ["distress", "deceitful"],
       keys: [["Answered", "He answered me", "120:1"], ["Lying", "Deliver my soul from lying lips", "120:2"], ["Peace", "I am for peace", "120:7"]],
       pic: "A person stands in a noisy crowd with palms pressed together and head bowed, and there is a soft light from heaven." },
  121: { ask: ["From whom does the psalmist say his help comes?", 2, 2], cloze: ["lift up my eyes", "made heaven and earth"],
       keys: [["Lift up", "I will lift up my eyes to the hills", "121:1"], ["Help", "My help comes from the LORD, who made heaven and earth", "121:2"], ["Keep", "The LORD will keep you", "121:7"]],
       pic: "A traveler stands at the foot of the hills and looks up toward them; a lamp is shining on the hill, and in heaven there is an eye that does not slumber." },
  122: { ask: ["What did they say to me that made me glad?", 1, 1], cloze: ["LORD’s house", "glad"],
       keys: [["Glad", "I was glad when they said, “Let’s go to the LORD’s house!”", "122:1"], ["Peace", "Pray for the peace of Jerusalem", "122:6"], ["Good", "I will seek your good", "122:9"]],
       pic: "A family walks hand in hand toward the city gate on the hill, with gladness on their faces." },
  123: { ask: ["With whose contempt does the psalmist say their soul is exceedingly filled?", 4, 4], cloze: ["mercy", "contempt"],
       keys: [["Lift up", "I lift up my eyes to you", "123:1"], ["Look", "So our eyes look to the LORD, our God", "123:2"], ["Mercy", "Have mercy on us", "123:3"]],
       pic: "A servant fixes his eyes on his master’s hand; the master’s hand reaches out to him, and there is light in its palm." },
  124: { ask: ["In whose name does the psalmist say our help is?", 8, 8], cloze: ["help", "made heaven and earth"],
       keys: [["On our side", "If it had not been the LORD who was on our side", "124:1"], ["Bird", "Our soul has escaped like a bird out of the fowler’s snare", "124:7"], ["Name", "Our help is in the LORD’s name", "124:8"]],
       pic: "A little bird flies out of the broken snare, and the sky is wide open." },
  125: { ask: ["What are those who trust in the LORD like?", 1, 1], cloze: ["Mount Zion", "surrounds"],
       keys: [["Mountain", "Those who trust in the LORD are as Mount Zion", "125:1"], ["Surround", "So the LORD surrounds his people", "125:2"], ["Peace", "Peace be on Israel", "125:5"]],
       pic: "One steady mountain with many mountains all around, encircling it; the people on the mountain stand secure." },
  126: { ask: ["What does the psalmist say will happen to those who sow in tears?", 5, 5], cloze: ["sow", "sheaves"],
       keys: [["Dream", "We were like those who dream", "126:1"], ["Tears", "Those who sow in tears", "126:5"], ["Reap", "Will reap in joy", "126:5"]],
       pic: "A farmer sows seed with tears running down his face; later he comes back with his arms full of sheaves and his face all smiles." },
  127: { ask: ["Unless the LORD builds the house, what becomes of those who build it?", 1, 1], cloze: ["in vain", "sleep"],
       keys: [["Build", "Unless the LORD builds the house", "127:1"], ["Sleep", "He gives sleep to his loved ones", "127:2"], ["Heritage", "Children are a heritage of the LORD", "127:3"]],
       pic: "A house is being built, and beside the workers stands an unseen Builder; at night the whole family sleeps in peace." },
  128: { ask: ["What does the psalm say of everyone who fears the LORD and walks in his ways?", 1, 1], cloze: ["fears", "labor"],
       keys: [["Blessed", "Blessed is everyone who fears the LORD, who walks in his ways", "128:1"], ["Table", "Your children around your table", "128:3"], ["See", "May you see the good of Jerusalem all the days of your life", "128:5"]],
       pic: "A large table with the whole family, old and young, seated around it; there are bread and grapes on the table, and everyone is smiling." },
  129: { ask: ["The psalmist says the enemies afflicted him many times; yet what was the outcome?", 2, 2], cloze: ["afflicted", "not prevailed"],
       keys: [["Youth", "From my youth up", "129:1"], ["Prevailed", "Yet they have not prevailed against me", "129:2"], ["Righteous", "The LORD is righteous", "129:4"]],
       pic: "A person with plow furrows on his back still stands up straight, his face turned toward the sunrise." },
  130: { ask: ["From where does the psalmist cry to the LORD?", 1, 1], cloze: ["kept a record", "forgiveness"],
       keys: [["Depths", "Out of the depths I have cried to you", "130:1"], ["Forgiveness", "But there is forgiveness with you", "130:4"], ["Longs", "My soul longs for the Lord", "130:6"]],
       pic: "A person at the bottom of a deep well looks up; there is a ring of light at the mouth of the well, and day is about to break." },
  131: { ask: ["What does the psalmist say his soul is like?", 2, 2], cloze: ["stilled", "mother"],
       keys: [["Heart", "My heart isn’t arrogant", "131:1"], ["Quiet", "I have stilled and quieted my soul", "131:2"], ["Hope", "Hope in the LORD", "131:3"]],
       pic: "A child leans against his mother’s breast and sleeps quietly, and the mother’s hand rests gently on him." },
  132: { ask: ["What does the psalmist ask the LORD to remember?", 1, 1], cloze: ["sworn", "testimony"],
       keys: [["Remember", "Remember David and all his affliction", "132:1"], ["Worship", "We will worship at his footstool", "132:7"], ["Satisfy", "I will satisfy her poor with bread", "132:15"]],
       pic: "A person has prepared a small dwelling place for God, with a lamp and bread inside, and beside it the poor are quietly eating." },
  133: { ask: ["What is it like for brothers to live together in unity?", 1, 1], cloze: ["unity", "pleasant"],
       keys: [["Unity", "Brothers living together in unity", "133:1"], ["Oil", "The precious oil on the head, running down on Aaron’s beard", "133:2"], ["Dew", "The dew of Hermon comes down on the hills of Zion", "133:3"]],
       pic: "A group of people sit together, with precious oil and the dew of early morning on their heads, all of them shoulder to shoulder and smiling." },
  134: { ask: ["To whom does the psalm say, “Praise the LORD”?", 1, 1], cloze: ["night", "Praise"],
       keys: [["Night", "The LORD’s servants stand by night in the LORD’s house", "134:1"], ["Lift up", "Lift up your hands in the sanctuary", "134:2"], ["Bless", "May the LORD bless you from Zion", "134:3"]],
       pic: "In the house of God at night a row of servants lift up both hands; the lamplight is warm, and the stars are outside the window." },
  135: { ask: ["What does the psalmist say the LORD is?", 3, 3], cloze: ["great", "all gods"],
       keys: [["Good", "The LORD is good", "135:3"], ["Great", "I know that the LORD is great", "135:5"], ["Name", "Your name endures forever", "135:13"]],
       pic: "Many people stand in the courts of the house, lifting their hands together in praise; light from the roof of the house reaches straight up to heaven." },
  136: { ask: ["What does the second half of every verse in Psalm 136 say?", 1, 1], cloze: ["Give thanks", "endures forever"],
       keys: [["Thanks", "Give thanks to the LORD", "136:1"], ["Remembered", "He remembered us in our low estate", "136:23"], ["Food", "He gives food to every creature", "136:25"]],
       pic: "Two people stand face to face; one says a line and the other answers with a line, and behind them stretches a long row of light." },
  137: { ask: ["Where does the psalmist say they hung up their harps?", 2, 2], cloze: ["willows", "foreign"],
       keys: [["Sat", "By the rivers of Babylon, there we sat down", "137:1"], ["Harps", "On the willows we hung up our harps", "137:2"], ["Remember", "If I forget you, Jerusalem", "137:5"]],
       pic: "A harp hangs on a willow by the river, and a group of people sit on the riverbank, facing the far distance." },
  138: { ask: ["What does the psalmist say the LORD will fulfill?", 8, 8], cloze: ["fulfill", "forsake"],
       keys: [["Thanks", "I will give you thanks with my whole heart", "138:1"], ["Lowly", "Though the LORD is high, yet he looks after the lowly", "138:6"], ["Fulfill", "The LORD will fulfill that which concerns me", "138:8"]],
       pic: "The Lord on high bends down and lifts up a tiny person in his hand, and that person looks up and smiles." },
  139: { ask: ["In what way does the psalmist ask God to lead him?", 24, 24], cloze: ["Search", "everlasting"],
       keys: [["Searched", "The LORD, you have searched me, and you know me", "139:1"], ["Wonderful", "I am fearfully and wonderfully made", "139:14"], ["Way", "Lead me in the everlasting way", "139:24"]],
       pic: "A person stands in the darkness, yet a soft light is all around him; a pair of eyes looks at him from heaven, full of tenderness." },
  140: { ask: ["What does the psalmist say he knows the LORD will do?", 12, 12], cloze: ["maintain the cause", "justice"],
       keys: [["Deliver", "Deliver me from the evil man", "140:1"], ["Covered", "You have covered my head", "140:7"], ["Cause", "The LORD will maintain the cause of the afflicted", "140:12"]],
       pic: "A person on the battlefield has a hand covering his head; swords and arrows fly all around, yet he is safe." },
  141: { ask: ["What does the psalmist ask the LORD to do for his mouth and his lips?", 3, 3], cloze: ["incense", "evening sacrifice"],
       keys: [["Incense", "Let my prayer be set before you like incense", "141:2"], ["Guard", "Set a watch before my mouth. Keep the door of my lips", "141:3"], ["Eyes", "My eyes are on you", "141:8"]],
       pic: "A thread of incense smoke rises from a pair of hands toward the sky; beside it a person closes his mouth and waits quietly." },
  142: { ask: ["What does the psalmist do before the LORD?", 2, 2], cloze: ["cried out", "portion"],
       keys: [["Cry", "I cry with my voice to the LORD", "142:1"], ["Pour out", "I pour out my complaint before him", "142:2"], ["Portion", "In the land of the living, you are my portion", "142:5"]],
       pic: "A person in a cave pours out his heart toward heaven; a beam of light comes in through the mouth of the cave and shines on his face." },
  143: { ask: ["What does the psalmist ask the LORD to teach him to do?", 10, 10], cloze: ["judgment", "righteous"],
       keys: [["Prayer", "Hear my prayer", "143:1"], ["Morning", "Cause me to hear your loving kindness in the morning", "143:8"], ["Will", "Teach me to do your will", "143:10"]],
       pic: "At the first light of morning a servant kneels to listen, and at his ear is one gentle word." },
  144: { ask: ["What does the psalmist say of the people whose God is the LORD?", 15, 15], cloze: ["situation", "whose God is the LORD"],
       keys: [["Rock", "Blessed be the LORD, my rock", "144:1"], ["Breath", "Man is like a breath", "144:4"], ["Blessed", "Blessed are the people whose God is the LORD", "144:15"]],
       pic: "On a person’s hand is a single breath, drifting lightly upward; he lifts his head, and there a rock stands firm." },
  145: { ask: ["What is the LORD to all who call on him in truth?", 18, 18], cloze: ["near", "truth"],
       keys: [["Great", "Great is the LORD", "145:3"], ["Upholds", "The LORD upholds all who fall", "145:14"], ["Near", "The LORD is near to them", "145:18"]],
       pic: "A person has fallen to the ground, and a great hand reaches down from above and gently lifts him up." },
  146: { ask: ["What does the psalmist say he will do while he lives?", 2, 2], cloze: ["Blessed", "help"],
       keys: [["Life", "While I live, I will praise the LORD", "146:2"], ["Trust", "Don’t put your trust in princes", "146:3"], ["Fatherless", "He upholds the fatherless and widow", "146:9"]],
       pic: "An old man opens his mouth to sing; beside him a fatherless child and a widow are upheld by a pair of hands." },
  147: { ask: ["Whom does the LORD heal?", 3, 3], cloze: ["brokenhearted", "binds up"],
       keys: [["Heals", "He heals the brokenhearted", "147:3"], ["Stars", "He counts the number of the stars", "147:4"], ["Pleasure", "The LORD takes pleasure in those who fear him, in those who hope in his loving kindness", "147:11"]],
       pic: "A night sky full of stars; one hand binds up the wounds of a brokenhearted person, and the other hand counts the stars one by one." },
  148: { ask: ["The psalm says that he commanded, and then what happened?", 5, 5], cloze: ["exalted", "above the earth and the heavens"],
       keys: [["Heavens", "Praise the LORD from the heavens", "148:1"], ["Created", "He commanded, and they were created", "148:5"], ["Exalted", "His name alone is exalted", "148:13"]],
       pic: "Sun, moon, stars, mountains, trees, birds and beasts, and all people look up to heaven together and praise." },
  149: { ask: ["With what does the LORD crown the humble?", 4, 4], cloze: ["takes pleasure", "adorn"],
       keys: [["New", "Sing to the LORD a new song", "149:1"], ["Dance", "Let them praise his name in the dance", "149:3"], ["Adorn", "He will adorn the humble with salvation", "149:4"]],
       pic: "A group of people dance together with tambourines and harps in their hands; each one is wrapped in a shining garment called salvation." },
  150: { ask: ["At the end of the psalm, who is called to give praise?", 6, 6], cloze: ["breath", "praise"],
       keys: [["Sanctuary", "Praise God in his sanctuary", "150:1"], ["Music", "Praise him with the sounding of the trumpet; praise him with harp and lyre", "150:3"], ["Breath", "Let everything that has breath praise the LORD", "150:6"]],
       pic: "Trumpet, tambourine, harp, cymbals, and flute: all the instruments sound together, the people open their mouths to sing, and every breath that leaves their mouths is light." }
};
const MEM_TIPS = [
  ["Close the book and recall", "Recalling a lesson once with the book closed does more than reading it ten times. It is fine if nothing comes: that moment of straining to remember is the memory taking root."],
  ["Come back after a few days", "We forget fastest in the first day or two after reading. Pull it back just before it slips away and it stays much longer — which is why the reviews come 1, 3, 7, 21 and 60 days apart."],
  ["Less is more", "Take away just one key verse and three keys from each chapter. What you can hold is what you can carry."],
  ["Add a picture", "Words plus a picture give memory one more handle. Call up the picture, and the verse comes back with it."],
  ["Connect it to yourself", "Ask, “What does this have to do with me?” What touches your own life, the heart keeps without being told."],
  ["Tell one person", "You have really understood something when you can tell it to someone else. And the one doing the telling remembers it best."],
  ["Thirty seconds before sleep", "Run the key verse through your mind as you go to bed; while you sleep, your brain files it away for you."]
];

/* 321 Bible Study Notes · Keep it in your heart (mem321.en.js — English edition of mem321.js)
   通用程式：不含題庫、不寫死書卷名。上方開頭由 assemble_en.py 產生：
     MEM_BOOK（書名）、MEM_REF（引用經節時的書名，例：Psalm）、MEM_ABBR（金句出處裡出現的書名簡稱）、
     MEM_UNIT（Chapter／Psalm）、MEM_APP（App 名稱）、MEM_BANK（題庫）、MEM_TIPS（七個要訣）。
   進度存在 S.mem（cards／ch／streak），資料結構與卡片代號（n.v n.r n.k n.w n.qN）和中文版 mem321.js 相同。
   與主程式共用 $、esc、S、save、toast、R、go、render、meta、speak、D。 */
const MEM_IV = [1, 3, 7, 21, 60];          /* after the Nth good answer, come back in this many days */
const MEM_MAX = 12;                         /* cards per day — about three minutes */
const MEM_U = String(MEM_UNIT).toLowerCase();

function memRoot(){ S.mem = S.mem || {}; S.mem.cards = S.mem.cards || {}; S.mem.ch = S.mem.ch || {}; S.mem.streak = S.mem.streak || { d:'', n:0 }; return S.mem; }
function memCh(n){ const r = memRoot(); return r.ch[n] = r.ch[n] || { rec:'', when:'', act:'', on:false }; }
function memDay(off){ const d = new Date(); d.setDate(d.getDate() + (off || 0)); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
function memDiff(a, b){ const p = s => { const x = s.split('-'); return Date.UTC(+x[0], +x[1] - 1, +x[2]); }; return Math.round((p(a) - p(b)) / 86400000); }
function memPl(n, one, many){ return n + ' ' + (n === 1 ? one : many); }
function memRef(n){   /* "Phil 1:21" / "Ps 1:2--3" → "Philippians 1:21" / "Psalm 1:2–3" */
  let r = String(meta(n).mv.r).replace(/(\d+)--(\d+)/g, function(m, a, b){ return a === b ? a : a + '\u2013' + b; }).trim();
  const ab = [MEM_BOOK].concat(MEM_ABBR || []).sort((a, b) => b.length - a.length);
  for (let i = 0; i < ab.length; i++){ if (r.indexOf(ab[i] + ' ') === 0){ r = MEM_REF + r.slice(ab[i].length); break; } }
  return r;
}
function memAskRef(n){ const k = MEM_BANK[n].ask; return MEM_REF + ' ' + n + ':' + k[1] + (k[2] > k[1] ? '\u2013' + k[2] : ''); }
function memAskTxt(n){ const k = MEM_BANK[n].ask, t = D.txt[n] || []; return t.slice(k[1] - 1, k[2]).join(' '); }   /* the answer is the Bible text itself, never a paraphrase */
function memAskHtml(n){ return `<p style="margin:0">\u201C${esc(memAskTxt(n))}\u201D</p><p class="muted sm" style="margin:6px 0 0">${esc(memAskRef(n))}</p>`; }
function memQuiz(n){   /* recall questions come from PHP_ASSESS when the page has an English one; otherwise there are simply none */
  try { const q = (typeof PHP_ASSESS !== 'undefined' && PHP_ASSESS[n] && PHP_ASSESS[n].quiz) || []; return q.map(x => (x && !/[\u3400-\u9fff]/.test(String(x.q))) ? x : null); } catch(e){ return []; }
}
function memBlank(n){   /* each cloze phrase → a private-use placeholder, so a later phrase can never match inside an earlier one */
  let t = meta(n).mv.t;
  (MEM_BANK[n].cloze || []).forEach((w, i) => { const k = t.indexOf(w); if (k >= 0) t = t.slice(0, k) + String.fromCharCode(0xE000 + i) + t.slice(k + w.length); });
  return t;
}
function memGap(w){ const g = String(w).replace(/[^\s]/g, '_'); return g.length < 3 ? '___' : g; }
function memClozeHtml(n, open){
  const ref = memRef(n), i = ref.lastIndexOf(' '), bk = i < 0 ? '' : ref.slice(0, i), cv = ref.slice(i + 1), cz = MEM_BANK[n].cloze || [];   /* the reference is part of what we memorise: it is blanked too */
  return esc(memBlank(n)).replace(/[\uE000-\uE00F]/g, c => { const w = esc(cz[c.charCodeAt(0) - 0xE000]); return open ? `<b class="mem-hit">${w}</b>` : `<span class="mem-gap">${memGap(w)}</span>`; })
    + `<span class="mem-ref">${esc(bk)} ${open ? `<b class="mem-hit">${esc(cv)}</b>` : '<span class="mem-gap">__:__</span>'}</span>`;
}
function memVerseHtml(n){ return `${esc(meta(n).mv.t)}<span class="mem-ref">${esc(memRef(n))}</span>`; }
function memWho(n){ const b = MEM_BANK[n]; return (b && b.who) ? `<p class="muted sm mem-who" style="margin:14px 0 6px">These are the words of ${esc(b.who)}, not God\u2019s own words \u2014 we memorise them to practise the verse itself.</p>` : ''; }

/* ---------- cards ---------- */
function memIds(n){ const a = ['v', 'r', 'k', 'w']; memQuiz(n).forEach((q, i) => { if (q) a.push('q' + i); }); return a.map(x => n + '.' + x); }
function memCard(id){
  const p = String(id).split('.'), n = +p[0], k = p[1], b = MEM_BANK[n]; if (!b || !k) return null;
  const m = meta(n); if (!m || !m.mv) return null;
  if (k === 'v') return { n, kind:'self', tag:'Key verse', q:`What is the key verse of ${MEM_UNIT} ${n}? Say it from memory, reference included.`, hint:memClozeHtml(n, false), a:`<p class="mem-verse">${esc(m.mv.t)}</p><p class="muted sm">${esc(memRef(n))}</p>` };
  if (k === 'r') return { n, kind:'self', tag:'Reference', q:`\u201C${m.mv.t}\u201D \u2014 which book, chapter and verse is this?`, a:`<p class="mem-verse">${esc(memRef(n))}</p>` };
  if (k === 'k') return { n, kind:'self', tag:'Three keys', q:`What are the three keys for ${MEM_UNIT} ${n}, and what does each one stand for?`, a:b.keys.map(x => `<p style="margin:8px 0"><b class="mem-key">${esc(x[0])}</b> \u2014 ${esc(x[1])} <span class="muted sm">(${esc(x[2])})</span></p>`).join('') };
  if (k === 'w') return { n, kind:'self', tag:'Recall the text', q:b.ask[0] + ' (' + MEM_UNIT + ' ' + n + ')', a:memAskHtml(n) };
  const q = memQuiz(n)[+k.slice(1)]; if (!q) return null;
  return { n, kind:'mc', tag:'Recall question', q:q.q, o:q.o, ans:q.a, a:`<p>${esc(q.e)}</p>` };
}
function memSync(){ const r = memRoot(); let ch = 0; Object.keys(r.ch).forEach(n => { if (r.ch[n].on && MEM_BANK[n]) memIds(+n).forEach(id => { if (!r.cards[id]){ r.cards[id] = { lv:0, due:memDay(1), n:0 }; ch = 1; } }); }); if (ch) save(); }
function memDue(){ const t = memDay(), c = memRoot().cards; return Object.keys(c).filter(id => c[id].due <= t && memCard(id)); }
function memNext(){ const c = memRoot().cards; let d = ''; Object.keys(c).forEach(id => { if (!d || c[id].due < d) d = c[id].due; }); return d; }
function memDoneToday(){ return memRoot().streak.d === memDay(); }
function memOn(n){
  const r = memRoot(), st = memCh(n); if (st.on) return;
  st.on = true; st.onDate = memDay();
  memIds(n).forEach(id => { if (!r.cards[id]) r.cards[id] = { lv:0, due:memDay(1), n:0 }; });
  save(); toast('Added to your review \u2014 it starts tomorrow'); render();
}
function memRate(id, g){   /* g: 2 got it, 1 hazy, 0 forgot.（中文版叫 memGrade；英文頁主程式自己有一個 memGrade(n, ok) 給舊的金句複習用，這裡改名以免蓋掉它） */
  const c = memRoot().cards[id]; if (!c) return;
  c.n = (c.n || 0) + 1; c.last = memDay();
  if (g === 2){ c.due = memDay(MEM_IV[Math.min(c.lv, MEM_IV.length - 1)]); c.lv = Math.min(c.lv + 1, MEM_IV.length); }
  else if (g === 1){ c.due = memDay(1); }
  else { c.lv = 0; c.due = memDay(1); }
  save();
}

/* ---------- the Memory tab of each chapter ---------- */
let MEM_TMR = 0;
function memFlush(){
  const root = $('#mem'); if (!root) return; const st = memCh(+root.getAttribute('data-n'));
  ['rec', 'when', 'act'].forEach(k => { const e = root.querySelector('[data-mf="' + k + '"]'); if (e) st[k] = e.value; });
}
function memInput(){ clearTimeout(MEM_TMR); MEM_TMR = setTimeout(() => { memFlush(); save(); }, 350); }
function memShow(btn){ const box = btn.parentNode.querySelector('.mem-ans'); if (box){ box.style.display = 'block'; btn.style.display = 'none'; } }
function memCloze(n){   /* a few words blanked → (Show answer) whole verse → (Cover it all again) whole verse covered → (Show answer) … */
  const el = $('#mem-cz'); if (!el) return; const open = el.getAttribute('data-open') === '1';
  if (open){ el.setAttribute('data-open', '2'); el.classList.add('hid'); $('#mem-czb').textContent = 'Show answer'; }
  else { el.setAttribute('data-open', '1'); el.classList.remove('hid'); el.innerHTML = memClozeHtml(n, true); $('#mem-czb').textContent = 'Cover it all again'; }
}
function memHide(el){ el.classList.toggle('hid'); }   /* tap the verse: cover it / bring it back */
function memSay(n){ const m = meta(n); try { speak(m.mv.t + ' ' + memRef(n) + '.', 'Key verse'); } catch(e){} }
function memShareText(n){
  const m = meta(n), b = MEM_BANK[n], st = memCh(n);
  let t = `${MEM_REF} ${n} \u2014 ${m.t}\n\u201C${m.mv.t}\u201D (${memRef(n)})\nThree keys: ${b.keys.map(x => x[0] + ' \u2014 ' + x[1]).join('; ')}\n`;
  if (st.rec.trim()) t += `What I received: ${st.rec.trim()}\n`;
  if (st.when.trim() || st.act.trim()) t += `Doing it today: when ${st.when.trim() || '___'}, I will ${st.act.trim() || '___'}.\n`;
  t += '\u2014 ' + MEM_APP;
  return t;
}
async function memShare(n){
  memFlush(); save(); const text = memShareText(n);
  if (navigator.share){ try { await navigator.share({ text:text }); return; } catch(e){ if (e && e.name === 'AbortError') return; } }
  try { await navigator.clipboard.writeText(text); toast('Copied \u2014 paste it to the person you want to tell'); return; } catch(e){}
  prompt('Copy the text below', text);
}
function cMem(n){
  const b = MEM_BANK[n]; if (!b) return '';
  const m = meta(n), st = memCh(n), ask = (q, a) => `<div class="mem-q"><p><b>${q}</b></p><button class="btn" onclick="memShow(this)">Ready \u2014 show the answer</button><div class="mem-ans mem-tap" onclick="memHide(this)">${a}</div></div>`;
  let h = `<div id="mem" data-n="${n}">`;
  h += `<div class="card mem-c"><p class="eyebrow">1 \u00B7 One verse to take with you</p>
    <p class="mem-verse mem-tap" onclick="memHide(this)">${memVerseHtml(n)}</p>
    <p class="muted sm" style="margin:4px 0 12px">Tap the verse to cover it, reference and all, and try to say it from memory. Tap again to bring it back.</p>
    <p class="muted" style="margin:0 0 6px">A few words and the reference are blanked out below. Fill them in silently, then check:</p>
    <p class="mem-verse mem-tap" id="mem-cz" data-open="0" onclick="memCloze(${n})">${memClozeHtml(n, false)}</p>
    <div class="row"><button class="btn" id="mem-czb" onclick="memCloze(${n})">Show answer</button><button class="btn" onclick="memSay(${n})">\uD83D\uDD0A Hear the verse</button></div>${memWho(n)}</div>`;
  h += `<div class="card mem-c"><p class="eyebrow">2 \u00B7 Three keys</p><p class="mem-keys">${b.keys.map(x => `<b class="mem-key">${esc(x[0])}</b>`).join('<span class="muted"> \u00B7 </span>')}</p>
    <p class="muted" style="margin:0 0 4px">Recall what each one stands for before you open it. Tap an answer to cover it again.</p>
    ${b.keys.map(x => `<div class="mem-q" style="margin-top:8px"><button class="btn" onclick="memShow(this)"><b>${esc(x[0])}</b> \u2014 what is it?</button><div class="mem-ans mem-tap" onclick="memHide(this)"><b class="mem-key">${esc(x[0])}</b> \u2014 ${esc(x[1])} <span class="muted sm">(${esc(x[2])})</span></div></div>`).join('')}</div>`;
  h += `<div class="card mem-c"><p class="eyebrow">3 \u00B7 One picture</p><p style="margin:0">${esc(b.pic)}</p><p class="muted sm" style="margin:10px 0 0">Close your eyes and look at this picture once in your mind.</p></div>`;
  h += `<div class="card mem-c"><p class="eyebrow">4 \u00B7 Close the book and recall</p><p class="muted" style="margin:0 0 4px">Without looking back at the lesson, say your answer first (out loud is even better), then check. It\u2019s fine if nothing comes.</p>
    <p class="muted sm" style="margin:0 0 4px">Once you have seen an answer, tap it to cover it, think it over and say it; tap again to check yourself.</p>
    ${ask('1. ' + esc(b.ask[0]), memAskHtml(n))}
    ${ask('2. In your own words: what is the one most important thing in this ' + MEM_U + '?', esc(m.truth).replace(/\n/g, '<br><br>'))}
    ${ask('3. What is this ' + MEM_U + ' asking me to do this week?', esc(m.prac.main))}</div>`;
  h += `<div class="card mem-c"><p class="eyebrow">5 \u00B7 God\u2019s word to me</p><p class="muted" style="margin:0 0 8px">What did God say to me in this ${MEM_U}? One sentence is enough.</p>
    <textarea class="mem-in" rows="3" data-mf="rec" oninput="memInput()" placeholder="The biggest thing I received from this ${MEM_U} is\u2026">${esc(st.rec)}</textarea></div>`;
  h += `<div class="card mem-c"><p class="eyebrow">6 \u00B7 Do it today</p><p class="muted" style="margin:0 0 8px">Name the time and the place, and it becomes much easier to do.</p>
    <p style="margin:0 0 6px">Today, when</p><input class="mem-in" data-mf="when" oninput="memInput()" placeholder="e.g. dinner is over; the meeting is about to start" value="${esc(st.when)}">
    <p style="margin:10px 0 6px">I will</p><input class="mem-in" data-mf="act" oninput="memInput()" placeholder="e.g. say one word of thanks to my wife" value="${esc(st.act)}"></div>`;
  h += `<div class="card mem-c"><p class="eyebrow">7 \u00B7 Tell one person</p><p class="muted" style="margin:0 0 10px">Pass the key verse, the three keys and what you received on to your \u201C2\u201D (your spiritual companion) or your home group. Say it once, and you are the one who remembers it best.</p>
    <button class="btn" onclick="memShare(${n})">Share this ${MEM_U}</button></div>`;
  h += `<div class="card mem-c mem-go"><p class="eyebrow">8 \u00B7 Come back to it in a few days</p>`
    + (st.on ? `<p style="margin:0 0 10px">\u2713 This ${MEM_U} is in your review. Cards that fall due appear under \u201CToday\u2019s review\u201D on the home page.</p><button class="btn" onclick="go('today')">Back to home</button>`
             : `<p style="margin:0 0 10px">Add this ${MEM_U} to \u201CToday\u2019s review\u201D: you recall it once tomorrow, then on day 3, day 7, day 21 and two months on \u2014 about three minutes each time.</p><button class="btn pri" onclick="memOn(${n})">Add to daily review</button>`)
    + `<p class="muted sm" style="margin:12px 0 0">Thirty seconds before sleep: tonight, run the key verse through your mind once.</p></div>`;
  h += `<details class="card mem-c"><summary><b>Why does this make it stick? Seven tips</b></summary>${MEM_TIPS.map((t, i) => `<p style="margin:10px 0 0"><b>${i + 1}. ${esc(t[0])}</b><br><span class="muted">${esc(t[1])}</span></p>`).join('')}
    <p class="muted sm" style="margin:12px 0 0">Method only loosens the soil and waters it; it is the Holy Spirit who makes the truth take root and bear fruit. \u201CI have hidden your word in my heart, that I might not sin against you.\u201D (Psalm 119:11)</p></details>`;
  return h + '</div>';
}
/* the summary card at the end of the Lesson tab */
function memTeaser(n){
  const b = MEM_BANK[n]; if (!b) return '';
  return memWho(n) + `<div class="card mem-c" style="margin-top:18px"><p class="eyebrow">Keep it in your heart</p>
    <p class="mem-verse mem-tap" onclick="memHide(this)">${memVerseHtml(n)}</p><p class="muted sm" style="margin:4px 0 10px">Tap the verse to cover or show it, reference included</p>
    <p style="margin:0 0 12px">Three keys: ${b.keys.map(x => `<b class="mem-key">${esc(x[0])}</b>`).join(' \u00B7 ')}</p>
    <button class="btn pri" onclick="go('course',${n},'mem')">Do the memory practice</button>
    <p class="muted sm" style="margin:10px 0 0">Before you go: closing the lesson and recalling it once keeps it longer than reading it again.</p></div>`;
}
/* "Today's review" on the home page */
function memHome(){
  memSync(); const r = memRoot(), total = Object.keys(r.cards).length, eb = '<p class="eyebrow">Today\u2019s review</p>';
  const last = MEM_BANK[S.last] ? S.last : +Object.keys(MEM_BANK)[0];
  if (!total) return `<div class="card mem-c mem-home">${eb}<p style="margin:0 0 10px">What we read, we soon forget. When you finish a ${MEM_U}, do the practice on its Memory tab and add it to your review \u2014 step by step the truth is stored in your heart.</p><button class="btn" onclick="go('course',${last},'mem')">Memory practice for ${MEM_UNIT} ${last}</button></div>`;
  const due = memDue().length, sk = r.streak.n && memDiff(memDay(), r.streak.d) <= 1 ? r.streak.n : 0, skt = sk ? ` ${memPl(sk, 'day', 'days')} in a row.` : '';
  if (due){ const k = Math.min(due, MEM_MAX); return `<div class="card mem-c mem-home">${eb}<p style="margin:0 0 10px"><b class="mem-key">${k}</b> ${k === 1 ? 'card is' : 'cards are'} due today \u2014 about three minutes.${skt}</p><button class="btn pri" onclick="memOpen()">Start the review</button></div>`; }
  const nx = memNext(), dd = nx ? memDiff(nx, memDay()) : 0;
  return `<div class="card mem-c mem-home">${eb}<p style="margin:0">${memDoneToday() ? '\u2713 Today\u2019s review is done.' : 'No cards are due today.'}${skt}${nx ? ` Next review: ${dd <= 1 ? 'tomorrow' : 'in ' + dd + ' days'}.` : ''}</p></div>`;
}

/* ---------- the review screen (an overlay on top of everything) ---------- */
let MEM_Q = [], MEM_I = 0, MEM_ST = { ok:0, all:0 }, MEM_AGAIN = {};
function memOpen(){
  let q = memDue(); if (!q.length){ toast('No cards are due today'); return; }
  for (let i = q.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); const t = q[i]; q[i] = q[j]; q[j] = t; }   /* mix the chapters */
  MEM_Q = q.slice(0, MEM_MAX); MEM_I = 0; MEM_ST = { ok:0, all:0 }; MEM_AGAIN = {};
  let ov = $('#mem-ov'); if (!ov){ ov = document.createElement('div'); ov.id = 'mem-ov'; document.body.appendChild(ov); }
  document.documentElement.style.overflow = 'hidden'; memDraw();
}
function memClose(){ const ov = $('#mem-ov'); if (ov) ov.remove(); document.documentElement.style.overflow = ''; render(); }
function memDraw(){
  const ov = $('#mem-ov'); if (!ov) return;
  if (MEM_I >= MEM_Q.length) return memFinish();
  const id = MEM_Q[MEM_I], c = memCard(id);
  let h = `<div class="mem-top"><span>Today\u2019s review \u00A0 ${MEM_I + 1} / ${MEM_Q.length}</span><button class="btn" onclick="memClose()">Close</button></div>
    <div class="mem-body"><p class="eyebrow">${MEM_UNIT} ${c.n} \u00B7 ${c.tag}</p><p class="mem-ques">${esc(c.q)}</p>`;
  if (c.kind === 'mc'){
    const od = c.o.map((o, j) => j); for (let i = od.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); const t = od[i]; od[i] = od[j]; od[j] = t; }   /* shuffle the options so that "the second one" is never the thing remembered */
    h += od.map(j => `<button class="mem-opt" data-j="${j}" onclick="memPick(${j})">${esc(c.o[j])}</button>`).join('') + `<div class="mem-ans" id="mem-a"></div>`;
  } else {
    h += (c.hint ? `<p class="mem-verse" style="opacity:.75">${c.hint}</p>` : '')
      + `<p class="muted">Answer in your mind (or out loud) first, then check.</p><button class="btn pri mem-wide" id="mem-sb" onclick="memReveal()">Show answer</button>
      <div class="mem-ans" id="mem-a">${c.a}<p style="margin:16px 0 8px"><b>How well did you remember it?</b></p>
      <div class="mem-gr"><button class="btn" onclick="memAns(0)">Forgot</button><button class="btn" onclick="memAns(1)">Hazy</button><button class="btn pri" onclick="memAns(2)">Got it</button></div></div>`;
  }
  ov.innerHTML = h + '</div>'; ov.scrollTop = 0;
}
function memReveal(){ $('#mem-a').style.display = 'block'; $('#mem-sb').style.display = 'none'; }
function memPick(j){
  const c = memCard(MEM_Q[MEM_I]), ok = j === c.ans, box = $('#mem-a'); if (box.getAttribute('data-done')) return; box.setAttribute('data-done', '1');
  document.querySelectorAll('#mem-ov .mem-opt').forEach(b => { const k = +b.getAttribute('data-j'); b.disabled = true; if (k === c.ans) b.classList.add('ok'); else if (k === j) b.classList.add('no'); });
  box.innerHTML = `<p><b>${ok ? 'That\u2019s right.' : 'Take it in once more:'}</b></p>${c.a}<button class="btn pri mem-wide" onclick="memAns(${ok ? 2 : 0})">Next card</button>`; box.style.display = 'block';
}
function memAns(g){
  const id = MEM_Q[MEM_I];
  if (!MEM_AGAIN[id]){ memRate(id, g); MEM_ST.all++; if (g === 2) MEM_ST.ok++; if (g === 0){ MEM_AGAIN[id] = 1; MEM_Q.push(id); } }   /* a forgotten card comes round once more at the end of this session (not scored twice) */
  MEM_I++; memDraw();
}
function memFinish(){
  const r = memRoot(), t = memDay();
  if (r.streak.d !== t){ r.streak.n = (r.streak.d && memDiff(t, r.streak.d) === 1) ? r.streak.n + 1 : 1; r.streak.d = t; save(); }
  const nx = memNext(), dd = nx ? memDiff(nx, t) : 0, left = memDue().length;
  $('#mem-ov').innerHTML = `<div class="mem-top"><span>Today\u2019s review</span><button class="btn" onclick="memClose()">Close</button></div>
    <div class="mem-body" style="text-align:center"><p style="font-size:44px;margin:26px 0 6px">\u2713</p><p class="mem-ques">Today\u2019s review is done</p>
    <p>You remembered ${MEM_ST.ok} of ${memPl(MEM_ST.all, 'card', 'cards')}.${r.streak.n > 1 ? ` ${r.streak.n} days in a row.` : ''}</p>
    <p class="muted">${left ? `${memPl(left, 'more card is', 'more cards are')} due \u2014 they can wait until tomorrow.` : (nx ? `Next review: ${dd <= 1 ? 'tomorrow' : 'in ' + dd + ' days'}.` : '')}</p>
    <p class="muted" style="margin:22px 0">\u201CI have hidden your word in my heart, that I might not sin against you.\u201D (Psalm 119:11)</p>
    <button class="btn pri mem-wide" onclick="memClose()">Done</button></div>`;
}

(function(){
  const st = document.createElement('style'); st.id = 'mem321-css';
  st.textContent = `.mem-c{margin-top:14px;font-size:18px;line-height:1.65;overflow-wrap:break-word}.mem-c .eyebrow{margin:0 0 8px}
.mem-verse{font-size:21px;line-height:1.55;font-weight:700;margin:0}.mem-tap{cursor:pointer;border-radius:8px;-webkit-tap-highlight-color:transparent}.mem-tap.hid{color:transparent;background:repeating-linear-gradient(135deg,var(--line) 0 8px,var(--paper) 8px 16px);user-select:none;-webkit-user-select:none}
.mem-ref{display:block;font-size:.78em;font-weight:400;color:var(--dusk);margin-top:4px}.mem-tap.hid *{color:transparent!important;text-decoration-color:transparent!important}
.mem-gap{letter-spacing:1px;color:var(--brass)}.mem-hit{color:var(--pine);text-decoration:underline}
.mem-keys{font-size:23px;line-height:1.4;margin:0 0 8px}.mem-key{color:var(--pine);font-size:1.08em}
.mem-q{margin-top:12px}.mem-q p{margin:0 0 8px}.mem-ans{display:none;margin-top:10px;padding:12px 14px;border-radius:12px;border:1px solid var(--line);background:var(--paper)}
.mem-in{width:100%;box-sizing:border-box;font:inherit;font-size:18px;padding:11px 12px;border-radius:12px;border:1px solid var(--line);background:var(--paper);color:var(--ink)}
.mem-c .btn,.mem-top .btn,#mem-ov .btn{font-size:17px;padding:11px 16px;white-space:normal;max-width:100%;text-align:left}.mem-top .btn{white-space:nowrap;flex:none}.mem-top span{min-width:0}.mem-home{border-left:5px solid var(--brass)}.mem-go{border-left:5px solid var(--pine)}
details.mem-c summary{cursor:pointer}
#mem-ov{position:fixed;inset:0;z-index:9000;background:var(--paper);color:var(--ink);overflow:auto;-webkit-overflow-scrolling:touch;font-size:19px;line-height:1.65;overflow-wrap:break-word}
.mem-top{position:sticky;top:0;display:flex;justify-content:space-between;align-items:center;gap:10px;padding:calc(10px + env(safe-area-inset-top)) 16px 10px;background:var(--paper);border-bottom:1px solid var(--line);font-weight:700}
.mem-body{max-width:640px;margin:0 auto;padding:18px 16px calc(40px + env(safe-area-inset-bottom))}.mem-ques{font-size:22px;font-weight:700;line-height:1.45;margin:6px 0 16px}
.mem-opt{display:block;width:100%;box-sizing:border-box;text-align:left;font:inherit;font-size:19px;line-height:1.5;padding:13px 14px;margin:10px 0;border-radius:14px;border:1.5px solid var(--line);background:var(--card);color:var(--ink)}
.mem-opt.ok{border-color:var(--pine);background:color-mix(in srgb,var(--pine) 16%,var(--card))}.mem-opt.no{border-color:var(--clay);background:color-mix(in srgb,var(--clay) 16%,var(--card))}
.mem-wide{display:block;width:100%;margin-top:16px;text-align:center!important}.mem-gr{display:flex;gap:10px}.mem-gr .btn{flex:1 1 0;padding:14px 6px;text-align:center!important}`;
  document.head.appendChild(st);
  /* this file loads after the main script: the home page has already been drawn once, so draw it again to let "Today's review" appear */
  try { if (typeof render === 'function' && typeof R !== 'undefined' && R && R.tab === 'today' && S.set.role) render(); } catch(e){}
})();

/* 生態系（due1231）：把各張卡的到期日統計放到共用的地方（eco321.due），空中團契首頁「接著上次」才知道這一卷今天有幾張要複習。
   英文頁與中文頁的 S 是分開存的、但 eco321.due 用同一個卷代號：英文頁有卡片才寫入；沒有卡片時，只清掉「自己上次寫的」，不去刪中文頁寫的。 */
function memEcoPub(){ try { const id = window.ECO321_ME || location.pathname.split('/').filter(Boolean)[0] || ''; if (!id) return; const c = memRoot().cards, by = {}; let n = 0; Object.keys(c).forEach(k => { if (c[k] && c[k].due){ by[c[k].due] = (by[c[k].due] || 0) + 1; n++; } }); const o = JSON.parse(localStorage.getItem('eco321.due') || '{}'), mk = 'eco321.due.en.' + id; if (n){ o[id] = by; localStorage.setItem(mk, '1'); } else if (localStorage.getItem(mk)){ delete o[id]; localStorage.removeItem(mk); } else return; localStorage.setItem('eco321.due', JSON.stringify(o)); } catch(e){} }
try { setTimeout(memEcoPub, 1500); document.addEventListener('visibilitychange', memEcoPub); window.addEventListener('pagehide', memEcoPub); } catch(e){}

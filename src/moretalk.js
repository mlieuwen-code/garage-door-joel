/* ---------- words and people for floors fourteen to seventeen ----------
   the thread: how Dennis really ended up here, why the Chairman hates an open door, where page two went, and what they were building to replace Joel */
Object.assign(FOES,{
 molar:['Somebody\'s molar','That\'s a tooth. With LEGS. I pulled that tooth!','Hops at you and chews. Never been flossed. You can tell.'],
 floss:['Loose floss','Floss! It\'s not even minted!','Leaps and tangles. Step aside and hit it when it lands.'],
 bell:['Bellboy','He\'ll take your bags. He\'ll take your KNEES.','Red mark, then a long charge. Do not tip him. It only encourages him.'],
 minibar:['Minibar','Don\'t touch anything in it. They charge you for LOOKING.','Can\'t be hurt while it\'s shut. When it opens, hit it. Full of coins, all of them yours.'],
 allen:['Allen key','You get one of those with everything. There must be billions of them down here.','Leaps. Fits every bolt except the one you\'re holding.'],
 meatb:['Meatball','It came from the cafe. It\'s bouncing. That\'s how you know it\'s fresh.','Bounces off everything. Comes with a little flag.'],
 opener:['QuorlLift 9000','Kid, that\'s an OPENER. That\'s the thing that got you!','Floats in from the side, blinking. This one\'s personal.'],
 armbot:['Robot arm','It\'s bolted down. Its bolts aren\'t.','Rooted to the spot. Fires three at a time. Come in from the side.'],
 drillm:['The Drill','I know that sound. EVERYBODY knows that sound.','Charges, then spins. It winds up first. You will hear it in your fillings.'],
 dchair:['The Chair','That was MY chair. It used to be so comfortable.','Hooks you in, leans you back, shines a light in your eyes. Roll when the arm comes out.'],
 trouser:['The Trouser Press','Nobody\'s ever used one of those. It\'s FURIOUS.','Jumps, snaps and steams. When the red circle turns up, be somewhere else.'],
 hoover:['Housekeeping','I don\'t think it\'s stopping at the carpet, kid.','Sucks you in with the hose. Knock the hose down or roll across it.'],
 wardrobe:['The Wardrobe','That\'s been put together wrong. That\'s been put together on PURPOSE.','Heavy, slow, and it jumps. One of the doors won\'t shut.'],
 bunk:['The Bunk Bed','Dibs on NOT the top one.','A long charge with a mattress behind it. Step aside.'],
 pam:['Pam on Reception','Fill in the form. FILL IN THE FORM.','Throws appointment cards, stamps things, and puts you on hold.'],
 wisdom:['The Wisdom Tooth','It JUMPS. Watch the red circle, and don\'t listen to the advice.','It came in sideways in 1402 and has been giving advice ever since. Jumps, spits, and drops teeth on you.'],
 maurice:['Maurice the Concierge','He\'s behind you. He\'s ALWAYS behind you. That\'s the service.','Vanishes, and turns up at your elbow. When he goes, keep moving.'],
 buffet:['The Breakfast Buffet','Mind the eggs. Mind ALL the eggs.','All you can eat, and it feels the same about you. Charges, throws plates, reels you in.'],
 bjorn:['The Instructions Man','He\'s pointing at you. There\'s a CROSS through you!','He never speaks. He points at pictures. Vanishes, turns up, and brings the flat-pack down.'],
 foreman:['The Foreman','He\'s got a whistle, a spanner, and nine hundred years of overtime.','Charges and slams. Things come down off the line on top of you.'],
 joeltwo:['Joel 2, Economy Model','Kid... that\'s YOU. With the good bits taken out.','Has all your moves and none of your manners. Never stops. Never says sorry.']});
Object.assign(TALK,{
 floor14:[say('hero','...That was ONE floor.'),say('dustin','It worked, though. For a second.'),say('hero','You said "straight to the bottom"!'),say('dustin','It\'s a good lift. It\'s just shy.'),
  say('toad','...Hang on. I know that fish.'),say('hero','You know that FISH?'),say('toad','That\'s Gerald. Not the goose. Joel, this is my waiting room. This is my PRACTICE.'),say('brenda','They kept it! They keep everybody\'s. It tests very well with people who hate their dentist.'),
  say('toad','Small rooms down here, kid. No crowds. One big nasty thing in each. Same as it always was.')],
 dennis14:[say('toad','That\'s my pen. That\'s my actual pen.'),say('hero','You all right?'),say('toad','I found the appointment book. The last day. Look at the last name on it.'),say('hero','"3:15. Quorl, Mr. Jr. Check-up."'),say('toad','I had the CHAIRMAN in that chair, Joel. I told him he had a cavity. I told him he needed to floss.'),
  say('hero','And?'),say('toad','And the next morning there was a free garage door opener in the mail.'),say('goat','You were condemned to a dungeon for nine hundred years over FLOSS?'),say('toad','I\'d tell him again.')],
 pam:[say('pam','Do you have an appointment?'),say('hero','No, I\'m with the dentist.'),say('pam','Everybody\'s with the dentist, love. Do you have an appointment?'),say('toad','Pam. PAM. It\'s Dennis.'),say('pam','Dr. Croak is running nine hundred years behind. You can take a seat.'),say('hero','Your name is Dr. CROAK?'),say('toad','I said I didn\'t want to talk about it.')],
 wisdom:[say('wisdom','Many come to the chair. Few recline.'),say('hero','Is it... giving me advice?'),say('wisdom','He who chews on both sides knows peace.'),say('toad','That\'s Mrs. Pettigrew\'s lower left. I booked that out. She never came back for it.'),say('wisdom','To pull a thing... is to know how deep it goes.'),say('goat','I have decided I hate it.')],
 win14:[say('wisdom','The tongue... always finds... the gap...'),say('hero','That one was actually pretty good.'),say('toad','Leave the light on, would you? On the way out.'),say('hero','You\'re not taking anything?'),say('toad','I\'ve got my pen. Marla\'s down the hall. The rest is just furniture.'),say('dustin','Stairs are through here. I\'m not saying a word about the lift.')],
 floor15:[say('brenda','Welcome to the Grand Quorl! Nine thousand rooms! It is where the runners-up go.'),say('hero','There are runners-up?'),say('brenda','They are told they have won a weekend. Nobody has ever checked out. The checkout is at eleven, and there is no eleven.'),
  say('dustin','I hung every door in this place. Four months. They put me up in room 212. There\'s no 212 now. I think they sold it.'),say('toad','There\'s a desk just there, kid. And here\'s a thing about hotels: nobody checks your name.'),say('hero','So?'),say('toad','So whatever you write in that book, you ARE. You\'ve been having second thoughts about your line of work? Sign in as somebody else.')],
 dennis15:[say('toad','I nicked the old guest book. Look at this. First page.'),say('hero','"Mr. Quorl and son. One night. Lock on 7 sticks."'),say('toad','The dad was here to fix the doors. Brought his lad along. The kid got shut in room seven. The door jammed.'),say('hero','How long?'),say('toad','Two days.'),say('hero','...Who got him out?'),
  say('toad','His old man. Took it off its hinges with his hands. There\'s a line at the bottom: "No charge."'),say('hero','So he KNOWS. He knows what it\'s like on the other side of the door.'),say('toad','Yeah. And what he learned was, a man\'ll pay anything to have one opened.')],
 maurice:[say('maurice','Good evening, sir. I\'m afraid breakfast is for residents.'),say('hero','I\'ve got a room.'),say('maurice','You have a broom cupboard, sir. You came through the wall.'),say('goat','I should like a pillow menu.'),say('maurice','We don\'t serve goats, sir.'),say('goat','I should hope NOT.')],
 buffet:[say('hero','Oh, thank goodness. Bacon.'),say('buffet','GOOD MORNING. HOW ARE YOU FINDING EVERYTHING?'),say('hero','...With my eyes?'),say('buffet','BREAKFAST ENDS AT TEN.'),say('hero','What time is it now?'),say('buffet','IT HAS ALWAYS BEEN NEARLY TEN.')],
 win15:[say('buffet','PLEASE... LEAVE... A REVIEW...'),say('brenda','Joel! It has gone ten! It has never gone ten!'),say('hero','Look at them all. They\'re coming out of their rooms.'),say('dustin','That\'s what a door\'s for, buddy.'),say('goat','I have taken eleven tiny jams.')],
 floor16:[say('hero','What does "FLORP" mean?'),say('brenda','It means "chair". Everything here means "chair". Some of it is a chair.'),say('goat','There are arrows on the floor. I do not follow ARROWS.'),say('dustin','You do in here. It\'s all one way. I came in for a lamp in 2011.'),
  say('toad','Now listen. There\'s no boss with a key on this floor. The key comes in a BOX. Four parts. There\'s one in every busted door, and one in every big thing that\'s guarding something.'),say('hero','So fix four, or fight four.'),say('toad','Or two and two. It\'s your weekend, kid.')],
 dennis16:[say('toad','You ever notice nobody has ever found page two?'),say('hero','Of the instructions?'),say('toad','Of ANY instructions. I read page one of my contract. It was lovely. Page two was the toad part.'),say('hero','They leave it out on purpose.'),
  say('dustin','They don\'t leave it out. They keep it. All of them. There\'s a crate, down where they make the openers. I\'ve seen it.'),say('hero','What\'s on it?'),say('dustin','For the opener? "How to make it let go."')],
 bjorn:[say('hero','Hey there. Is this your store?'),say('bjorn','...'),say('goat','He is pointing at a picture.'),say('hero','It\'s a picture of me. ...With a cross through it.'),say('goat','He has another one.'),say('hero','That\'s me in pieces. And there\'s a bag of screws.'),say('goat','It says "2 people, 40 minutes".')],
 win16:[say('bjorn','...'),say('hero','He\'s holding up a picture. It\'s... a little man. Sitting down. Smiling.'),say('goat','I think he is finally having a rest.'),say('hero','There\'s one screw left over.'),say('dustin','There\'s always one left over, buddy. That\'s how you know you did it.')],
 floor17:[say('hero','This is where they come from.'),say('dustin','Every opener there is. Four billion a year. I used to have a parking space.'),say('brenda','Joel, some of these machines are not making openers. They are making... oh. Oh dear. They are making the BOSSES again.'),
  say('hero','Which bosses?'),say('brenda','All of them. Out of the bits.'),say('toad','Factory seconds, kid. Everybody you ever beat, put back together in a hurry. One to a room. They\'re not as good. They\'re a lot angrier.'),say('dustin','And look UP. The presses come down where you\'re going, not where you\'ve been.')],
 dennis17:[say('dustin','Found the crate.'),say('toad','Is it...?'),say('dustin','Page two. Thousands of them. Here.'),say('hero','"To release: HOLD the red handle. Do not let go. It will want you to let go. This is a two-person job. If you do not have two people, make some friends."'),
  say('toad','...That\'s it? That\'s the secret?'),say('hero','That\'s every good instruction there is.'),say('goat','I count six of us.'),say('hero','Then we\'re four over.')],
 foreman:[say('foreman','You\'re late.'),say('hero','I don\'t work here.'),say('foreman','Says here you do. "JOEL. Units one through nine thousand. Commence Monday."'),say('hero','Units of WHAT?'),say('foreman','Wasn\'t told. Never been told. I just blow the whistle.'),say('dustin','Hey, Frank.'),say('foreman','...Dustin? You still owe me for the Secret Santa.')],
 joeltwo:[say('joeltwo','HELLO. I AM JOEL. I AM HERE TO CLOSE YOUR DOOR.'),say('hero','That\'s not what we do.'),say('joeltwo','I AM FORTY PERCENT CHEAPER.'),say('goat','His moustache is on with TAPE.'),say('brenda','That is what they were going to do. After you. They were going to post one to everybody.'),
  say('joeltwo','I DO NOT TAKE LUNCH. I DO NOT ASK WHO IS BEHIND THE DOOR.'),say('hero','Yeah. That\'s the bit they left out, buddy.')],
 win17:[say('joeltwo','I AM... EXPERIENCING... A CALL-OUT FEE...'),say('hero','You did all right. You just never had anybody show you.'),say('joeltwo','IS IT... A GOOD JOB?'),say('hero','...Best there is.'),say('joeltwo','OH. GOOD.'),
  say('brenda','There is something in my lens again.'),say('dustin','That\'s the big lift. That one really does go to the bottom.'),say('hero','You said that last time.'),say('dustin','This one hasn\'t got any brakes. It\'s got to.'),say('goat','I should like to get off.'),say('hero','You\'re not on yet.'),say('goat','I should like to have it noted.')]});
/* floor 23 knows about page two now */
after(TALK.dennis23,'It\'s always good. Read page two',say('hero','I\'ve got page two in my pocket.'),say('toad','...Yeah. You have, haven\'t you.'));
after(TALK.chairman,'It was a good van',say('hero','He took a door off its hinges for you. In a hotel. It says "no charge".'),say('chair','...Who told you about that?',1));
ASK.push(
 ['Dr. Croak?',[say('toad','It\'s a family name.'),say('hero','And then they turned you into a...'),say('toad','I KNOW, Joel. Everybody down here knows. It was on the side of a mug.')],g=>g.floor>13],
 ['Did he ever get that cavity filled?',[say('toad','The Chairman? No. You can hear it when he says his S\'s.'),say('hero','You\'d still fix it?'),say('toad','I took an oath. I\'d use a very small amount of anaesthetic, though.')],g=>g.floor>13],
 ['Can I change what I am?',[say('toad','At the hotel desk, yeah. Once. New class, new spell. You keep your muscles.'),say('hero','What did you write, when you stayed there?'),say('toad','"Not a toad." It doesn\'t work on staff.')],g=>g.floor===15],
 ['Do you want to be Joel 2\'s friend?',[say('toad','It\'s a bucket with your moustache on it.'),say('hero','He seemed nice, at the end.'),say('toad','...They always do at the end, kid.')],g=>g.floor===17&&g.won||g.floor===18]);
Object.assign(DUCHAT,{
 14:[[say('dustin','I haven\'t been to a dentist since I took this job. I told everybody it was free.'),say('hero','It WAS free.'),say('dustin','I know. That\'s why I didn\'t trust it.')],[say('dustin','That chair looked at me.'),say('hero','It\'s a chair, Dustin.'),say('dustin','It said "wider".')]],
 15:[[say('dustin','Room service came. I didn\'t order anything. It was me, holding a tray. Then it wasn\'t.'),say('hero','Get some sleep, buddy.'),say('dustin','In THIS place?')],[say('dustin','You ever think about being something else?'),say('hero','No. You?'),say('dustin','Every day for three years. Then you turned up.')]],
 16:[[say('dustin','I\'ve built one of those wardrobes. With three fingers and a butter knife.'),say('hero','Did it stand up?'),say('dustin','It stood up. It just wouldn\'t stand DOWN.')],[say('dustin','My wife and I split up over a bookcase from here.'),say('hero','I thought you were still married.'),say('dustin','We are. The bookcase left.')]],
 17:[[say('dustin','I signed off on nine hundred of those boxes. I never once looked inside.'),say('hero','And now?'),say('dustin','Now I\'d like to break some.')],[say('dustin','They offered me foreman once. I said I\'d think about it. Frank said yes in the time it took me to sit down.'),say('hero','Dodged one there.'),say('dustin','That\'s the only thing I ever dodged.')]]});
MEMO.splice(63,0,
 ['Dr. Croak, patient notes','Mr. Quorl, junior. One cavity, upper left. Advised to floss. Patient asked, "Do you know who I am?" Told him yes, somebody with a cavity.'],
 ['Waiting room sign','Please do not feed Gerald. He is a fish. He has had enough. He will tell you he has not.'],
 ['Hygienist\'s notes, M. Finch','Tuesday: nervous boy, age 6. Hummed. He hummed back. No anaesthetic needed. Best day.'],
 ['Grand Quorl, tent card','Help us save the planet! If you want your planet saved, hang up your towel.'],
 ['Guest comment card','"Lovely stay. Would like to leave. Would like to leave. Would like to leave." Four stars.'],
 ['Work order, room 7','Door jammed. Child inside. Father on site. "Never mind the hinges." No charge.'],
 ['FLORP product tag','FLORP, chair. FLORP, table. FLORP, small FLORP. FLORP (large) needs two FLORP. Batteries not FLORP.'],
 ['In-store announcement','"Would the owner of a small boy please come to the ball pit on floor ten. He has been elected."'],
 ['Lost in FLORP, day 9,000','"Marge says we passed this lamp before. I say it is a different lamp. We have raised a family in Kitchens."'],
 ['Factory notice','THIS SITE HAS WORKED 0 DAYS WITHOUT ASKING WHAT IT IS FOR.'],
 ['Project JOEL, summary','Test audiences love the plumber. The plumber is expensive and keeps opening things. Build one that does not. Keep the moustache.'],
 ['Page Two','"...and hold on. That is all there is to it. Somebody is on the other side. Hold on."']);
Object.assign(CITE,{
 rinse:['And spit','You stood in the rinse. You did not spit. I am taking a point off.',0],
 sprink:['Fire drill','The sprinklers got you. There was no fire. There is never a fire. They just like it.',0],
 pencil:['Take a pencil','You stepped on forty tiny pencils. You may keep one.',0],
 weld:['Eye protection','You looked straight at the sparks. I looked straight at you. We both regret it.',0],
 pam:['Seen by reception','You got past Pam. There are men who have grown old in that chair.',2],
 wisdom:['Extraction','It is OUT! It would like you to know that "what is pulled was never truly yours". Shut up, tooth.',2],
 maurice:['Do disturb','You have checked out the concierge. He has asked me to tell you it was a pleasure. It was not.',2],
 buffet:['All you can eat','You beat BREAKFAST. The most important meal of the day. It is not feeling important now.',2],
 bjorn:['Fully assembled','He never said one word. It was the best conversation I have had all year.',2],
 foreman:['Clocked out','You made him take his lunch. It was nine hundred years old. He says it was still good.',2],
 joeltwo:['Accept no substitutes','They built a cheaper you. It did not work. There is only the one. I checked. I checked TWICE.',3],
 checkin:['Under a false name','You have signed in as somebody else. I will still know you. I would know you anywhere. That came out wrong.',1],
 parts:['Some assembly completed','You built a KEY! Out of a BOX! With no page two!',1],
 faults:['While I\'m here','You fixed one thing, found another, and fixed that too. That is the whole trade, Joel. That is the whole trade.',2],
 minis:['Middle management','Ten mini bosses! None of them were in charge of anything! They just had bigger hats!',2]});
CGROUP[0][1].splice(-1,0,'pam','wisdom','maurice','buffet','bjorn','foreman','joeltwo','minis');CGROUP[5][1].push('rinse','sprink','pencil','weld');CGROUP[4][1].push('checkin');CGROUP[2][1].push('parts','faults');
Object.assign(BARK,{
 enter14:['The dentist will see you now. The dentist has ALWAYS been able to see you.','This might feel a little strange.','You are doing so well. Everybody says that here. It is never true.'],
 enter15:['Housekeeping!','Your room is ready, sir. It has been ready for a long time.','Please do not use the lift. It has a guest in it. It has had the same guest in it since March.'],
 enter16:['Follow the arrows! Do NOT follow the arrows!','That is a display model, Joel. It is displaying TEETH.','You came in for a lamp. Everybody came in for a lamp.'],
 enter17:['Mind your head! It is the nicest one we have.','Something is coming down the line.','I was made in a place like this. I do not like to talk about it. There was a man called Frank.']});
REPORT.push(
 [g=>g.floor===14,'B, and a sticker','You were very brave. I have put a sticker on your file. It is a tooth with a cape.'],
 [g=>g.floor===14,'Six months','See you again in six months. That is not a grade. It is a threat.'],
 [g=>g.floor===15,'Four stars','The stay was violent but the towels were good. Would be hit by a trouser press again.'],
 [g=>g.floor===15,'B, late checkout','Nobody has ever left that hotel. You left it with JAM.'],
 [g=>g.floor===16,'Assembled, wobbly','You stand up fine as long as nobody leans on you. I am the same.'],
 [g=>g.floor===16,'B, one screw left over','I found it. I am keeping it. It is mine now.'],
 [g=>g.floor===17,'Genuine article','They tried to make another one. They could not find the parts. Nobody makes those parts, Joel.'],
 [g=>g.floor===17,'B, hand made','Slightly irregular. Not to be returned.']);
AFTER.splice(AFTER.length-2,0,['pam','Pam','Runs the front desk again. You still need an appointment. You will not get one.'],['wisdom','The Wisdom Tooth','Has a podcast.'],['buffet','The Breakfast Buffet','Does weddings. Ends at ten.'],['bjorn','The Instructions Man','Still has not said a word. Got married. There is a drawing of it.'],['joeltwo','Joel 2','Works Saturdays with Dustin. Asks who\'s behind the door every single time.']);
MOVES.push(['page2','Floors fourteen to seventeen','Fewer monsters, bigger ones: every fight has a mini boss, and each one drops a box. The dentist\'s gas makes your feet wander. The hotel lets you change class at the front desk, once. FLORP\'s key is in four parts, from fixed doors or mini bosses. In the factory, look up.'],['order','Doors with two faults','Further down, a door can have two or three things wrong with it. The red lights under it show how many. Fix one and it stays fixed, even if you walk away.']);
ART.b_order=pic(28,28,(r,e)=>{r(4,3,20,23,'#c98a4a');r(6,6,16,18,'#fff');r(10,1,8,4,'#8894a8');for(let i=0;i<4;i++){r(8,9+i*4,3,2,i<2?'#3fae55':'#c9304a');r(13,9+i*4,7,1,'#8a8298')}});

/* ---- four more people who could use a hand ---- */
Object.assign(FOLK,{
 gwen:{n:'Gwen, the 3:15',bg:'#2a5a54',o:{skin:'#e8b896',top:'#7a5ac0',top2:'#b8a0f0',d:(r,e)=>{e(9,2.6,6,3.8,'#a4adbf');r(3,3,2,7,'#a4adbf');r(13,3,2,7,'#a4adbf');r(4,12,10,6,'#fff');r(5,13,7,1,'#c9304a');r(5,15,8,1,'#8a8298')}}},
 otis:{n:'Otis, lift attendant',bg:'#4a1424',o:{skin:'#7a4a30',top:'#c9304a',top2:'#ff7a8a',leg:'#1a1626',d:(r,e)=>{r(4,0,10,4,'#c9304a');r(4,3,10,1,'#ffce3a');for(let i=0;i<3;i++){r(6,12+i*3,1,1,'#ffce3a');r(11,12+i*3,1,1,'#ffce3a')}}}},
 marge:{n:'Marge and Pete',bg:'#1f4a3a',o:{skin:'#f0c4a0',top:'#3f7a72',top2:'#7fc0b4',d:(r,e)=>{e(9,2.6,5.8,3.4,'#dfe0ea');r(3,3,2,5,'#dfe0ea');r(13,3,2,5,'#dfe0ea');r(1,13,16,7,'#ff8a2c');r(3,12,2,2,'#2f7a5f');r(12,12,2,2,'#2f7a5f');r(6,15,6,2,'#fff')}}},
 seven:{n:'Unit seven, trainee',bg:'#3a2a1a',o:{skin:'#a4adbf',top:'#e0862e',top2:'#ffb86a',leg:'#5d6678',d:(r,e)=>{r(4,1,10,10,'#c5cbd8');r(4,1,10,1,'#fff');r(6,5,2,3,'#5cf2c2');r(10,5,2,3,'#5cf2c2');r(8,-2,2,3,'#8894a8');r(7,9,4,1,INK);r(6,13,6,5,'#fff');r(8,14,2,3,INK)}}}});
for(const k of['gwen','otis','marge','seven']){const f=FOLK[k];ART['np_'+k]=person(f.o);ART['pq_'+k]=[big('np_'+k,f.bg,2.4,0,14)];WHO[k]=[f.n,'pq_'+k]}
JOBS[14]={w:'gwen',k:'clean',need:2,what:['room without a scratch','rooms without a scratch'],ask:[say('gwen','Are you the 3:20? I\'m the 3:15.'),say('hero','How long have you been waiting?'),say('gwen','I came in a bonnet, dear. I\'m not worried about the wait. I\'m worried about the DRILL. If I could just see somebody go in there and come out without a mark on them. Twice, to be sure.')],
 wait:[say('gwen','I\'ll be here. I\'ve got a magazine. It\'s about steam.')],end:[say('gwen','Not a scratch! Well. If you can, I can.'),say('toad','Gwen? It\'s Dennis. I can\'t do much without thumbs. But I could have a look.'),say('gwen','...Oh, Doctor. You\'ve got such cold hands. That\'s LOVELY.')],prize:'+50 health, for good',f:()=>{p.k.hp+=50;p.hp+=50}};
JOBS[15]={w:'otis',k:'find',i:'roomkey',need:3,what:['room key','room keys'],ask:[say('otis','Going... well. Not going, sir. The lift stopped in March.'),say('hero','I heard there\'s somebody in it.'),say('otis','That\'d be me, sir. I got out. I left my hat. Three guests have dropped their keys, and they can\'t get out of their rooms without them. I\'m not to leave my post.')],
 wait:[say('otis','They\'ve got a big brass bit on. You\'d think you couldn\'t lose one.')],end:[say('otis','Seven, forty, and... 212. Nobody\'s handed in 212 for years.'),say('dustin','...That\'s mine. I left a sandwich.'),say('otis','I\'ll go and let them out, sir. Floor by floor. By the STAIRS.')],prize:'Move faster, and roll 20% sooner, for good',f:()=>{p.k.sp+=8;p.k.dash+=.2}};
JOBS[16]={w:'marge',k:'find',i:'screw',need:3,what:['missing screw','missing screws'],ask:[say('marge','Pete says he doesn\'t need the instructions.'),say('hero','Where\'s Pete?'),say('marge','He\'s IN the bookcase, dear. He built it round himself in 1998. There are three screws missing and it won\'t come apart without them. Don\'t ask me how. I\'ve stopped asking how.')],
 wait:[say('marge','He\'s quite comfortable. He\'s got a lamp in there.')],end:[say('marge','That\'s them! Pete! PETE! The nice man\'s found your screws!'),say('hero','I can hear him.'),say('marge','He says he knew where they were all along.'),say('goat','I like Pete.')],prize:'+10% critical hits, for good',f:()=>{p.k.crit+=.1}};
JOBS[17]={w:'seven',k:'hunt',m:['armbot','opener'],need:6,what:['machine switched off','machines switched off'],ask:[say('seven','HELLO. I AM UNIT SEVEN. IT IS MY FIRST DAY.'),say('hero','How\'s it going?'),say('seven','I ASKED WHAT THE OPENERS ARE FOR. NOW NOBODY WILL SIT WITH ME AT LUNCH.'),say('hero','That was the right question, bud.'),say('seven','THEN PLEASE SWITCH SIX OF THEM OFF. I WOULD DO IT MYSELF. I HAVE NOT HAD THE TRAINING.')],
 wait:[say('seven','I AM KEEPING A TALLY. I AM ENJOYING THE TALLY.')],end:[say('seven','SIX. IT IS QUIETER. I CAN HEAR MY OWN FAN.'),say('hero','What are you going to do now?'),say('seven','I THOUGHT I MIGHT OPEN SOMETHING.'),say('hero','...You\'re hired.')],prize:'+10 damage, for good',f:()=>{p.k.dmg+=10}};

/* what Dennis says when Joel turns up with the key. one for each floor. the first floor's is in TALK.key, and the last floor hasn't got a key */
const KEYSAY={2:["You got Barry's ticket? He's been driving round in circles since the water came in. I used to wave.", "Doug's next. He can't leave his booth, but his arms can. Red circle on the floor, you move. Don't ever stand still."],
 3:["You unplugged Sweepy? I can hear the quiet from here. It's lovely.", "Now, the Repo Man. That hook of his drags you in, so roll through it. And look up. He drops CARS. If he charges, get a pillar between you."],
 4:["That's the Gnome King's key. He's going to be so cross when he grows back.", "It's the Regional Manager after this. He does a bit of everything, and he does it in a suit. Keep the goat for when he goes red."],
 5:["Randy gave you a pass? No? You took it? Good lad.", "Right, the Sale. Two hundred shoppers and one television. Hands come up through the red circles. Use the escalators down the sides and don't stop walking."],
 6:["You got out of a meeting with Janet? Nobody gets out of a meeting with Janet.", "That leaves HIM. He never moves and he never hurries. Red lines, roll through. Red circles, walk away. Learn the timetable."],
 7:["The Director's pass! Did he shout? He shouted at me once. I was only the frog.", "Chet's behind the red door. The lights fall on the red circles. And kid, he's very nice. Don't listen to any of it."],
 8:["Linda SIGNED for you? Thirty years and she's never signed for anybody.", "Same-Day's next. It's bolted to the floor, but it doesn't miss twice. Keep off the red circles and roll the hook."],
 9:["You got that off Nigel? I put in a claim with him in season one. I'm still waiting.", "The big door's got the Carry-On in it. When the red circle turns up, be somewhere else. Then hit it as it lands, before the socks."],
 10:["Corky let you have a wristband? I can still hear that song. I hear it when it rains.", "It's the castle next. Three jumps when he's angry. Bounce off a trampoline yourself and come down on HIM."],
 11:["You beat the goose. You BEAT the GOOSE. Sit down a minute. Do you want a sandwich?", "Her Majesty's the big one in the pond. She sends waves. Don't run from them. Roll through."],
 12:["Fitz has had the night off, then? About time. Two hundred years without a break.", "The Captain's Table is next. He steers that gravy boat straight at you, so step off to the side and hit him as he goes past."],
 13:["You got a k-y? Off wh-? Kid, there's no c-retaker on this floor. I looked it up.", "*kssht* If something goes missing in there, keep m-ving. Roll the moment you see it again. And talk to me the whole time. For me, not for you."],
 14:["Pam gave you an appointment? She used to work for me. She once put me on hold, and I was standing at the desk.", "The Wisdom Tooth is mine. I should have pulled it in season two. It jumps, so watch the red circle. And don't take its advice."],
 15:["Maurice handed that over? Did he do the thing where he's behind you? I've checked behind me four times.", "It's breakfast next. All of it, at once. When it charges, get out of the way. Mind the eggs. Mind ALL the eggs."],
 16:["You put the key together? With one bit left over? Give it here. I collect those.", "The Instructions Man doesn't talk, he just points. When he vanishes, move, because the flat-pack's coming down on wherever you were."],
 17:["That's the Foreman's pass. He's been on shift for nine hundred years, kid. You did him a favour.", "The next one's you. It's got your moves, and none of the good bits. So do something it wouldn't. Be nice to the goat."]};
const KEYTALK=f=>f===1?TALK.key:KEYSAY[f]?.map(t=>say('toad',t));

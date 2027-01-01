# Garage Door Joel

A retro dungeon crawler for phone, tablet or keyboard. Joel came to install a garage door opener. It installed him.

Nine floors and an ending: the stolen garages, a flooded parkade, a blacked-out parkade, a stolen suburb, an endless mall, Head Office, the TV studio, a warehouse, and floor 23 at the very bottom. Runs are saved on the device you play on.

## Controls

| | Touch | Keyboard |
|---|---|---|
| Move | Thumb stick (left or right thumb) | WASD or arrows |
| Hit, talk, use | Big button | Space |
| Roll | Blue button | Shift |
| Goat | Goat button | G |
| Potion | Potion button | H |
| Spell (after P2) | Purple button | F |
| Spell book | Gold button | R |
| Bag | Bag | I |

## Changing the game

Everything is plain JavaScript in `src/`. All the art and sound is made in code, so there are no image or audio files. After a change, run `python3 build.py` to rebuild `index.html`, and raise the number at the top of `sw.js` so installed copies update.

| File | What's in it |
|---|---|
| `game.js` | Rooms, fighting, loot, drawing |
| `floors.js` | Floor themes, monster and boss behaviour |
| `mall.js`, `office.js`, `studio.js` | Floors 5, 6 and 7 |
| `art.js`, `art2.js` | Pixel art |
| `wear.js` | How Joel looks in each hat, pair of boots and pocket item |
| `words.js`, `words2.js` | Story, jokes, gear |
| `story.js` | The intro, the training room, Dennis |
| `ui.js` | Menus and controls |
| `buzz.js` | Vibration |
| `icons.js` | Detailed pictures of every item |
| `classes.js` | Classes, spells and mana |
| `subs.js` | The eight subclasses |
| `death.js` | What happens when Joel dies |
| `books.js` | Spell books |
| `cards.js` | Item, spell and monster cards, and the vending machine |
| `papers.js` | Memos sorted by floor and citations sorted by kind |
| `report.js` | Brenda's grades at the end of each floor |
| `bench.js` | The workbench, scrap, weapon parts, blueprints, writing your own spell and the practice range |
| `works.js` | Floor 8 (the Warehouse), floor 23 (the Master Opener) and the Chairman |
| `ending.js` | The lift ride, the red handle, the ending, the credits and Callbacks |
| `ammo.js` | Shots and refills for weapons that shoot, and save codes |
| `balance.js` | Targets that keep weapons and gear fair for their floor and rarity |
| `rooms.js` | Bigger maps, puzzle rooms and side jobs |
| `trade.js` | The garage door puzzles: hang it, balance it, line up the safety eyes |
| `dustin.js` | Dustin's part of the story |
| `deep.js` | Floors 9 to 13: layouts, monsters, bosses and floor tricks |
| `deepart.js` | Pictures, gear and music for floors 9 to 13 |
| `deeptalk.js` | Story, side jobs, memos and two puzzles for floors 9 to 13 |
| `perks.js` | The level page: perks picked, totals and where boosts came from |
| `harder.js` | Makes each puzzle harder every time it comes back |
| `chaos.js` | Breakable scenery, stupid things to touch, showing off and presents from the audience |
| `repairs.js` | Broken garage doors: the puzzle rooms, ten kinds of repair at three levels |
| `twohands.js` | The Two-Tool Tradesman: a fifth class that carries two weapons |
| `rest.js` | The headlamp on P2, and sleeping on the couch to heal |
| `clock.js` | Keeps the floor clock running while a door is being fixed |
| `more.js` | Floors 14 to 17: mini bosses, the hotel class change, key parts, doors with several faults |
| `moreart.js` | Their pictures, rooms, gear and music |
| `moretalk.js` | Their words and people |
| `jobs2.js` | Engineer and Nail Slinger classes, and night school |
| `views.js` | Viewers in millions, and viewer awards |
| `bagbench.js` | The workbench, from the bag |
| `doll.js` | Joel at the top of the bag, with his gear, perks and buffs |
| `pranks.js` | Prank calls |
| `offair.js` | Floors with no cameras: no viewers till the next floor |
| `under.js` | Floors 18 to 22: whistle, tickets, offers, rewind, helpers, and the pipe puzzle |
| `underart.js` | Their pictures, rooms, gear and music |
| `undertalk.js` | Their words, people, jobs and memos |
| `finale.js` | The last fight, the handle and the ending |
| `crew.js` | The railing crew: the hard bosses for Overtime |
| `overtime.js` | Overtime: endless jobs that keep getting harder |
| `pixelfx.js` | Explosions, spells and hit effects, made with PixelFX (MIT, see LICENSE-pixelfx.txt) |
| `titleart.js` | The title screen |
| `sound.js` | Music and sound effects |

Fonts: Silkscreen and VT323, both under the SIL Open Font License.

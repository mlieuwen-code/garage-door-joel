"""Puts the files in src/ together into one page, index.html. Run: python3 build.py"""
import base64
b=lambda p:base64.b64encode(open('src/fonts/'+p,'rb').read()).decode()
s=open('src/page.html').read()
js='\n'.join(open('src/'+x).read() for x in['art.js','wear.js','sound.js','words.js','game.js','floors.js','ui.js','buzz.js','story.js','art2.js','words2.js','mall.js','office.js','studio.js','icons.js','classes.js','subs.js','death.js','books.js','cards.js','papers.js','report.js','bench.js','works.js','ending.js','ammo.js','balance.js','rooms.js','trade.js','dustin.js','deep.js','deepart.js','deeptalk.js','perks.js','harder.js','chaos.js','repairs.js','twohands.js','rest.js','clock.js','more.js','moreart.js','moretalk.js','jobs2.js','views.js','bagbench.js','doll.js','pranks.js','offair.js','under.js','underart.js','undertalk.js','finale.js','crew.js','overtime.js','pixelfx.js','titleart.js','go.js'])
# small pictures on the buttons
js=js.replace("mute(!!store.get('mute'))","for(const[i,n,w]of[['atk','b_bar',54],['roll','i_roll',34],['goatb','goat0',44],['pot','b_potion',36],['cic','coin',18],['bxi','box0',22]])$(i).insertAdjacentHTML('afterbegin',img(n,w));mute(!!store.get('mute'))")
for k,v in{'@SILK@':b('silkscreen-latin-400-normal.woff2'),'@SILKB@':b('silkscreen-latin-700-normal.woff2'),'@PIX@':b('vt323-latin-400-normal.woff2'),'@JS@':"{\n"+js+"\n}"}.items():s=s.replace(k,v)
# what makes it installable and playable offline
s=s.replace('<style>','<link rel="manifest" href="manifest.webmanifest"><link rel="apple-touch-icon" href="joel-180.png"><link rel="icon" href="joel-192.png"><meta name="theme-color" content="#140d1c"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-status-bar-style" content="black">\n<style>',1)
s=s.replace('</body>',"<script>if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{})</script></body>")
open('index.html','w').write(s);print('index.html',len(s)//1024,'KB')

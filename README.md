<div align="center">

<picture><source type="image/avif" srcset="https://raw.githubusercontent.com/shashankshekharans/shashankshekharans/main/assets/hero-loop.avif"><img src="assets/hero-loop.webp" alt="I make brands hard to resist. Beside the line, a small hexagon turns from corner to corner and pours out a fan of light. Its colours roll round while a white band travels along it. The last word changes to ignore, then forget" width="100%"></picture>

<sub><i>The hero section of my portfolio. Releasing soon. The hexagon refuses to sit still.</i></sub>

# Namaste, I am Shashank Shekhar

<a href="https://github.com/shashankshekharans"><img src="https://readme-typing-svg.demolab.com?font=DM+Sans&amp;weight=600&amp;size=22&amp;pause=1600&amp;color=F2559B&amp;center=true&amp;vCenter=true&amp;width=720&amp;lines=Marketing+ideas+made+useful;Tools+for+the+messy+middle+of+a+campaign;Story+first%2C+software+second" alt="Marketing ideas made useful. Tools for the messy middle of a campaign. Story first, software second."></a>

**I work in marketing. I also build the tools a marketing team keeps wishing it had.**

<img src="https://img.shields.io/badge/Marketing-Strategy-F88A4A?style=flat-square" alt="Marketing strategy">
<img src="https://img.shields.io/badge/Value-Storytelling-F2559B?style=flat-square" alt="Value storytelling">
<img src="https://img.shields.io/badge/Campaign-Planning-FDB95A?style=flat-square" alt="Campaign planning">
<img src="https://img.shields.io/badge/AI-Practical_use-5CCBE6?style=flat-square" alt="Practical AI">

<p align="center"><a href="https://www.linkedin.com/in/shashankshekharans/"><img src="https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=flat-square&amp;logo=linkedin&amp;logoColor=white" alt="LinkedIn"></a> <a href="https://x.com/SHASHANK_ANS"><img src="https://img.shields.io/badge/X-Follow-6B6F7C?style=flat-square&amp;logo=x&amp;logoColor=white" alt="X"></a> <a href="https://instagram.com/shashankshekharans/"><img src="https://img.shields.io/badge/Instagram-Follow-C13584?style=flat-square&amp;logo=instagram&amp;logoColor=white" alt="Instagram"></a></p>

</div>

## The work behind the work

A good campaign idea rarely fails in the meeting where it is approved. It struggles later, in the middle: the event list nobody trusts, the billboard options that arrive as a spreadsheet, the stack of business cards on Monday morning, the footage scattered across phones and drives.

I spend my days in marketing at AAJ Supply Chain Management, so that middle is where I live. I started building software to make it clearer. Each project below began as one of those moments. Read in order, they follow a campaign year from start to finish. Some are team tools that live in private repositories, so I describe them here.

---

## 1. Reading the room: AAJ Socials

<p><img src="https://img.shields.io/badge/repository-private-4B4F5C?style=flat-square" alt="Private repository"></p>

**Before planning a single post, it helps to know what everyone else is saying.**

Every morning AAJ Socials reads the public Instagram and LinkedIn posts of nine logistics competitors. It shows what each brand posts, which topics and formats earn more reaction than usual and what changed since the last period. Then it gets practical. It points out where AAJ can grow, suggests post ideas that cite the real competitor posts behind them and lays out a month of planned posts on the days and hours competitors post most. Every number is computed. An executive briefing puts it all in plain words for management.

<p align="center">
  <picture><source type="image/avif" srcset="https://raw.githubusercontent.com/shashankshekharans/shashankshekharans/main/assets/socials-tour.avif"><img src="assets/socials-tour.webp" alt="The AAJ Socials product film: a moving wall of real competitor posts sorts itself into a chart by topic, then the morning briefing, ideas backed by real posts, a month of planned posts and AAJ growing from 17 to 21 posts every four weeks" width="100%"></picture>
</p>

<p align="center"><sub>The one-minute product film, without the sound. Every post and screen in it is real.</sub></p>

## 2. Before the calendar fills up: [Event Tracker](https://github.com/shashankshekharans/event-tracker)

<p><img src="https://img.shields.io/github/last-commit/shashankshekharans/event-tracker?style=flat-square&amp;label=last%20update&amp;color=F2559B" alt="Last update"> <img src="https://img.shields.io/github/languages/top/shashankshekharans/event-tracker?style=flat-square&amp;color=F88A4A" alt="Python"></p>

**A promising event lands in the inbox. Then someone notices the brochure is from last year.**

Event Tracker gives the team a calendar it can question. Every listing traces its dates back to the source, so you can decide whether an event deserves a visit, a stall, a speaker pitch or an award entry. A weekly scan reads exhibition organizers, venues, associations and embassy trade-fair calendars, but only where their robots.txt and terms allow it. Anything it finds on its own stays an auto lead until a person confirms it with the organizer.

<p align="center">
  <a href="https://github.com/shashankshekharans/event-tracker"><img src="assets/event-tracker-board.webp" alt="Event Tracker board, 14 December 2026 edition: 130 upcoming events, 79 in the next 90 days, 84 routes to a stage and 149 award and CEO leads. A timeline shows ten confirmed events from ACETECH Delhi in December to Convergence India in March, two of them with open speaker calls. Below it, upcoming events by month and 105 of 203 sources scanned" width="100%"></a>
</p>

<p align="center"><sub>Drawn from the 14 December workbook. Every event on it is real.</sub></p>

<details>
<summary><b>Open the map: where the next 130 events are</b></summary>
<br>

Drag it, zoom in, click a pin. One event hasn't named its city yet.

```geojson
{"type":"FeatureCollection","features":[
{"type":"Feature","properties":{"City":"New Delhi","Upcoming events":61,"Next, confirmed":"Auto Expo, 6 Feb 2027","marker-color":"#E23F8D","marker-size":"large"},"geometry":{"type":"Point","coordinates":[77.209,28.614]}},
{"type":"Feature","properties":{"City":"Greater Noida","Upcoming events":16,"Next, confirmed":"Indusfood 2027, 8 Jan 2027","marker-color":"#E23F8D","marker-size":"large"},"geometry":{"type":"Point","coordinates":[77.504,28.474]}},
{"type":"Feature","properties":{"City":"Mumbai","Upcoming events":12,"Next, confirmed":"Outbound Travel Mart (OTM) Mumbai 2027, 1 Feb 2027","marker-color":"#E23F8D","marker-size":"large"},"geometry":{"type":"Point","coordinates":[72.878,19.076]}},
{"type":"Feature","properties":{"City":"Bengaluru","Upcoming events":8,"Next, confirmed":"IMTEX 2027, 21 Jan 2027","marker-color":"#E23F8D","marker-size":"medium"},"geometry":{"type":"Point","coordinates":[77.595,12.972]}},
{"type":"Feature","properties":{"City":"Chennai","Upcoming events":6,"Next, confirmed":"TTF Chennai 2027, 26 Feb 2027","marker-color":"#F88A4A","marker-size":"medium"},"geometry":{"type":"Point","coordinates":[80.271,13.083]}},
{"type":"Feature","properties":{"City":"Hyderabad","Upcoming events":6,"Next, confirmed":"BioAsia 2027, 15 Feb 2027","marker-color":"#F88A4A","marker-size":"medium"},"geometry":{"type":"Point","coordinates":[78.487,17.385]}},
{"type":"Feature","properties":{"City":"Kolkata","Upcoming events":4,"Next, confirmed":"Gifts World Expo Kolkata 2027, 2 Apr 2027","marker-color":"#F88A4A","marker-size":"medium"},"geometry":{"type":"Point","coordinates":[88.364,22.573]}},
{"type":"Feature","properties":{"City":"Gandhinagar","Upcoming events":3,"Next, confirmed":"WareEx India 2027, 29 Jan 2027","marker-color":"#F88A4A","marker-size":"small"},"geometry":{"type":"Point","coordinates":[72.637,23.216]}},
{"type":"Feature","properties":{"City":"Nagpur","Upcoming events":3,"Next, confirmed":"IIM Nagpur ICLSCM 2027, 24 Mar 2027","marker-color":"#F88A4A","marker-size":"small"},"geometry":{"type":"Point","coordinates":[79.088,21.146]}},
{"type":"Feature","properties":{"City":"Raipur","Upcoming events":2,"Next, still to verify":"FICCI State EdSkill Summit 2027, 15 Jan 2027","marker-color":"#F88A4A","marker-size":"small"},"geometry":{"type":"Point","coordinates":[81.63,21.251]}},
{"type":"Feature","properties":{"City":"Ahmedabad","Upcoming events":2,"Next, still to verify":"FICCI West India Skill Connect Summit 2027, 12 Feb 2027","marker-color":"#F88A4A","marker-size":"small"},"geometry":{"type":"Point","coordinates":[72.571,23.023]}},
{"type":"Feature","properties":{"City":"Navi Mumbai","Upcoming events":1,"Next, still to verify":"China Homelife / China Machinex (CHMLX) India 2026, 22 Dec 2026","marker-color":"#F88A4A","marker-size":"small"},"geometry":{"type":"Point","coordinates":[73.03,19.033]}},
{"type":"Feature","properties":{"City":"Kalyan","Upcoming events":1,"Next, confirmed":"POMS International Conference 2027, 7 Jan 2027","marker-color":"#F88A4A","marker-size":"small"},"geometry":{"type":"Point","coordinates":[73.13,19.24]}},
{"type":"Feature","properties":{"City":"Jaipur","Upcoming events":1,"Next, still to verify":"FICCI Regional Higher Education Conclave 2027, Jaipur, 18 Jan 2027","marker-color":"#F88A4A","marker-size":"small"},"geometry":{"type":"Point","coordinates":[75.787,26.912]}},
{"type":"Feature","properties":{"City":"Ludhiana","Upcoming events":1,"Next, still to verify":"Yarnex, Texindia & DyChem Texproces, 22 Jan 2027","marker-color":"#F88A4A","marker-size":"small"},"geometry":{"type":"Point","coordinates":[75.857,30.901]}},
{"type":"Feature","properties":{"City":"Visakhapatnam","Upcoming events":1,"Next, still to verify":"Andhra Pradesh Reverse Buyer-Seller Meet, Visakhapatnam 2027, 28 Jan 2027","marker-color":"#F88A4A","marker-size":"small"},"geometry":{"type":"Point","coordinates":[83.219,17.687]}},
{"type":"Feature","properties":{"City":"Kochi","Upcoming events":1,"Next, still to verify":"CIO 100 Awards & Conference India, 9 Sep 2027","marker-color":"#F88A4A","marker-size":"small"},"geometry":{"type":"Point","coordinates":[76.267,9.931]}}
]}
```

</details>

[Download the workbook](https://github.com/shashankshekharans/event-tracker/raw/main/docs/Event_Tracker.xlsx) · [Read how it works](https://github.com/shashankshekharans/event-tracker)

## 3. Before the booking: [Billboard Planner](https://github.com/shashankshekharans/billboard-planner)

<p><img src="https://img.shields.io/github/last-commit/shashankshekharans/billboard-planner?style=flat-square&amp;label=last%20update&amp;color=F2559B" alt="Last update"> <img src="https://img.shields.io/github/languages/top/shashankshekharans/billboard-planner?style=flat-square&amp;color=F88A4A" alt="TypeScript"> <a href="https://shashankshekharans.github.io/billboard-planner/#example"><img src="https://img.shields.io/website?url=https%3A%2F%2Fshashankshekharans.github.io%2Fbillboard-planner%2F&amp;style=flat-square&amp;label=live%20app&amp;up_message=online&amp;up_color=2C9FC4" alt="Live app status"></a></p>

**A media plan should show you the places.**

Outdoor media is usually chosen from rows of coordinates, rates and WhatsApp photos. Billboard Planner turns the vendor's sheet into a satellite map. Every board is pinned with its photo, size, rate and distance from your warehouse or store, along with radius rings and a costing table. The team ticks a shortlist and sends it on WhatsApp. The whole plan is one HTML file that opens on a laptop or a phone.

<p align="center">
  <a href="https://github.com/shashankshekharans/billboard-planner"><img src="https://raw.githubusercontent.com/shashankshekharans/billboard-planner/main/docs/images/aaj-swift-example.jpg" alt="Billboard Planner: a satellite map with site pins, photos, distance rings and costing" width="100%"></a>
</p>

[Explore the example plan](https://shashankshekharans.github.io/billboard-planner/#example) · [See how it works](https://github.com/shashankshekharans/billboard-planner)

## 4. After the event: [AAJ Contact Scan](https://github.com/shashankshekharans/aaj-scan)

<p><img src="https://img.shields.io/github/last-commit/shashankshekharans/aaj-scan?style=flat-square&amp;label=last%20update&amp;color=F2559B" alt="Last update"> <img src="https://img.shields.io/github/languages/top/shashankshekharans/aaj-scan?style=flat-square&amp;color=F88A4A" alt="TypeScript"> <a href="https://aaj.contact-scan.workers.dev/"><img src="https://img.shields.io/website?url=https%3A%2F%2Faaj.contact-scan.workers.dev&amp;style=flat-square&amp;label=live%20app&amp;up_message=online&amp;up_color=2C9FC4" alt="Live app status"></a></p>

**The conversations were good. The follow-up shouldn't get lost in the cards.**

After a trade show, two hundred cards have to become contacts. By card eighty, a `0` becomes an `O`. Contact Scan lets the team photograph the stack on a phone. AI reads each card, cross-checks it against the printed text and flags anything uncertain in plain language. A person approves every contact before it goes into a HubSpot-ready list. I tested every candidate model on 20 hard, real cards and counted the errors that would have slipped through unflagged. The two engines in use made none.

<p align="center">
  <a href="https://github.com/shashankshekharans/aaj-scan"><picture><source type="image/avif" srcset="https://raw.githubusercontent.com/shashankshekharans/shashankshekharans/main/assets/scan-film.avif"><img src="assets/scan-film.webp" alt="The AAJ Scan launch film. So we built AAJ Scan: snap the card, AI reads every line, it asks when it is not sure, you approve, then one tap gives a HubSpot CSV. Checked, not guessed." width="100%"></picture></a>
</p>

<p align="center"><sub>Part of the 37-second launch film. <a href="https://github.com/shashankshekharans/aaj-scan/blob/main/docs/assets/aaj-scan-launch.mp4">Watch all of it with sound</a>.</sub></p>

[Open the live app](https://aaj.contact-scan.workers.dev/) · [Read the project story](https://github.com/shashankshekharans/aaj-scan)

## 5. Telling the story: AAJ social videos

<p><img src="https://img.shields.io/badge/repository-private-4B4F5C?style=flat-square" alt="Private repository"></p>

**The footage existed. Nobody could find it.**

AAJ's warehouse and transport footage now lives in one library of about 900 clips, renders, graphics and sound files. Each clip is cut and tagged by look, subject and camera move, so the team can search, preview and shortlist in a browser. Finished reels come out of the same place.

<table>
  <tr>
    <td colspan="3"><img src="assets/video-library.webp" alt="The AAJ Video Asset Library in a browser: warehouse, transport, AI and 3D footage in a side menu, with B-roll collages of warehouses and racks shown as cards with scores, tags and a shortlist of three" width="100%"></td>
  </tr>
  <tr>
    <td colspan="3"><b>From the library to the feed.</b> The library holds the raw material: warehouse footage, 3D renders, brand graphics and music. Claude helps write each script and build the scenes. Higgsfield and Gemini make the AI images and music. Blender renders anything that needs real 3D. HyperFrames turns it into motion timed to the beat, then exports the finished reel. A few reels skip it and are built frame by frame in code. These six came out of it.</td>
  </tr>
  <tr>
    <td width="33%"><picture><source type="image/avif" srcset="https://raw.githubusercontent.com/shashankshekharans/shashankshekharans/main/assets/reel-every-city.avif"><img src="assets/reel-every-city.webp" alt="Every City, an AAJ Swift reel: a red truck drives along a turning planet past Indian monuments while city names land in turn" width="100%"></picture></td>
    <td width="33%"><picture><source type="image/avif" srcset="https://raw.githubusercontent.com/shashankshekharans/shashankshekharans/main/assets/reel-clock-and-road.avif"><img src="assets/reel-clock-and-road.webp" alt="Your Customer Is Counting, an AAJ Swift reel: a wristwatch whose strap is a road, with a truck driving along it as the hours pass" width="100%"></picture></td>
    <td width="33%"><picture><source type="image/avif" srcset="https://raw.githubusercontent.com/shashankshekharans/shashankshekharans/main/assets/reel-life-of-an-order.avif"><img src="assets/reel-life-of-an-order.webp" alt="The Life of an Order, an AAJ reel: a box travels from the rack along the conveyor to the dock in a photoreal 3D warehouse" width="100%"></picture></td>
  </tr>
  <tr>
    <td align="center"><b>Every City</b><br>The planet turns. Each city lands on the beat.<br><sub>HyperFrames · Gemini images · Higgsfield music</sub></td>
    <td align="center"><b>Your Customer Is Counting</b><br>The watch strap is the road.<br><sub>HyperFrames · flat vector, no footage</sub></td>
    <td align="center"><b>The Life of an Order</b><br>A whole warehouse, built in 3D.<br><sub>Blender, modelled by Claude · HyperFrames</sub></td>
  </tr>
  <tr>
    <td width="33%"><picture><source type="image/avif" srcset="https://raw.githubusercontent.com/shashankshekharans/shashankshekharans/main/assets/reel-before-the-shutters-close.avif"><img src="assets/reel-before-the-shutters-close.webp" alt="Before the Shutters Close, an AAJ Swift reel: a paper pop-up book turns its pages as a decorated truck leaves the dispatch dock, clears the check post at night and reaches the store before closing time" width="100%"></picture></td>
    <td width="33%"><picture><source type="image/avif" srcset="https://raw.githubusercontent.com/shashankshekharans/shashankshekharans/main/assets/reel-merry-christmas.avif"><img src="assets/reel-merry-christmas.webp" alt="Merry Christmas, an AAJ Swift reel in pixel art: Santa drives a red truck past snowy mountains, waves from the cab, then the scene turns into a knitted Christmas card" width="100%"></picture></td>
    <td width="33%"><picture><source type="image/avif" srcset="https://raw.githubusercontent.com/shashankshekharans/shashankshekharans/main/assets/reel-behind-every-gift.avif"><img src="assets/reel-behind-every-gift.webp" alt="The Hands Behind Every Gift, an AAJ reel: warehouse teams pick, pack and send parcels, then a thank-you to the people of AAJ" width="100%"></picture></td>
  </tr>
  <tr>
    <td align="center"><b>Before the Shutters Close</b><br>A delivery told as a pop-up book.<br><sub>HyperFrames · Three.js paper world</sub></td>
    <td align="center"><b>Merry Christmas</b><br>Santa takes the truck this year.<br><sub>Pixel art and music, both made in code</sub></td>
    <td align="center"><b>The Hands Behind Every Gift</b><br>A thank-you to the people who pack them.<br><sub>Real footage from the library · edited in Python</sub></td>
  </tr>
</table>

## What's cooking: Brand Kosh

<p><img src="https://img.shields.io/badge/repository-private-4B4F5C?style=flat-square" alt="Private repository"></p>

**Every brand team keeps a guideline PDF. Few people ever read one closely.**

Brand Kosh (*kosh* is Sanskrit for treasury) is a lexicon of brand guidelines. I've catalogued about 3,600 of them, from 1963 to 2026, across 110 countries. Each entry gives a short reading of how the brand works. After that come its exact specifications, each cited to the page it came from, then a longer study. Ferrari's 2004 manual, for instance, came on a CD in Italian and English. Its page 32 admits that the origin of Ferrari red is uncertain. Just over 300 entries are written so far. The first hundred go public once I've checked every one of them.

<p align="center">
  <img src="assets/brand-kosh.webp" alt="Four views of Brand Kosh: the lexicon's home page, the London Underground entry, pictures from the 1970 New York City Transit Authority manual and Shazam's colours with their page numbers" width="100%">
</p>

### Also on the stove: my portfolio

The light fan at the top of this page is its opening screen. The hexagon in it is also my logo. Cut it at exactly 30° into five equal bands and it becomes an S, for Shashank.

<p align="center">
  <picture><source type="image/avif" srcset="https://raw.githubusercontent.com/shashankshekharans/shashankshekharans/main/assets/logo-construction.avif"><img src="assets/logo-construction.webp" alt="The S logo drawn from geometry: a hexagon 10 units tall and 4 root 3 wide on an isometric grid, cut by four dashed lines at theta equal to 30 degrees. The rule reads h equals 2.5 times tan theta times w" width="100%"></picture>
</p>

<details>
<summary><b>Pick it up and spin it</b> (a real 3D model, drag to turn)</summary>
<br>

```stl
solid S_at_30_degrees
facet normal 0 -0.819 0.574
outer loop
vertex -69.3 70.5 324.7
vertex 138.6 1.6 226.4
vertex 138.6 47.5 292
endloop
endfacet
facet normal 0 -0.819 0.574
outer loop
vertex -69.3 70.5 324.7
vertex 138.6 47.5 292
vertex 0 93.4 357.5
endloop
endfacet
facet normal 0 0.819 -0.574
outer loop
vertex -69.3 113.1 294.9
vertex 138.6 90.1 262.1
vertex 138.6 44.2 196.6
endloop
endfacet
facet normal 0 0.819 -0.574
outer loop
vertex -69.3 113.1 294.9
vertex 0 136 327.7
vertex 138.6 90.1 262.1
endloop
endfacet
facet normal -0.5 -0.497 -0.709
outer loop
vertex -69.3 70.5 324.7
vertex -69.3 113.1 294.9
vertex 138.6 44.2 196.6
endloop
endfacet
facet normal -0.5 -0.497 -0.709
outer loop
vertex -69.3 70.5 324.7
vertex 138.6 44.2 196.6
vertex 138.6 1.6 226.4
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 138.6 1.6 226.4
vertex 138.6 44.2 196.6
vertex 138.6 90.1 262.1
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 138.6 1.6 226.4
vertex 138.6 90.1 262.1
vertex 138.6 47.5 292
endloop
endfacet
facet normal 0.5 0.497 0.709
outer loop
vertex 138.6 47.5 292
vertex 138.6 90.1 262.1
vertex 0 136 327.7
endloop
endfacet
facet normal 0.5 0.497 0.709
outer loop
vertex 138.6 47.5 292
vertex 0 136 327.7
vertex 0 93.4 357.5
endloop
endfacet
facet normal -0.5 0.497 0.709
outer loop
vertex 0 93.4 357.5
vertex 0 136 327.7
vertex -69.3 113.1 294.9
endloop
endfacet
facet normal -0.5 0.497 0.709
outer loop
vertex 0 93.4 357.5
vertex -69.3 113.1 294.9
vertex -69.3 70.5 324.7
endloop
endfacet
facet normal 0 -0.819 0.574
outer loop
vertex -138.6 47.5 292
vertex -138.6 1.6 226.4
vertex 138.6 -90.1 95.4
endloop
endfacet
facet normal 0 -0.819 0.574
outer loop
vertex -138.6 47.5 292
vertex 138.6 -90.1 95.4
vertex 138.6 -44.2 160.9
endloop
endfacet
facet normal 0 0.819 -0.574
outer loop
vertex -138.6 90.1 262.1
vertex 138.6 -47.5 65.5
vertex -138.6 44.2 196.6
endloop
endfacet
facet normal 0 0.819 -0.574
outer loop
vertex -138.6 90.1 262.1
vertex 138.6 -1.6 131.1
vertex 138.6 -47.5 65.5
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -138.6 47.5 292
vertex -138.6 90.1 262.1
vertex -138.6 44.2 196.6
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -138.6 47.5 292
vertex -138.6 44.2 196.6
vertex -138.6 1.6 226.4
endloop
endfacet
facet normal -0.5 -0.497 -0.709
outer loop
vertex -138.6 1.6 226.4
vertex -138.6 44.2 196.6
vertex 138.6 -47.5 65.5
endloop
endfacet
facet normal -0.5 -0.497 -0.709
outer loop
vertex -138.6 1.6 226.4
vertex 138.6 -47.5 65.5
vertex 138.6 -90.1 95.4
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 138.6 -90.1 95.4
vertex 138.6 -47.5 65.5
vertex 138.6 -1.6 131.1
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 138.6 -90.1 95.4
vertex 138.6 -1.6 131.1
vertex 138.6 -44.2 160.9
endloop
endfacet
facet normal 0.5 0.497 0.709
outer loop
vertex 138.6 -44.2 160.9
vertex 138.6 -1.6 131.1
vertex -138.6 90.1 262.1
endloop
endfacet
facet normal 0.5 0.497 0.709
outer loop
vertex 138.6 -44.2 160.9
vertex -138.6 90.1 262.1
vertex -138.6 47.5 292
endloop
endfacet
facet normal 0 -0.819 0.574
outer loop
vertex -138.6 -44.2 160.9
vertex -138.6 -90.1 95.4
vertex 0 -136 29.8
endloop
endfacet
facet normal 0 -0.819 0.574
outer loop
vertex -138.6 -44.2 160.9
vertex 0 -136 29.8
vertex 69.3 -113.1 62.6
endloop
endfacet
facet normal 0 0.819 -0.574
outer loop
vertex -138.6 -1.6 131.1
vertex 0 -93.4 0
vertex -138.6 -47.5 65.5
endloop
endfacet
facet normal 0 0.819 -0.574
outer loop
vertex -138.6 -1.6 131.1
vertex 69.3 -70.5 32.8
vertex 0 -93.4 0
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -138.6 -44.2 160.9
vertex -138.6 -1.6 131.1
vertex -138.6 -47.5 65.5
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -138.6 -44.2 160.9
vertex -138.6 -47.5 65.5
vertex -138.6 -90.1 95.4
endloop
endfacet
facet normal -0.5 -0.497 -0.709
outer loop
vertex -138.6 -90.1 95.4
vertex -138.6 -47.5 65.5
vertex 0 -93.4 0
endloop
endfacet
facet normal -0.5 -0.497 -0.709
outer loop
vertex -138.6 -90.1 95.4
vertex 0 -93.4 0
vertex 0 -136 29.8
endloop
endfacet
facet normal 0.5 -0.497 -0.709
outer loop
vertex 0 -136 29.8
vertex 0 -93.4 0
vertex 69.3 -70.5 32.8
endloop
endfacet
facet normal 0.5 -0.497 -0.709
outer loop
vertex 0 -136 29.8
vertex 69.3 -70.5 32.8
vertex 69.3 -113.1 62.6
endloop
endfacet
facet normal 0.5 0.497 0.709
outer loop
vertex 69.3 -113.1 62.6
vertex 69.3 -70.5 32.8
vertex -138.6 -1.6 131.1
endloop
endfacet
facet normal 0.5 0.497 0.709
outer loop
vertex 69.3 -113.1 62.6
vertex -138.6 -1.6 131.1
vertex -138.6 -44.2 160.9
endloop
endfacet
endsolid S_at_30_degrees
```

</details>

The site and a few small games inside it are still in a private repository. They go public when they're ready.

---

## How I make things

I start with a marketing problem: *Who needs this? What decision are they trying to make? What would get in their way?* Then I pick the tools that fit the answer. I care about the words on the screen as much as the code behind them.

<p align="center">
  <img src="https://skillicons.dev/icons?i=ts,py,nextjs,react,astro,tailwind,nodejs,cloudflare,sqlite,git,blender&amp;perline=11" alt="TypeScript, Python, Next.js, React, Astro, Tailwind CSS, Node.js, Cloudflare, SQLite, Git and Blender">
</p>
<p align="center">
  <img src="https://img.shields.io/badge/Claude-D97757?style=flat-square&amp;logo=claude&amp;logoColor=white" alt="Claude">
  <img src="https://img.shields.io/badge/GPT-4B4F5C?style=flat-square" alt="GPT">
  <img src="https://img.shields.io/badge/Gemini-4285F4?style=flat-square&amp;logo=googlegemini&amp;logoColor=white" alt="Gemini">
  <img src="https://img.shields.io/badge/Canva-00A5AD?style=flat-square" alt="Canva">
  <img src="https://img.shields.io/badge/HubSpot-FF5C35?style=flat-square&amp;logo=hubspot&amp;logoColor=white" alt="HubSpot">
  <img src="https://img.shields.io/badge/HyperFrames-4B4F5C?style=flat-square" alt="HyperFrames">
  <img src="https://img.shields.io/badge/Higgsfield-D1FE17?style=flat-square" alt="Higgsfield">
  <img src="https://img.shields.io/badge/Excel-217346?style=flat-square" alt="Excel">
</p>

Most of it begins as one line in a notebook. I think it through with Claude and GPT, connected over MCP to the tool that suits the job. Here are five of those lines with what they turned into.

<p align="center">
  <picture><source type="image/avif" srcset="https://raw.githubusercontent.com/shashankshekharans/shashankshekharans/main/assets/idea-to-finished-work.avif"><img src="assets/idea-to-finished-work.webp" alt="An idea goes into a hexagon with Claude and GPT beside it. Light pours out through one of five tools and lands as finished work: Canva makes a carousel on where a late shipment loses its hours, Blender makes The Life of an Order, HyperFrames makes Every City, Higgsfield makes three video ads that sell warehousing to a busy founder and HubSpot receives two hundred business cards read by AAJ Scan" width="100%"></picture>
</p>

## On GitHub lately

Redrawn every morning. Much of my work sits in private repositories, which GitHub counts but doesn't show.

<p align="center">
  <picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/shashankshekharans/shashankshekharans/output/hex-calendar-dark.svg"><img src="https://raw.githubusercontent.com/shashankshekharans/shashankshekharans/output/hex-calendar-light.svg" alt="My last 14 weeks on GitHub drawn as hexagons. The bigger the hexagon, the busier the day" width="100%"></picture>
</p>

<p align="center">
  <picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/shashankshekharans/shashankshekharans/output/rhythm-dark.svg"><img src="https://raw.githubusercontent.com/shashankshekharans/shashankshekharans/output/rhythm-light.svg" alt="My current streak in days, the hours of the day I commit at in Indian time and the languages I write in" width="100%"></picture>
</p>

<p align="center">
  <picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/shashankshekharans/shashankshekharans/output/shooter-dark.svg"><img src="https://raw.githubusercontent.com/shashankshekharans/shashankshekharans/output/shooter-light.svg" alt="Prism Run, the side-scrolling shooter from my portfolio, played over my last 12 months on GitHub. Each day I contributed is an enemy, tougher on busier days. The score counts up my contributions" width="100%"></picture>
</p>
<p align="center"><sub>Prism Run, the game on my portfolio's home page, flown over my last 12 months. Busier days send tougher enemies.</sub></p>

<p align="center">
  <picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/shashankshekharans/shashankshekharans/output/snake-dark.svg"><img src="https://raw.githubusercontent.com/shashankshekharans/shashankshekharans/output/snake-light.svg" alt="A snake eating its way through my year of contributions" width="100%"></picture>
</p>
<p align="center"><sub>The same 12 months, eaten by the classic snake.</sub></p>

<div align="center">

---

**If you're working through a messy marketing workflow, I'd love to compare notes.**

[Explore my repositories](https://github.com/shashankshekharans?tab=repositories) · [Find me on LinkedIn](https://www.linkedin.com/in/shashankshekharans/)

<img src="https://komarev.com/ghpvc/?username=shashankshekharans&amp;style=flat-square&amp;color=121522&amp;label=profile+views" alt="Profile views">

</div>

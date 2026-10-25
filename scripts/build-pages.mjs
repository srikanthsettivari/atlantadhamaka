import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const phoneDisplay = "+1 943-238-5942";
const phoneTel = "+19432385942";
const email = "atlantadhamaka@gmail.com";

const services = [
  {
    id: "service-planning",
    file: "planning.html",
    name: "Full Event Planning &amp; Coordination",
    blurb: "A single plan for the weekend—vendors, timing, and on-site cues held in one place.",
    lede: "From the first vendor call to the last thank-you dance, one team keeps your Atlanta celebration on track.",
    description: "Full Indian wedding and event planning in Atlanta and Cumming, GA—vendor coordination, run of show, and on-site management.",
    article: `
      <p>Indian weddings and big family celebrations move fast. Atlanta Dhamaka holds the plan so you are not the one chasing vendors between Haldi, ceremony, and reception. We coordinate the pieces, keep the timeline honest, and stay on site until the last cue lands.</p>
      <h2>What this covers</h2>
      <ul class="check-list">
        <li>Planning from the concept through the day itself</li>
        <li>Vendor coordination</li>
        <li>On-site management</li>
      </ul>
      <p>Call with the occasion and the date. We will walk the details with you so the day matches the celebration you have in mind.</p>`
  },
  {
    id: "service-decor",
    file: "decor.html",
    name: "Decor",
    blurb: "Stages, florals, draping, and table styling that set the room.",
    lede: "The stage, the entrance, the tables, and the light, designed around your celebration.",
    description: "Atlanta Dhamaka decor for weddings, graduations, birthdays, and anniversaries.",
    article: `
      <p>Decor is the first thing guests see and the backdrop for every photo. Atlanta Dhamaka plans the look of the room with the program, so the ceremony, dinner, and dance floor each have a clear setting.</p>
      <h2>What we style</h2>
      <ul class="check-list">
        <li>Ceremony and stage backdrops</li>
        <li>Floral, fabric, and entrance styling</li>
        <li>Table settings and centerpieces</li>
        <li>Uplighting and decorative lighting</li>
        <li>Theme details for birthdays, graduations, and anniversaries</li>
      </ul>
      <h2>How it fits the day</h2>
      <p>We line the decor up with the hall layout, the catering timeline, and the photo plan. A backdrop should frame the couple or the guest of honor, and it should leave room for the emcee, the DJ, and a clear path for guests.</p>
      <p>Tell us the occasion, the colors you want, and whether the event is a ceremony, a party, or both. We will propose a setup that matches the guest count.</p>`
  },
  {
    id: "service-dj",
    file: "dj.html",
    name: "DJ Services",
    blurb: "Bollywood, Tollywood, and the songs your crowd actually knows—timed to the program.",
    lede: "A wedding DJ in Atlanta who reads the room: soft through dinner, full floor when the family is ready.",
    description: "Wedding DJ in Atlanta for Indian events—Bollywood, Tollywood, regional Indian, and EDM for Haldi, Sangeet, and receptions.",
    article: `
      <p>The right playlist is not a dump of hits—it is a timeline. Atlanta Dhamaka DJs mix Bollywood, Tollywood, regional Indian, and EDM around your must-plays, your do-not-plays, and the cues the emcee and dancers need.</p>
      <p>Ceremony and dinner stay conversational. When the floor opens, the energy rises with the family already in the room—not against them.</p>
      <h2>What the set includes</h2>
      <ul class="check-list">
        <li>Bollywood, Tollywood, regional Indian, and EDM</li>
        <li>Music for ceremony, cocktail hour, and reception</li>
        <li>A playlist built from the songs you care about</li>
        <li>Speakers sized to the hall</li>
        <li>Dance-floor lighting and uplighting</li>
        <li>Cues shared with the emcee and dance choreography</li>
      </ul>
      <h2>How it fits the day</h2>
      <p>Share the must-play songs, the do-not-play list, and the moments that need a specific track, such as an entrance or a first dance. We coordinate those cues so a choreographed number is not stepped on by the next song.</p>`
  },
  {
    id: "service-photo",
    file: "photo-videography.html",
    name: "Photography &amp; Video",
    blurb: "Portraits, candid joy, and a highlight film that follows the people—not only the decor.",
    lede: "Photography and film for Indian weddings in Atlanta that stay with the family from vows to dance floor.",
    description: "Atlanta Dhamaka photography and video for Indian weddings, ceremonies, performances, and guests in Atlanta, GA.",
    article: `
      <p>Decor is beautiful for a night. Photos are what your family keeps. Atlanta Dhamaka covers the ceremony, the quiet portraits, the speeches, and the party—with a shot list built from the moments you name before the day starts.</p>
      <p>We work around backdrops and booths so aisles stay clear and the Photo 360 station does not steal the main coverage.</p>
      <h2>What we cover</h2>
      <ul class="check-list">
        <li>Ceremony and reception photography</li>
        <li>Candid moments and posed family portraits</li>
        <li>A highlight film of the day</li>
        <li>Coordination with decor so backdrops and aisles stay clear</li>
        <li>A plan that leaves room for the Photo 360 booth</li>
      </ul>
      <h2>How it fits the day</h2>
      <p>Before the event we map the moments you want kept: family introductions, a surprise, a speech, a dance. That list becomes the shot plan, so the team is in place instead of guessing once the program starts.</p>`
  },
  {
    id: "service-airbnb",
    file: "airbnb.html",
    name: "Airbnb",
    blurb: "Guest stays arranged around the celebration for family coming into Atlanta.",
    lede: "Homes for out-of-town family and friends, planned around the event schedule.",
    description: "Atlanta Dhamaka guest stay planning, including Airbnb homes for event weekends.",
    article: `
      <p>When family is flying in, the stay is part of the event. Atlanta Dhamaka helps you place guests in homes, including Airbnb stays, that fit the group and sit close enough to the hall for the schedule you have.</p>
      <h2>What we coordinate</h2>
      <ul class="check-list">
        <li>Group stays sized to your guest list</li>
        <li>Homes near the venue when the day is tightly timed</li>
        <li>Check-in and check-out lined up with the event</li>
        <li>One planning contact while you book the celebration itself</li>
      </ul>
      <h2>How it fits the day</h2>
      <p>Share who is traveling, how many households you need, and the dates. We look for stays that match the weekend, then keep that plan next to the hall, decor, and pickup times so guests are not scattered across the city.</p>`
  },
  {
    id: "service-emcee",
    file: "emcee.html",
    name: "MC / Host",
    blurb: "Our charismatic MC engages guests, introduces key moments, and maintains high energy throughout your event.",
    lede: "Our charismatic MC engages guests, introduces key moments, and maintains high energy throughout your event.",
    description: "Atlanta Dhamaka MC and host services for weddings, graduations, birthdays, and anniversaries.",
    article: `
      <p>Our charismatic MC engages guests, introduces key moments, and maintains high energy throughout your event. From on-the-spot dance instruction to light-hearted storytelling, we ensure every guest feels welcomed and entertained, making your celebration unforgettable.</p>
      <p>The host also holds the thread of the day. Guests know who is being honored, what happens next, and when it is time to sit, eat, or stand for a dance.</p>
      <h2>What the host handles</h2>
      <ul class="check-list">
        <li>A run of show from arrival to the last dance</li>
        <li>Welcomes and family acknowledgements</li>
        <li>Introductions for speeches and special dances</li>
        <li>On-the-spot dance instruction and light-hearted storytelling</li>
        <li>Games or crowd moments when you want them</li>
        <li>Cues with the DJ, catering, and choreography</li>
      </ul>
      <h2>How it fits the day</h2>
      <p>We write the flow with you: names to pronounce, people to thank, and moments that should stay unannounced. The host, DJ, and dance team work from the same order so the program does not stall between segments.</p>`
  },
  {
    id: "service-catering",
    file: "catering.html",
    name: "Catering",
    blurb: "Menus and service timed to speeches, dances, and the pace of the room.",
    lede: "Food service planned to your guest count and the rhythm of the celebration.",
    description: "Atlanta Dhamaka catering for weddings, graduations, birthdays, and anniversaries.",
    article: `
      <p>Catering has to land on time. Guests should eat while speeches and dances still have a place in the program, not after the room has already thinned out.</p>
      <h2>What we plan</h2>
      <ul class="check-list">
        <li>Menus for weddings and private celebrations</li>
        <li>Buffet and live-station service</li>
        <li>Indian celebration dishes and other menus you choose</li>
        <li>Service timed around speeches, cake, and dancing</li>
        <li>Dietary needs you share before the event</li>
      </ul>
      <h2>How it fits the day</h2>
      <p>We start with the guest count, the meal style, and the hall's kitchen limits. From there the menu, the staffing, and the service window are set with the emcee and the decor layout so lines, stages, and tables do not fight each other.</p>`
  },
  {
    id: "service-dance",
    file: "dance-choreo.html",
    name: "Dance Choreo",
    blurb: "Entries, couple dances, and group numbers rehearsed before the event.",
    lede: "Choreography for the couple, the family, and the friends who want a number of their own.",
    description: "Atlanta Dhamaka dance choreography for weddings, birthdays, and other celebrations.",
    article: `
      <p>A dance lands when the people in it know the music, the order, and where they stand. We build those numbers with you before the event, then cue them live with the DJ and the emcee.</p>
      <h2>What we choreograph</h2>
      <ul class="check-list">
        <li>Couple entries and a first dance</li>
        <li>Family and friends group dances</li>
        <li>Sangeet-style performances and reception numbers</li>
        <li>A rehearsal schedule before the event</li>
        <li>Stage spacing checked against the hall and the decor</li>
      </ul>
      <h2>How it fits the day</h2>
      <p>Tell us who wants to dance and which moments are the big ones. We keep routines realistic for the group, teach them in rehearsal, and place them in the run of show so costumes, photos, and the next course still have time.</p>`
  },
  {
    id: "service-hall",
    file: "event-hall.html",
    name: "Event Hall",
    blurb: "A room chosen and laid out for your guest count, stage, and dance floor.",
    lede: "Hall planning for the size of the list, the program, and the way you want the room to feel.",
    description: "Atlanta Dhamaka event hall planning, layout, and setup for private celebrations.",
    article: `
      <p>The hall decides what is possible: how many guests sit comfortably, where the stage goes, and whether dinner and dancing can share the same room.</p>
      <h2>What we handle</h2>
      <ul class="check-list">
        <li>Hall options for your guest count</li>
        <li>Stage, seating, and dance-floor layout</li>
        <li>Setup and cleanup coordination</li>
        <li>Styling planned with the decor team</li>
        <li>A room that works for photos, catering, and sound</li>
      </ul>
      <h2>How it fits the day</h2>
      <p>Bring the date, the headcount, and the shape of the event, whether that is a ceremony plus reception or a party in one room. We match the hall to that plan and design the floor so guests, staff, and the photo team can move.</p>`
  },
  {
    id: "service-360",
    file: "photo-360.html",
    name: "Photo 360",
    blurb: "A 360° booth for slow-motion spins guests line up to share.",
    lede: "A 360-degree photo booth that gives every guest a clip from the celebration.",
    description: "Atlanta Dhamaka Photo 360 booth for weddings, birthdays, graduations, and anniversaries.",
    article: `
      <p>Photo 360 is the station guests use between dinner and dancing. They step in, the platform turns, and they leave with a slow-motion clip from the night.</p>
      <h2>What the booth includes</h2>
      <ul class="check-list">
        <li>A 360° platform for guests and the guest of honor</li>
        <li>Placement during cocktail hour or on the dance floor</li>
        <li>Music and an overlay for your event</li>
        <li>A simple line so people keep moving</li>
        <li>Space planned so the booth does not block photos or catering</li>
      </ul>
      <h2>How it fits the day</h2>
      <p>We pick a spot with power, a background that looks good on camera, and enough room for a short line. It pairs naturally with photo and video coverage, which stays on the program while the booth catches the guests.</p>`
  },
  {
    id: "service-cultural",
    file: "cultural-program.html",
    name: "Cultural Program &amp; Run-of-Show Design",
    blurb: "We help you design impressive cultural segments for your event, blending traditional customs with modern entertainment.",
    lede: "We help you design impressive cultural segments for your event, blending traditional customs with modern entertainment.",
    description: "Cultural program and run-of-show design for Indian and fusion celebrations in Atlanta.",
    article: `
      <p>We help you design impressive cultural segments for your event, blending traditional customs with modern entertainment. Our expertise builds a cohesive flow that captivates audiences and creates memorable moments during your celebration.</p>
      <h2>What this covers</h2>
      <ul class="check-list">
        <li>Cultural segments for the celebration</li>
        <li>Traditional customs set beside modern entertainment</li>
        <li>A run of show with a cohesive flow</li>
      </ul>
      <p>Share the rituals and performances you want in the program. We place them in an order the host, DJ, and guests can follow.</p>`
  },
  {
    id: "service-backdrops",
    file: "backdrops.html",
    name: "Backdrops &amp; Photo-Booth Experiences",
    blurb: "Enhance your event's visual appeal with custom backdrops and engaging photo-booth setups.",
    lede: "Enhance your event's visual appeal with custom backdrops and engaging photo-booth setups.",
    description: "Custom backdrops and photo-booth setups for Atlanta Dhamaka celebrations.",
    article: `
      <p>Enhance your event's visual appeal with custom backdrops and engaging photo-booth setups. Perfect for capturing the fun of your celebration, we ensure all designs match your theme, making every photo a lasting memory!</p>
      <h2>What this covers</h2>
      <ul class="check-list">
        <li>Custom backdrops</li>
        <li>Photo-booth setups</li>
        <li>Designs matched to your theme</li>
      </ul>
      <p>Decor and Photo 360 are the detailed versions of this service when you want the room styled, or a 360° booth on its own.</p>`
  }
];

const servicePhotos = {
  "planning.html": {
    folder: "planning",
    photos: [
      { file: "cover.png", alt: "Planner with a microphone and clipboard in front of gold and white balloons", caption: "Event planning", position: "center top" },
      { file: "room.png", alt: "Wide view of a decorated event hall", caption: "The room" },
      { file: "stage.png", alt: "Gold and ivory stage drapes with a floral arch", caption: "Stage backdrop" }
    ]
  },
  "decor.html": {
    folder: "decor",
    photos: [
      { file: "stage.png", alt: "Gold and ivory stage drapes with a floral arch", caption: "Stage backdrop" },
      { file: "entrance.png", alt: "Decorated event entrance with fabric and flowers", caption: "Entrance styling" },
      { file: "tables.png", alt: "Reception tables with gold centerpieces", caption: "Table styling" }
    ]
  },
  "dj.html": {
    folder: "dj",
    photos: [
      { file: "cover.png", alt: "DJ booth and a crowded dance floor under purple and pink lights", caption: "DJ services" },
      { file: "booth.png", alt: "DJ booth with turntables and warm stage light", caption: "DJ booth" },
      { file: "lights.png", alt: "Dance floor washed in gold uplighting", caption: "Dance-floor lighting" },
      { file: "sound.png", alt: "Speakers set beside a decorated stage", caption: "Sound for the hall" }
    ]
  },
  "photo-videography.html": {
    folder: "photo-videography",
    photos: [
      { file: "cover.png", alt: "Photo and video crew filming guests at a celebration", caption: "Photography and video" },
      { file: "crew.png", alt: "Photo and video crew filming a celebration", caption: "Coverage crew" },
      { file: "portrait.png", alt: "Portrait setup in front of gold drapes", caption: "Portrait setup" },
      { file: "camera.png", alt: "Camera on a gimbal at an evening event", caption: "Film camera" }
    ]
  },
  "airbnb.html": {
    folder: "airbnb",
    photos: [
      { file: "living.png", alt: "Guest living room styled for an event weekend", caption: "Shared living room" },
      { file: "bedroom.png", alt: "Guest bedroom with white linens and warm light", caption: "Guest bedroom" },
      { file: "exterior.png", alt: "House exterior at dusk with a lit entry", caption: "Stay exterior" }
    ]
  },
  "emcee.html": {
    folder: "emcee",
    photos: [
      { file: "cover.png", alt: "Host in a burgundy gown with a microphone beside gold balloons", caption: "MC and host", position: "center top" },
      { file: "host.png", alt: "Host with a microphone on a lit stage", caption: "Host on stage" },
      { file: "mic.png", alt: "Microphone stand on a decorated stage", caption: "Stage microphone" },
      { file: "crowd.png", alt: "Host addressing seated guests in a hall", caption: "Program hosting" }
    ]
  },
  "catering.html": {
    folder: "catering",
    photos: [
      { file: "buffet.png", alt: "Buffet of celebration dishes in serving bowls", caption: "Buffet service" },
      { file: "station.png", alt: "Live food station at an evening event", caption: "Live station" },
      { file: "plating.png", alt: "Plated dinner on a gold charger", caption: "Plated dinner" }
    ]
  },
  "dance-choreo.html": {
    folder: "dance-choreo",
    photos: [
      { file: "group.png", alt: "Group dance performance on a decorated stage", caption: "Group number" },
      { file: "couple.png", alt: "Couple dancing under warm reception lights", caption: "Couple dance" },
      { file: "rehearsal.png", alt: "Dancers rehearsing in a hall before an event", caption: "Rehearsal" }
    ]
  },
  "event-hall.html": {
    folder: "event-hall",
    photos: [
      { file: "room.png", alt: "Wide view of a decorated event hall", caption: "The room" },
      { file: "seating.png", alt: "Round guest tables set in an event hall", caption: "Seating layout" },
      { file: "stage.png", alt: "Hall stage with drapes and a dance floor", caption: "Stage and floor" }
    ]
  },
  "photo-360.html": {
    folder: "photo-360",
    photos: [
      { file: "booth.png", alt: "360 photo booth platform with a ring of lights", caption: "360 booth" },
      { file: "guests.png", alt: "Couple standing on a lit 360 photo platform", caption: "Guests on the platform" },
      { file: "floor.png", alt: "360 booth placed beside a dance floor", caption: "Booth on the floor" }
    ]
  },
  "cultural-program.html": {
    folder: "cultural-program",
    photos: [
      { file: "cover.png", alt: "Couple dancing in traditional attire during a cultural segment", caption: "Cultural segment", position: "center top" },
      { file: "group.png", alt: "Group dance performance on a decorated stage", caption: "Group number" },
      { file: "host.png", alt: "Host with a microphone on a lit stage", caption: "Host on stage" }
    ]
  },
  "backdrops.html": {
    folder: "backdrops",
    photos: [
      { file: "cover.png", alt: "Navy and gold backdrop with flowers, peacocks, and a ring light", caption: "Backdrop and photo booth" },
      { file: "stage.png", alt: "Gold and ivory stage drapes with a floral arch", caption: "Stage backdrop" },
      { file: "booth.png", alt: "360 photo booth platform with a ring of lights", caption: "Photo booth" }
    ]
  }
};

const serviceOrder = [
  "planning.html",
  "dj.html",
  "emcee.html",
  "cultural-program.html",
  "photo-videography.html",
  "backdrops.html",
  "decor.html",
  "catering.html",
  "dance-choreo.html",
  "event-hall.html",
  "airbnb.html",
  "photo-360.html"
];

for (const service of services) {
  Object.assign(service, servicePhotos[service.file]);
}
services.sort((a, b) => serviceOrder.indexOf(a.file) - serviceOrder.indexOf(b.file));

const events = [
  {
    id: "event-wedding",
    file: "wedding.html",
    folder: "wedding",
    photos: [
      { file: "stage.png", alt: "Gold and ivory wedding stage with a floral arch", caption: "Ceremony stage" },
      { file: "dance.png", alt: "Couple dancing at a wedding reception", caption: "Reception dance floor" },
      { file: "table.png", alt: "Wedding table with gold chargers and white roses", caption: "Table setting" }
    ],
    action: "Plan a wedding",
    name: "Wedding",
    blurb: "Ceremony, portraits, dinner, and dancing handled as one wedding day.",
    lede: "Indian wedding planning in Atlanta—ceremony, Haldi, Sangeet, dinner, and dancing as one complete day.",
    description: "Indian wedding planner in Atlanta for ceremony, Haldi, Sangeet, and reception—decor, DJ, photo, catering, and hall with Atlanta Dhamaka.",
    article: `
      <p>A wedding day has more moving parts than a single vendor can see. Atlanta Dhamaka runs the pieces you want as one plan: the room, the host, the music, the food, the photos, and the dances.</p>
      <h2>How we plan a wedding</h2>
      <ul class="check-list">
        <li>Ceremony setup and reception layout</li>
        <li>A run of show for entrances, vows, speeches, and dances</li>
        <li>Guest stays for family traveling in</li>
        <li>Photos, film, and a Photo 360 booth that do not block each other</li>
        <li>Dinner service timed around the program</li>
      </ul>
      <p>Start with the date, the guest count, and the services you already know you want. We will fill in the rest and tell you what the day needs.</p>`,
    picks: ["decor", "event-hall", "emcee", "dj", "catering", "dance-choreo", "photo-videography", "photo-360", "airbnb"]
  },
  {
    id: "event-graduation",
    file: "graduation.html",
    folder: "graduation",
    photos: [
      { file: "stage.png", alt: "Black and gold graduation party stage", caption: "Party stage" },
      { file: "family.png", alt: "Graduate in cap and gown with family", caption: "Family portrait" },
      { file: "dessert.png", alt: "Graduation dessert table with gold stands", caption: "Dessert table" }
    ],
    action: "Plan a graduation",
    name: "Graduation",
    blurb: "A party built around the graduate, from a family gathering to a full dance floor.",
    lede: "Decor, photos, food, and music for the graduate and the people who showed up for them.",
    description: "Atlanta Dhamaka graduation parties with decor, catering, photo, music, and hosting.",
    article: `
      <p>Graduation parties range from a family lunch to a night with a dance floor. We scale the room, the menu, and the program to the graduate and the list of guests.</p>
      <h2>How we plan a graduation</h2>
      <ul class="check-list">
        <li>A backdrop and table styling in school colors or your own palette</li>
        <li>Portraits of the graduate with family and friends</li>
        <li>A host for toasts and a short program</li>
        <li>Food service for the headcount</li>
        <li>Music and a Photo 360 booth if the night calls for it</li>
      </ul>
      <p>Tell us who is graduating, about how many guests you expect, and whether this is a seated meal or an open party.</p>`,
    picks: ["decor", "photo-videography", "emcee", "catering", "dj", "photo-360", "event-hall"]
  },
  {
    id: "event-birthdays",
    file: "birthdays.html",
    folder: "birthdays",
    photos: [
      { file: "stage.png", alt: "Birthday stage with a balloon arch and cake", caption: "Birthday stage" },
      { file: "dance.png", alt: "Guests dancing at a birthday party", caption: "Dance floor" },
      { file: "cake.png", alt: "Ivory birthday cake with gold candles", caption: "Cake table" }
    ],
    action: "Plan a birthday",
    name: "Birthdays",
    blurb: "Milestone and surprise birthdays with a room, a menu, and photos to match.",
    lede: "Birthday parties with decor, music, food, and photos sized to the guest of honor.",
    description: "Atlanta Dhamaka birthday event management for milestone parties and family celebrations.",
    article: `
      <p>A birthday can be a kids' party, a surprise, or a milestone with the whole family in the room. The plan starts with who it is for and how you want them to walk in.</p>
      <h2>How we plan a birthday</h2>
      <ul class="check-list">
        <li>Theme decor, entrance styling, and a photo backdrop</li>
        <li>A playlist and lighting for the age and the crowd</li>
        <li>Catering for a cake moment, a meal, or both</li>
        <li>A host if you want games, speeches, or a surprise entrance</li>
        <li>Photos and a Photo 360 booth guests will use</li>
      </ul>
      <p>Share the date, the age or milestone, and whether the guest of honor knows about the party. We will keep the reveal intact if it is a surprise.</p>`,
    picks: ["decor", "dj", "catering", "photo-videography", "photo-360", "emcee", "event-hall", "dance-choreo"]
  },
  {
    id: "event-anniversary",
    file: "anniversary.html",
    folder: "anniversary",
    photos: [
      { file: "dinner.png", alt: "Anniversary dinner tables with candles and white roses", caption: "Dinner tables" },
      { file: "backdrop.png", alt: "Gold drape backdrop with white roses", caption: "Portrait backdrop" },
      { file: "dance.png", alt: "Couple on a lit platform at an anniversary party", caption: "Dance platform" }
    ],
    action: "Plan an anniversary",
    name: "Anniversary",
    blurb: "A dinner, a vow renewal, or a party marking the years you choose.",
    lede: "Anniversary celebrations arranged as a dinner, a renewal, or a full party.",
    description: "Atlanta Dhamaka anniversary events with decor, catering, photo, music, and hosting.",
    article: `
      <p>An anniversary might be a seated dinner for close family or a party that looks a lot like the wedding, years later. We match the production to the way you want to mark it.</p>
      <h2>How we plan an anniversary</h2>
      <ul class="check-list">
        <li>Table styling, florals, and a backdrop for portraits</li>
        <li>A host for toasts and a vow renewal if you want one</li>
        <li>Dinner service and a cake or dessert moment</li>
        <li>Music for dinner and, if you want it, a dance floor</li>
        <li>Photos and film of the family in one place</li>
      </ul>
      <p>Tell us the year you are celebrating, the guest count, and whether dancing is part of the night. We will build the room and the schedule from that.</p>`,
    picks: ["decor", "catering", "emcee", "dj", "photo-videography", "event-hall", "dance-choreo"]
  }
];

function heading(name) {
  return name.toUpperCase().replace("&AMP;", "&amp;");
}

const sulekhaReviews = "https://us.sulekha.com/cumming-ga/event-planners/atlanta-dhamaka-events-2018830";
const googleReviews = "https://www.google.com/maps/place/Atlanta+Dhamaka+Events/@33.9428254,-84.24944,17z/data=!4m8!3m7!1s0x88f59b913f3a10d3:0x1b989d77c5ed5214!8m2!3d33.9428254!4d-84.24944!9m1!1b1!16s%2Fg%2F11ynwrn099";
const testimonials = [
  {
    name: "Thanuja Y",
    event: "Haldi and reception",
    quote: "For my wedding, we planned a Haldi and reception in Atlanta with Sunitha and Shankar for DJ. They know how to pull the crowd, engage them, and entertain us. They made our wedding events special and memorable."
  },
  {
    name: "Vasavi Pulivarthi",
    event: "Emcee and DJ",
    quote: "We asked them for emceeing and DJ, and they became part of our family by involving everyone. If you want people who do this work with passion, I would recommend Atlanta Dhamaka."
  },
  {
    name: "Thanmai Gouru",
    event: "Sangeet, Haldi, and wedding",
    quote: "Sunitha and Shankar hosted our Sangeet, Haldi, and wedding celebrations. Their warmth, energy, and ability to engage everyone made every event fun and memorable."
  },
  {
    name: "Karthik Penugonda",
    event: "Wedding",
    quote: "We hired Atlanta Dhamaka for our wedding. They owned the event and made our guests happy. Thank you Sunitha and Shankar for the fun and the energy."
  },
  {
    name: "Santoshi Nitya",
    event: "Birthday",
    quote: "Sunitha and Shankar made the birthday celebration fun and memorable. Their hosting kept the kids and adults engaged, and the games and coordination were handled smoothly."
  }
];

function reviewCards(items) {
  return items.map((item) => `<article class="review">
          <p class="stars" aria-label="5 out of 5 on Sulekha">★★★★★</p>
          <blockquote><p>${item.quote}</p></blockquote>
          <p class="review-by"><strong>${item.name}</strong><span>${item.event}</span></p>
          <a href="${sulekhaReviews}" target="_blank" rel="noopener noreferrer">Review on Sulekha</a>
        </article>`).join("");
}

const youtubeShorts = "https://www.youtube.com/@AtlantaDhamaka/shorts";
const youtubePlaylist = "UUSH7zGHhmGlkoaEtG-ShNotfQ";
const feeds = JSON.parse(fs.readFileSync(path.join(root, "data", "feeds.json"), "utf8"));
const shorts = feeds.shorts;

function esc(text) {
  return String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function shortsBand() {
  const cards = shorts.map((short) => `<a class="short" href="https://www.youtube.com/shorts/${short.id}" target="_blank" rel="noopener noreferrer">
        <img src="https://i.ytimg.com/vi/${short.id}/hqdefault.jpg" alt="${esc(short.title)}">
        <span>${esc(short.title)}</span>
      </a>`).join("");
  return `<div class="shorts-layout">
        <div class="shorts-player">
          <iframe src="https://www.youtube.com/embed/videoseries?list=${youtubePlaylist}" title="Atlanta Dhamaka YouTube Shorts" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen loading="lazy"></iframe>
        </div>
        <div class="shorts-row">${cards}</div>
      </div>
      <p class="g-source"><a href="${youtubeShorts}" target="_blank" rel="noopener noreferrer">Watch all Shorts</a></p>`;
}

const instagramProfile = "https://www.instagram.com/atlanta_dhamaka_events/";
const instagramReels = "https://www.instagram.com/atlanta_dhamaka_events/reels/";
const reels = feeds.reels;
const igStats = feeds.instagram;

function instagramBand() {
  const grid = reels.map((reel) => `<a href="${instagramProfile}reel/${reel.id}/" target="_blank" rel="noopener noreferrer">
            <img src="images/instagram/reels/${reel.id}.jpg" alt="${esc(reel.alt)}">
          </a>`).join("");
  return `<div class="ig">
        <div class="ig-head">
          <a class="ig-id" href="${instagramProfile}" target="_blank" rel="noopener noreferrer">
            <img class="ig-avatar" src="images/instagram/avatar.jpg" alt="Atlanta Dhamaka Events">
            <span>
              <span class="ig-name">Atlanta Dhamaka Events | Sunitha prabha</span>
              <span class="ig-handle">@atlanta_dhamaka_events</span>
            </span>
          </a>
          <ul class="ig-stats">
            <li><strong>${esc(igStats.posts)}</strong><span>Posts</span></li>
            <li><strong>${esc(igStats.followers)}</strong><span>Followers</span></li>
            <li><strong>${esc(igStats.following)}</strong><span>Following</span></li>
          </ul>
          <a class="ig-follow" href="${instagramProfile}" target="_blank" rel="noopener noreferrer">Follow</a>
        </div>
        <p class="ig-bio">Indian Wedding Planner &amp; Event Management | Atlanta, GA. Expert in Weddings, HalfSaree, Milestones, Celebrity &amp; Grad.</p>
        <div class="ig-grid">${grid}</div>
      </div>
      <p class="g-source"><a href="${instagramReels}" target="_blank" rel="noopener noreferrer">All reels on @atlanta_dhamaka_events</a></p>`;
}

function googleBand() {
  return `<div class="google-band">
        <p class="kicker">Google reviews</p>
        <div class="live-feed"><div class="elfsight-app-039b7f2b-401b-4dc1-8c8b-9666ddb811aa" data-elfsight-app-lazy></div></div>
        <p class="g-source"><a href="${googleReviews}" target="_blank" rel="noopener noreferrer">Open the Google listing</a></p>
        <script src="https://elfsightcdn.com/platform.js" async></script>
      </div>`;
}

const siteUrl = "https://www.atlantadhamaka.com";

function plain(text) {
  return text.replace(/&amp;/g, "&");
}

function pageUrl(pagePath) {
  return pagePath === "/" ? siteUrl + "/" : siteUrl + pagePath;
}

function breadcrumbList(page, pagePath) {
  const items = [{ name: "Home", path: "/" }];
  if (page === "services" || page.startsWith("service-")) {
    items.push({ name: "Services", path: "/services/index.html" });
    if (page.startsWith("service-")) {
      const service = services.find((item) => item.id === page);
      items.push({ name: plain(service.name), path: pagePath });
    }
  } else if (page === "events" || page.startsWith("event-")) {
    items.push({ name: "Events", path: "/events/index.html" });
    if (page.startsWith("event-")) {
      const event = events.find((item) => item.id === page);
      items.push({ name: event.name, path: pagePath });
    }
  } else if (page === "social") {
    items.push({ name: "Social Media", path: pagePath });
  } else if (page === "reviews") {
    items.push({ name: "Reviews", path: pagePath });
  } else if (page === "contact") {
    items.push({ name: "Contact", path: pagePath });
  } else if (page === "sitemap") {
    items.push({ name: "Sitemap", path: pagePath });
  }
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: pageUrl(item.path)
    }))
  };
}

function serviceNode(name, description, pagePath) {
  return {
    "@type": "Service",
    name: plain(name),
    description,
    url: pageUrl(pagePath),
    areaServed: ["Atlanta", "Cumming"],
    provider: { "@id": siteUrl + "/#business" }
  };
}

function videoNodes() {
  return shorts.map((short) => ({
    "@type": "VideoObject",
    name: short.title,
    thumbnailUrl: `https://i.ytimg.com/vi/${short.id}/hqdefault.jpg`,
    uploadDate: short.published,
    embedUrl: `https://www.youtube.com/embed/${short.id}`,
    url: `https://www.youtube.com/shorts/${short.id}`,
    publisher: { "@id": siteUrl + "/#business" }
  }));
}

function resolveOgImage(page, imagePath) {
  if (imagePath) return imagePath.startsWith("http") ? imagePath : siteUrl + imagePath;
  const byPage = {
    home: "/images/og/home.jpg",
    social: "/images/og/social.jpg",
    reviews: "/images/og/reviews.jpg",
    contact: "/images/og/contact.jpg",
    gallery: "/images/og/gallery.jpg",
    services: "/images/og/services.jpg",
    events: "/images/og/wedding.jpg",
    sitemap: "/images/og/home.jpg",
    "event-wedding": "/images/og/wedding.jpg",
    "event-graduation": "/images/og/graduation.jpg",
    "event-birthdays": "/images/og/birthdays.jpg",
    "event-anniversary": "/images/og/anniversary.jpg"
  };
  return siteUrl + (byPage[page] || "/images/og/home.jpg");
}

function shell({ base, title, description, page, path: pagePath, body, index = true, extra = [], imagePath = "" }) {
  const url = pageUrl(pagePath);
  const image = resolveOgImage(page, imagePath);
  const logo = siteUrl + "/images/instagram/avatar.jpg";
  const business = {
    "@type": "EventPlanner",
    "@id": siteUrl + "/#business",
    name: "Atlanta Dhamaka Events",
    url: siteUrl + "/",
    image,
    logo,
    telephone: phoneTel,
    email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "1880 Cherokee Creek Trl",
      addressLocality: "Cumming",
      addressRegion: "GA",
      postalCode: "30041",
      addressCountry: "US"
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 33.9428254,
      longitude: -84.24944
    },
    description: "Indian wedding planner and event management in Cumming and Atlanta, Georgia—weddings, Haldi, Sangeet, graduations, birthdays, and anniversaries.",
    hasMap: googleReviews,
    areaServed: ["Atlanta", "Cumming", "Georgia"],
    sameAs: [
      "https://www.instagram.com/atlanta_dhamaka_events/",
      "https://www.youtube.com/@AtlantaDhamaka",
      "https://www.youtube.com/@AtlantaDhamaka/shorts",
      "https://wa.me/19432385942",
      googleReviews
    ]
  };
  if (page === "home" || page === "reviews") {
    business.aggregateRating = {
      "@type": "AggregateRating",
      ratingValue: "5.0",
      reviewCount: "47",
      bestRating: "5"
    };
  }
  const linkedData = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      business,
      {
        "@type": "WebSite",
        "@id": siteUrl + "/#website",
        url: siteUrl + "/",
        name: "Atlanta Dhamaka",
        publisher: { "@id": siteUrl + "/#business" },
        inLanguage: "en-US"
      },
      {
        "@type": "WebPage",
        "@id": url + "#webpage",
        url,
        name: plain(title),
        description,
        isPartOf: { "@id": siteUrl + "/#website" },
        about: { "@id": siteUrl + "/#business" },
        primaryImageOfPage: image,
        inLanguage: "en-US"
      },
      breadcrumbList(page, pagePath),
      ...extra
    ]
  }).replace(/</g, "\\u003c");
  const canonical = index ? `\n  <link rel="canonical" href="${url}">` : "";
  return `<!DOCTYPE html>
<html lang="en" data-base="${base}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title}</title>
  <meta name="description" content="${description}">
  <meta name="robots" content="${index ? "index, follow" : "noindex, nofollow"}">${canonical}
  <meta property="og:site_name" content="Atlanta Dhamaka">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${description}">
  <meta property="og:url" content="${url}">
  <meta property="og:image" content="${image}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="Atlanta Dhamaka Indian wedding planner and event management in Cumming, Atlanta GA">
  <meta property="og:locale" content="en_US">
  <link rel="sitemap" type="application/xml" title="Sitemap" href="${siteUrl}/sitemap.xml">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${title}">
  <meta name="twitter:description" content="${description}">
  <meta name="twitter:image" content="${image}">
  <script type="application/ld+json">${linkedData}</script>
  <meta name="theme-color" content="#070707">
  <meta name="referrer" content="strict-origin-when-cross-origin">
  <link rel="icon" href="${base}favicon.svg" type="image/svg+xml">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="preload" href="${base}css/styles.css?v=cwv1" as="style">
  <link href="https://fonts.googleapis.com/css2?family=Cinzel+Decorative:wght@700&family=Cinzel:wght@500;600;700&family=Outfit:wght@300;400;500;600&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="${base}css/styles.css?v=cwv1">
</head>
<body data-page="${page}">
  <header id="site-header" class="site-header"></header>
  <main id="main">
${body}
  </main>
  <footer id="site-footer" class="site-footer"></footer>
  <script src="${base}js/site.js?v=cloudfeeds"></script>
</body>
</html>
`;
}

function aside(label, base) {
  return `<aside class="aside">
        <p class="kicker">${label}</p>
        <h2>Talk with us</h2>
        <p>Share the date, the guest count, and the services you want. We will tell you how they fit the day.</p>
        <a class="btn btn-gold" href="tel:${phoneTel}">Call ${phoneDisplay}</a>
        <a class="btn btn-ghost" href="${base}contact.html">Send event details</a>
      </aside>`;
}

function related(files, currentBase) {
  const links = files.map((file) => {
    const service = services.find((item) => item.file === file);
    const event = events.find((item) => item.file === file);
    if (service) {
      const href = currentBase === "../" ? service.file : "services/" + service.file;
      return `<a href="${href}">${service.name}</a>`;
    }
    const href = currentBase === "../" ? "../events/" + event.file : "events/" + event.file;
    return `<a href="${href}">${event.name}</a>`;
  });
  return links.join("");
}

const sitemapEntries = [];

function sitemapPriority(loc) {
  if (loc === "/") return "1.0";
  if (
    loc === "/contact.html" ||
    loc === "/reviews.html" ||
    loc === "/social.html" ||
    loc === "/gallery.html"
  ) {
    return "0.8";
  }
  if (loc === "/services/index.html" || loc === "/events/index.html") return "0.8";
  if (loc === "/sitemap.html") return "0.3";
  return "0.6";
}

function write(rel, html, options = {}) {
  const dest = path.join(root, rel);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, html);
  if (options.sitemap !== false) {
    const loc = rel === "index.html" ? "/" : "/" + rel;
    sitemapEntries.push({ loc, priority: sitemapPriority(loc) });
  }
}

const photoPosition = (photo) => photo.position ? ` style="object-position:${photo.position}"` : "";

const serviceCards = (prefix, imagePrefix) => services.map((service, index) => `<a class="card card-photo" href="${prefix}${service.file}">
        <img src="${imagePrefix}${service.folder}/${service.photos[0].file}" alt="${service.photos[0].alt}"${photoPosition(service.photos[0])} width="640" height="400" loading="${index < 3 ? "eager" : "lazy"}" decoding="async"${index === 0 ? ' fetchpriority="high"' : ""}>
        <span>Service</span>
        <h3>${service.name}</h3>
        <p>${service.blurb}</p>
        <em>See details</em>
      </a>`).join("\n");

const eventCards = (prefix, imagePrefix) => events.map((event, index) => `<a class="card card-photo" href="${prefix}${event.file}">
        <img src="${imagePrefix}${event.folder}/${event.photos[0].file}" alt="${event.photos[0].alt}" width="640" height="400" loading="${index < 2 ? "eager" : "lazy"}" decoding="async">
        <span>Event</span>
        <h3>${event.name}</h3>
        <p>${event.blurb}</p>
        <em>${event.action}</em>
      </a>`).join("\n");

const checkColumns = [
  ["planning.html", "dj.html", "emcee.html", "cultural-program.html"],
  ["photo-videography.html", "backdrops.html", "decor.html", "catering.html"],
  ["dance-choreo.html", "event-hall.html", "airbnb.html", "photo-360.html"]
].map((col) => `<div>${col.map((file) => {
  const service = services.find((item) => item.file === file);
  return `<a href="services/${file}">${service.name}</a>`;
}).join("")}</div>`).join("");

write("index.html", shell({
  base: "",
  title: "Indian Wedding Planner & Event Management in Atlanta | Atlanta Dhamaka",
  description: `Atlanta Dhamaka is an Indian wedding planner and event management team in Cumming & Atlanta, GA. Weddings, Haldi, Sangeet, graduations, birthdays & more. Call ${phoneDisplay}.`,
  page: "home",
  path: "/",
  body: `
    <section class="hero">
      <div class="wrap">
        <svg class="arch" viewBox="0 0 760 140" aria-hidden="true">
          <defs>
            <path id="archpath" d="M30,120 Q380,8 730,120" fill="none"></path>
          </defs>
          <text font-family="Cinzel, serif" font-size="34" letter-spacing="7" fill="#f0d78c">
            <textPath href="#archpath" startOffset="50%" text-anchor="middle">ATLANTA DHAMAKA</textPath>
          </text>
        </svg>
        <div class="monogram" aria-hidden="true"><span class="a">A</span><span class="d">D</span></div>
        <p class="kicker">Indian Wedding Planner &amp; Event Management</p>
        <h1>ATLANTA DHAMAKA</h1>
        <p class="lede">From the first Haldi song to the last dance in Atlanta—Sunitha and Shankar build one clear plan for music, hosting, decor, and the moments your family will remember.</p>
        <div class="actions">
          <a class="btn btn-gold" href="contact.html">Plan an event</a>
          <a class="btn btn-ghost" href="services/index.html">View services</a>
        </div>
      </div>
    </section>
    <section class="section">
      <div class="wrap">
        <div class="section-head">
          <p class="kicker">What we do</p>
          <h2>EVERYTHING THE DAY NEEDS</h2>
          <div class="rule"></div>
          <p>Not a pile of separate vendors—one Atlanta team that lines up the room, the host, the playlist, the photos, and the food so the celebration feels continuous.</p>
        </div>
        <div class="panel checks">${checkColumns}</div>
        <div class="card-grid" style="margin-top:18px">
          ${serviceCards("services/", "images/")}
        </div>
      </div>
    </section>
    <section class="section" style="padding-top:0">
      <div class="wrap">
        <div class="section-head">
          <p class="kicker">Celebrations</p>
          <h2>FOR ALL KINDS OF EVENTS</h2>
          <div class="rule"></div>
        </div>
        <div class="event-grid">
          ${eventCards("events/", "images/")}
        </div>
      </div>
    </section>
    <section class="section" style="padding-top:0">
      <div class="wrap">
        <div class="section-head">
          <p class="kicker">How it works</p>
          <h2>THREE STEPS</h2>
          <div class="rule"></div>
        </div>
        <div class="steps">
          <article class="step"><strong>01 — Share the celebration</strong><p>Tell us the occasion, the date, and who the day is for—wedding, Haldi, graduation, or a milestone birthday.</p></article>
          <article class="step"><strong>02 — Shape the experience</strong><p>We map music, hosting, decor, and photos around your family traditions and the guest list you actually have.</p></article>
          <article class="step"><strong>03 — We hold the floor</strong><p>On the day, Atlanta Dhamaka keeps cues tight so entrances, speeches, and dances land when they should.</p></article>
        </div>
      </div>
    </section>
    <section class="section" id="reviews" style="padding-top:0">
      <div class="wrap">
        <div class="section-head">
          <p class="kicker">Testimonials</p>
          <h2>WHAT FAMILIES SAY</h2>
          <div class="rule"></div>
          <p>Real notes from Atlanta families after Haldi nights, wedding weekends, and birthday celebrations with Atlanta Dhamaka.</p>
        </div>
        <div class="review-grid">
          ${reviewCards(testimonials.slice(0, 3))}
        </div>
        ${googleBand()}
      </div>
    </section>
    <section class="section" style="padding-top:0">
      <div class="wrap">
        <div class="cta">
          <p class="kicker">Please contact us at</p>
          <h2>LET'S PLAN THE EVENT</h2>
          <p><a class="phone" href="tel:${phoneTel}">${phoneDisplay}</a></p>
          <p><a class="email" href="mailto:${email}">${email}</a></p>
          <a class="btn btn-gold" href="contact.html">Send your details</a>
        </div>
      </div>
    </section>`
}));

write("social.html", shell({
  base: "",
  title: "Instagram Reels & YouTube Shorts | Atlanta Dhamaka Events",
  description: "Watch Atlanta Dhamaka Indian wedding and event reels on Instagram and YouTube Shorts—Haldi, Sangeet, receptions, and celebrations in Atlanta, GA.",
  page: "social",
  path: "/social.html",
  extra: videoNodes(),
  body: `
    <section class="page-hero">
      <div class="wrap">
        <p class="crumbs"><a href="index.html">Home</a> · Social Media</p>
        <p class="kicker">Follow the celebrations</p>
        <h1>SOCIAL MEDIA</h1>
        <p class="lede">Indian wedding and event reels from @atlanta_dhamaka_events, plus YouTube Shorts from Atlanta Dhamaka.</p>
      </div>
    </section>
    <section class="section" id="instagram" style="padding-top:0">
      <div class="wrap">
        <div class="section-head">
          <p class="kicker">Instagram</p>
          <h2>FOLLOW THE CELEBRATIONS</h2>
          <div class="rule"></div>
        </div>
        ${instagramBand()}
      </div>
    </section>
    <section class="section" id="shorts" style="padding-top:0">
      <div class="wrap">
        <div class="section-head">
          <p class="kicker">YouTube</p>
          <h2>SHORTS</h2>
          <div class="rule"></div>
          <p>The latest Shorts from the Atlanta Dhamaka channel.</p>
        </div>
        ${shortsBand()}
      </div>
    </section>`
}));

write("reviews.html", shell({
  base: "",
  title: "5-Star Indian Wedding Planner Reviews in Atlanta | Atlanta Dhamaka",
  description: "Read 5-star Google and Sulekha reviews for Atlanta Dhamaka—Indian wedding planner and event management in Cumming and Atlanta, GA.",
  page: "reviews",
  path: "/reviews.html",
  body: `
    <section class="page-hero">
      <div class="wrap">
        <p class="crumbs"><a href="index.html">Home</a> · Reviews</p>
        <p class="kicker">Client testimonials</p>
        <h1>REVIEWS</h1>
        <p class="lede">5-star reviews from Atlanta families after Indian weddings, Haldi, Sangeet, and birthday celebrations.</p>
      </div>
    </section>
    <section class="section" style="padding-top:0">
      <div class="wrap">
        <div class="review-grid">
          ${reviewCards(testimonials)}
        </div>
        ${googleBand()}
      </div>
    </section>`
}));

write("contact.html", shell({
  base: "",
  title: "Contact Indian Wedding Planner in Cumming, GA | Atlanta Dhamaka",
  description: `Book Atlanta Dhamaka for Indian weddings and events in Cumming & Atlanta. Call ${phoneDisplay} or email ${email}. 1880 Cherokee Creek Trl, Cumming GA 30041.`,
  page: "contact",
  path: "/contact.html",
  body: `
    <section class="page-hero">
      <div class="wrap">
        <p class="crumbs"><a href="index.html">Home</a> · Contact</p>
        <p class="kicker">Book your celebration</p>
        <h1>CONTACT</h1>
        <p class="lede">Call Atlanta Dhamaka in Cumming, GA to plan an Indian wedding, Haldi, Sangeet, graduation, or birthday. Share your details below so they are ready when we pick up.</p>
      </div>
    </section>
    <div class="wrap contact-grid">
      <div class="prose">
        <p><a class="phone" href="tel:${phoneTel}">${phoneDisplay}</a></p>
        <p><a class="email" href="mailto:${email}">${email}</a></p>
        <p><a href="https://www.google.com/maps/search/?api=1&query=1880+Cherokee+Creek+Trl+Cumming+GA+30041" target="_blank" rel="noopener noreferrer">1880 Cherokee Creek Trl<br>Cumming GA 30041</a></p>
        <div class="socials">
          <a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M14 9h3V6h-3c-2.2 0-4 1.8-4 4v2H8v3h2v7h3v-7h2.6l.4-3H13v-2c0-.6.4-1 1-1z"/></svg>Facebook</a>
          <a href="${youtubeShorts}" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M23 12.2s0-3.2-.4-4.6c-.2-.9-.9-1.6-1.8-1.8C19.2 5.4 12 5.4 12 5.4s-7.2 0-8.8.4c-.9.2-1.6.9-1.8 1.8C1 9 1 12.2 1 12.2s0 3.2.4 4.6c.2.9.9 1.6 1.8 1.8 1.6.4 8.8.4 8.8.4s7.2 0 8.8-.4c.9-.2 1.6-.9 1.8-1.8.4-1.4.4-4.6.4-4.6zM9.8 15.5v-6.6l6.2 3.3-6.2 3.3z"/></svg>Youtube</a>
          <a href="https://www.instagram.com/atlanta_dhamaka_events/" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zm10 2H7a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2zm-5 3.2A3.8 3.8 0 1 1 8.2 12 3.8 3.8 0 0 1 12 8.2zm0 2A1.8 1.8 0 1 0 13.8 12 1.8 1.8 0 0 0 12 10.2zM17.4 6.6a1 1 0 1 1-1 1 1 1 0 0 1 1-1z"/></svg>Instagram</a>
          <a href="https://wa.me/19432385942" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.7-1.2A9 9 0 1 0 12 3zm5.2 12.7c-.2.6-1.2 1.1-1.7 1.2-.4.1-.9.2-2.9-.6-2.4-1-4-3.4-4.1-3.6-.1-.2-1-1.3-1-2.5s.6-1.8.9-2 .5-.3.6-.3h.5c.2 0 .4 0 .5.4.2.6.7 2 .7 2.1.1.1 0 .3-.1.4l-.3.4c-.1.1-.3.3-.1.5.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.4.2.1.4.1.5-.1l.6-.7c.2-.2.3-.2.5-.1l1.8.8c.2.1.4.2.4.3.1.2 0 .7-.2 1.1z"/></svg>Whatsapp</a>
        </div>
        <h2>What to have ready</h2>
        <ul class="check-list">
          <li>Your name and a phone number</li>
          <li>Wedding, graduation, birthday, or anniversary</li>
          <li>A date, even if it is not final</li>
          <li>About how many guests</li>
          <li>The services you want from the list</li>
        </ul>
        <p>We plan events in Atlanta. There is no online booking cart. The call is the booking conversation.</p>
      </div>
      <form id="plan-form">
        <label>Name<input name="name" required autocomplete="name"></label>
        <label>Phone<input name="phone" type="tel" required autocomplete="tel"></label>
        <label>Occasion
          <select name="occasion" required>
            <option value="">Choose an occasion</option>
            <option>Wedding</option>
            <option>Graduation</option>
            <option>Birthdays</option>
            <option>Anniversary</option>
            <option>Other</option>
          </select>
        </label>
        <label>Date<input name="date" type="date"></label>
        <label>Guest count<input name="guests" inputmode="numeric" placeholder="About how many"></label>
        <fieldset style="border:0;padding:0;margin:0">
          <legend class="kicker" style="margin-bottom:8px">Services</legend>
          <div class="checks-inline">
            ${services.map((service) => `<label><input type="checkbox" name="services" value="${service.name}"> ${service.name}</label>`).join("")}
          </div>
        </fieldset>
        <label>Notes<textarea name="notes" placeholder="Colors, venue ideas, songs, or questions"></textarea></label>
        <button class="btn btn-gold" type="submit">Prepare my details</button>
        <div class="note" id="plan-result" hidden></div>
      </form>
    </div>`
}));

write("services/index.html", shell({
  base: "../",
  title: "Event Planning Services in Atlanta | DJ, Decor, Photo & More",
  description: "Indian wedding and event services in Atlanta: full planning, DJ, MC, cultural programs, photography, decor, catering, dance, event hall, and Photo 360.",
  page: "services",
  path: "/services/index.html",
  body: `
    <section class="page-hero">
      <div class="wrap">
        <p class="crumbs"><a href="../index.html">Home</a> · Services</p>
        <p class="kicker">Event management in Atlanta &amp; Cumming</p>
        <h1>SERVICES</h1>
        <p class="lede">Everything for Indian weddings and celebrations—planning, DJ, hosting, cultural programs, photography, backdrops, decor, catering, dance, hall, guest stays, and Photo 360.</p>
      </div>
    </section>
    <section class="section" style="padding-top:0">
      <div class="wrap card-grid">
        ${serviceCards("", "../images/")}
      </div>
    </section>`
}));

write("events/index.html", shell({
  base: "../",
  title: "Indian Weddings, Graduations & Parties in Atlanta | Atlanta Dhamaka",
  description: "Plan Indian weddings, Haldi, Sangeet, graduations, birthdays, and anniversaries with Atlanta Dhamaka in Cumming and Atlanta, GA.",
  page: "events",
  path: "/events/index.html",
  body: `
    <section class="page-hero">
      <div class="wrap">
        <p class="crumbs"><a href="../index.html">Home</a> · Events</p>
        <p class="kicker">Celebrations we plan</p>
        <h1>EVENTS</h1>
        <p class="lede">Indian weddings, graduations, birthdays, and anniversaries in Atlanta—each planned as one complete celebration.</p>
      </div>
    </section>
    <section class="section" style="padding-top:0">
      <div class="wrap event-grid">
        ${eventCards("", "../images/")}
      </div>
    </section>`
}));

for (const service of services) {
  const eventLinks = events.map((event) => `<a href="../events/${event.file}">${event.name}</a>`).join("");
  write("services/" + service.file, shell({
    base: "../",
    title: `${service.name.replace(/&amp;/g, "&")} in Atlanta, GA | Atlanta Dhamaka`,
    description: service.description.includes("Atlanta")
      ? service.description
      : `${service.description} Serving Cumming and Atlanta, GA.`,
    page: service.id,
    path: "/services/" + service.file,
    imagePath: `/images/${service.folder}/${service.photos[0].file}`,
    extra: [serviceNode(service.name, service.description, "/services/" + service.file)],
    body: `
    <section class="page-hero">
      <div class="wrap">
        <p class="crumbs"><a href="../index.html">Home</a> · <a href="index.html">Services</a> · ${service.name}</p>
        <p class="kicker">Event Management Services</p>
        <h1>${heading(service.name)}</h1>
        <p class="lede">${service.lede}</p>
        <div class="actions">
          <a class="btn btn-gold" href="tel:${phoneTel}">Call ${phoneDisplay}</a>
          <a class="btn btn-ghost" href="../contact.html">Send details</a>
        </div>
      </div>
    </section>
    <section class="section" style="padding-top:0">
      <div class="wrap">
        <div class="section-head">
          <p class="kicker">Sample photos</p>
          <h2>FROM THIS SERVICE</h2>
          <div class="rule"></div>
        </div>
        <div class="gallery">
          ${service.photos.map((photo) => `<figure>
            <img src="../images/${service.folder}/${photo.file}" alt="${photo.alt}"${photoPosition(photo)} width="900" height="600" loading="lazy" decoding="async">
            <figcaption>${photo.caption}</figcaption>
          </figure>`).join("")}
        </div>
      </div>
    </section>
    <div class="wrap layout">
      <article class="prose">
        ${service.article}
        <h2>Events</h2>
        <div class="related">${eventLinks}</div>
        <h2>Other services</h2>
        <div class="related">${services.filter((item) => item.file !== service.file).map((item) => `<a href="${item.file}">${item.name}</a>`).join("")}</div>
      </article>
      ${aside(service.name, "../")}
    </div>`
  }));
}

for (const event of events) {
  write("events/" + event.file, shell({
    base: "../",
    title: event.name === "Wedding"
      ? "Indian Wedding Planner in Atlanta | Atlanta Dhamaka"
      : `${event.name} Party Planner in Atlanta, GA | Atlanta Dhamaka`,
    description: event.description,
    page: event.id,
    path: "/events/" + event.file,
    imagePath: `/images/${event.folder}/${event.photos[0].file}`,
    extra: [serviceNode(event.name + " event planning", event.description, "/events/" + event.file)],
    body: `
    <section class="page-hero">
      <div class="wrap">
        <p class="crumbs"><a href="../index.html">Home</a> · <a href="index.html">Events</a> · ${event.name}</p>
        <p class="kicker">For all kinds of events</p>
        <h1>${event.name.toUpperCase()}</h1>
        <p class="lede">${event.lede}</p>
        <div class="actions">
          <a class="btn btn-gold" href="tel:${phoneTel}">Call ${phoneDisplay}</a>
          <a class="btn btn-ghost" href="../contact.html">Send details</a>
        </div>
      </div>
    </section>
    <section class="section" style="padding-top:0">
      <div class="wrap">
        <div class="section-head">
          <p class="kicker">Sample photos</p>
          <h2>FROM THIS KIND OF EVENT</h2>
          <div class="rule"></div>
        </div>
        <div class="gallery">
          ${event.photos.map((photo) => `<figure>
            <img src="../images/${event.folder}/${photo.file}" alt="${photo.alt}" width="900" height="600" loading="lazy" decoding="async">
            <figcaption>${photo.caption}</figcaption>
          </figure>`).join("")}
        </div>
      </div>
    </section>
    <div class="wrap layout">
      <article class="prose">
        ${event.article}
        <h2>Services for this event</h2>
        <div class="related">${event.picks.map((file) => {
          const match = services.find((item) => item.file.replace(".html", "") === file);
          return `<a href="../services/${match.file}">${match.name}</a>`;
        }).join("")}</div>
      </article>
      ${aside(event.name, "../")}
    </div>`
  }));
}

write("404.html", shell({
  base: "",
  title: "Page not found | Atlanta Dhamaka",
  description: "This page is not on the Atlanta Dhamaka site.",
  page: "",
  path: "/404.html",
  index: false,
  body: `
    <section class="page-hero">
      <div class="wrap">
        <p class="kicker">Atlanta Dhamaka</p>
        <h1>PAGE NOT FOUND</h1>
        <p class="lede">That page is not here. Head back to the services, the events, or call ${phoneDisplay}.</p>
        <div class="actions">
          <a class="btn btn-gold" href="index.html">Home</a>
          <a class="btn btn-ghost" href="contact.html">Contact</a>
        </div>
      </div>
    </section>`
}), { sitemap: false });

write("sitemap.html", shell({
  base: "",
  title: "Sitemap | Atlanta Dhamaka",
  description: "Sitemap for Atlanta Dhamaka—Indian wedding planner and event management pages for services, events, gallery, reviews, and contact in Atlanta, GA.",
  page: "sitemap",
  path: "/sitemap.html",
  body: `
    <section class="page-hero">
      <div class="wrap">
        <p class="crumbs"><a href="index.html">Home</a> · Sitemap</p>
        <p class="kicker">Atlanta Dhamaka</p>
        <h1>SITEMAP</h1>
        <p class="lede">All Atlanta Dhamaka pages—Indian wedding services, events, gallery, reviews, and contact—plus Instagram and YouTube.</p>
      </div>
    </section>
    <section class="section" style="padding-top:0">
      <div class="wrap sitemap-grid">
        <div>
          <h2>PAGES</h2>
          <a href="index.html">Home</a>
          <a href="social.html">Social Media</a>
          <a href="gallery.html">Gallery</a>
          <a href="reviews.html">Reviews</a>
          <a href="contact.html">Contact</a>
          <a href="sitemap.xml">Sitemap file</a>
        </div>
        <div>
          <h2>SERVICES</h2>
          <a href="services/index.html">All services</a>
          ${services.map((service) => `<a href="services/${service.file}">${service.name}</a>`).join("")}
        </div>
        <div>
          <h2>EVENTS</h2>
          <a href="events/index.html">All events</a>
          ${events.map((event) => `<a href="events/${event.file}">${event.name}</a>`).join("")}
        </div>
        <div>
          <h2>SOCIAL</h2>
          <a href="social.html">Social Media</a>
          <a href="${instagramProfile}" target="_blank" rel="noopener noreferrer">Instagram</a>
          <a href="${youtubeShorts}" target="_blank" rel="noopener noreferrer">YouTube Shorts</a>
        </div>
      </div>
    </section>`
}));

const lastmod = "2026-10-25";
const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapEntries.map((entry) => `  <url>
    <loc>${pageUrl(entry.loc)}</loc>
    <lastmod>${lastmod}</lastmod>
    <priority>${entry.priority}</priority>
  </url>`).join("\n")}
</urlset>
`;
fs.writeFileSync(path.join(root, "sitemap.xml"), sitemapXml);
fs.writeFileSync(path.join(root, "robots.txt"), `User-agent: *
Allow: /

Sitemap: ${siteUrl}/sitemap.xml
`);

console.log("pages written");

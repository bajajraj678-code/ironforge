// IRONFORGE — exercise data + modal logic
const EXERCISES = [
  {
    group: "Chest", name: "Barbell Bench Press", level: "Beginner",
    img: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=900&q=70",
    gif: "https://media1.tenor.com/m/JKQu0n4yMqgAAAAd/bench-press.gif",
    desc: "The king of upper-body lifts. Builds raw pressing strength across chest, shoulders and triceps.",
    sets: "4", reps: "6–10", rest: "90s",
    cues: ["Retract shoulder blades and pin them down","Feet flat, drive through the floor","Bar touches mid-chest, elbows ~70°","Brace hard, exhale on the press"]
  },
  {
    group: "Chest", name: "Incline Dumbbell Press", level: "Beginner",
    img: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=900&q=70",
    gif: "https://media1.tenor.com/m/A6S8m0aF0AYAAAAC/incline-dumbbell-press.gif",
    desc: "Targets the upper chest fibres for that sharp shelf-like look.",
    sets: "3", reps: "8–12", rest: "75s",
    cues: ["Set bench to 30°","Press in a slight arc over the eyes","Lower dumbbells under control","Squeeze chest at the top"]
  },
  {
    group: "Back", name: "Deadlift", level: "Intermediate",
    img: "https://images.unsplash.com/photo-1517344884509-a0c97ec11bcc?auto=format&fit=crop&w=900&q=70",
    gif: "https://media1.tenor.com/m/q0Z2j2C2y8sAAAAd/deadlift.gif",
    desc: "Full-body forge. Hammers your back, hips, hamstrings and grip.",
    sets: "4", reps: "4–6", rest: "2–3 min",
    cues: ["Bar over mid-foot, shins close","Lats tight, chest proud","Push the floor away — don't yank","Lock hips and knees together"]
  },
  {
    group: "Back", name: "Pull-Up", level: "Beginner",
    img: "https://images.unsplash.com/photo-1598971639058-fab3c3109a00?auto=format&fit=crop&w=900&q=70",
    gif: "https://media1.tenor.com/m/3W7Qd9I_3xMAAAAd/pull-ups.gif",
    desc: "Bodyweight gold standard for a thick, wide back.",
    sets: "4", reps: "AMRAP", rest: "90s",
    cues: ["Dead hang start, scapula packed","Pull elbows down and back","Chin over the bar","Lower under control 2s"]
  },
  {
    group: "Legs", name: "Back Squat", level: "Intermediate",
    img: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=900&q=70",
    gif: "https://media1.tenor.com/m/G7P9-2bSP8MAAAAC/squat.gif",
    desc: "Builds tree-trunk legs and an iron core.",
    sets: "5", reps: "5", rest: "2 min",
    cues: ["Bar on upper traps, elbows down","Brace, break at hips and knees together","Sit to depth, knees tracking toes","Drive through full foot"]
  },
  {
    group: "Legs", name: "Walking Lunge", level: "Beginner",
    img: "https://images.unsplash.com/photo-1434608519344-49d77a699e1d?auto=format&fit=crop&w=900&q=70",
    gif: "https://media1.tenor.com/m/3J8XJrYQpGUAAAAd/lunge.gif",
    desc: "Single-leg strength + balance + brutal conditioning.",
    sets: "3", reps: "12 each leg", rest: "60s",
    cues: ["Long step, torso tall","Back knee just off the floor","Drive through the front heel","Keep hips square"]
  },
  {
    group: "Shoulders", name: "Overhead Press", level: "Intermediate",
    img: "https://images.unsplash.com/photo-1532029837206-abbe2b7620e3?auto=format&fit=crop&w=900&q=70",
    gif: "https://media1.tenor.com/m/4PNn3xX4l8oAAAAC/overhead-press.gif",
    desc: "Builds boulder shoulders and bulletproof core stability.",
    sets: "4", reps: "5–8", rest: "90s",
    cues: ["Grip just outside shoulders","Squeeze glutes — no leaning back","Press bar over crown of head","Shrug at the top"]
  },
  {
    group: "Shoulders", name: "Lateral Raise", level: "Beginner",
    img: "https://images.unsplash.com/photo-1623874514711-0f321325f318?auto=format&fit=crop&w=900&q=70",
    gif: "https://media1.tenor.com/m/H9OcGZ_4d2EAAAAd/lateral-raise.gif",
    desc: "Carves wide, capped delts. Slow tempo, no momentum.",
    sets: "3", reps: "12–15", rest: "45s",
    cues: ["Slight bend in elbows, locked","Lead with the pinky","Raise to shoulder height","Pause 1s at the top"]
  },
  {
    group: "Core", name: "Plank", level: "Beginner",
    img: "https://images.unsplash.com/photo-1517438476312-10d79c077509?auto=format&fit=crop&w=900&q=70",
    gif: "https://media1.tenor.com/m/uQH-EwO1G3UAAAAd/plank.gif",
    desc: "Total-core armour. Builds bracing strength for every lift.",
    sets: "3", reps: "45–60s", rest: "30s",
    cues: ["Stack shoulders over elbows","Squeeze glutes and quads","Ribs down, neutral neck","Breathe through tension"]
  },
  {
    group: "Core", name: "Hanging Leg Raise", level: "Intermediate",
    img: "https://images.unsplash.com/photo-1599058917212-d750089bc07e?auto=format&fit=crop&w=900&q=70",
    gif: "https://media1.tenor.com/m/k1RZkkv2yk0AAAAd/hanging-leg-raise.gif",
    desc: "Brutal lower-ab work with bonus grip torture.",
    sets: "3", reps: "10–12", rest: "60s",
    cues: ["Dead hang, shoulders packed","No swinging — control it","Raise legs to parallel or higher","Lower 2 seconds"]
  },
  {
    group: "Push", name: "Push-Up", level: "Beginner",
    img: "https://images.unsplash.com/photo-1598971639058-998397bb5d8d?auto=format&fit=crop&w=900&q=70",
    gif: "https://media1.tenor.com/m/k_iqDV3yJ0AAAAAC/push-up.gif",
    desc: "Foundation push movement. Master it before benching.",
    sets: "4", reps: "AMRAP", rest: "60s",
    cues: ["Hands under shoulders","Body one straight line","Elbows ~45° to ribs","Full lockout at the top"]
  },
  {
    group: "Push", name: "Dip", level: "Intermediate",
    img: "https://images.unsplash.com/photo-1597076545399-91a4ff58c4fc?auto=format&fit=crop&w=900&q=70",
    gif: "https://media1.tenor.com/m/Q3p2A4_lT4oAAAAd/dips.gif",
    desc: "Brutal triceps and lower-chest builder.",
    sets: "4", reps: "6–10", rest: "90s",
    cues: ["Lean slightly forward for chest","Lower to 90° at the elbow","Drive up, squeeze triceps","Don't shrug at the top"]
  }
];

// Render exercises
const grid = document.getElementById("exerciseGrid");
const byGroup = EXERCISES.reduce((m,e)=>((m[e.group]=m[e.group]||[]).push(e),m),{});
Object.entries(byGroup).forEach(([group, items])=>{
  const hero = items[0];
  const card = document.createElement("article");
  card.className = "ex card-hover";
  card.innerHTML = `
    <div class="count">${items.length} moves</div>
    <div class="img"><img loading="lazy" src="${hero.img}" alt="${group} training"/></div>
    <div class="overlay"></div>
    <div class="info">
      <span class="tag">${group}</span>
      <h3>${hero.name}</h3>
    </div>`;
  card.addEventListener("click", ()=> openModal(hero));
  grid.appendChild(card);

  // also append remaining exercises in the same group as smaller cards
  items.slice(1).forEach(ex=>{
    const c = document.createElement("article");
    c.className = "ex card-hover";
    c.innerHTML = `
      <div class="img"><img loading="lazy" src="${ex.img}" alt="${ex.name}"/></div>
      <div class="overlay"></div>
      <div class="info">
        <span class="tag">${ex.group}</span>
        <h3>${ex.name}</h3>
      </div>`;
    c.addEventListener("click", ()=> openModal(ex));
    grid.appendChild(c);
  });
});

// Modal
const modal = document.getElementById("modal");
function openModal(ex){
  document.getElementById("mGroup").textContent = `${ex.group} · ${ex.level}`;
  document.getElementById("mName").textContent = ex.name;
  document.getElementById("mDesc").textContent = ex.desc;
  document.getElementById("mSets").textContent = ex.sets;
  document.getElementById("mReps").textContent = ex.reps;
  document.getElementById("mRest").textContent = ex.rest;
  const gif = document.getElementById("mGif");
  gif.src = ex.gif; gif.alt = ex.name + " demo";
  const ul = document.getElementById("mCues");
  ul.innerHTML = ex.cues.map(c=>`<li>${c}</li>`).join("");
  modal.classList.add("open");
  modal.setAttribute("aria-hidden","false");
  document.body.style.overflow="hidden";
}
function closeModal(){
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden","true");
  document.body.style.overflow="";
}
modal.querySelectorAll("[data-close]").forEach(el=>el.addEventListener("click", closeModal));
document.addEventListener("keydown", e=>{ if(e.key==="Escape") closeModal(); });

// Year
document.getElementById("yr").textContent = new Date().getFullYear();

// Reveal on scroll
const io = new IntersectionObserver((entries)=>{
  entries.forEach(en=>{ if(en.isIntersecting){ en.target.classList.add("fade-up"); io.unobserve(en.target);} });
},{threshold:.12});
document.querySelectorAll(".section-head, .ex, .prog, .form-card").forEach(el=>io.observe(el));
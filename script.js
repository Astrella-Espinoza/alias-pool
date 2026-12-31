const SUPABASE_URL = "https://jmxrtayputamhpvpayhf.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImpteHJ0YXlwdXRhbWhwdnBheWhmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTg3MDQzOTksImV4cCI6MjExNDI4MDM5OX0.pm_Df0erpzVMeJPMd4P5FHfj1WIdl5a8rrvCC3dXJQ8";

const db = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);



const firstNames = ["Barnaby", "Greta", "Bartholomew", "Brenda", "Reginald", "Cornelius", "Trixie", "Agatha", "Mortimer", "Ethel", "Clive", "Claudia", "Claude", "Freitag", "Dolores", "Michael", "Harry", "Barry", "Carrie", "Tristan", "Eliot", "Astrella", "Anastasia", "Sehi", "Nora", "Toby", "Seshi", "Ivan", "Justa", "Mirek", "Otis", "Ira", "Hermione", "Tommy", "Estella", "Lilliam", "Vivien", "Celeste", "Melanie", "Madonna", "Justice", "Justicia", "Mr", "Mrs", "Dr", "Judy", "Judith", "Clementine", "William", "Sarah", "Sara", "Amelia", "Susan", "Susannah", "Shoshanna", "Miss", "Mattel", "Matthew", "Delia", "Julia", "Cameron", "Rachel", "Aria", "Ariana", "Adrian", "Adrianna", "Matilda", "June", "Professor", "Inspector", "Admiral", "Saint", "General", "Agent", "Lord", "Lady", "Baron", "Baroness", "Uncle", "Aunt", "Sister", "Mother", "Brother", "Father", "Summer", "August", "Maya", "Elena", "Luna", "Elise", "Andromeda", "John", "Jane", "Jessica", "Carmen", "Colette", "Steven", "Filan", "Sylejman", "Emma", "Lily", "Emanuel", "Manuela", "Edgar", "Naomi", "Ewan", "Justin", "Paige", "May", "Will", "Archduke", "Archduches", "Cardinal", "Chancellor", "Magistrate", "Tatiana", "Mia", "Nia", "Pietro", "Cinderella", "Rapunzel", "Titania", "Pamela", "Signore", "Signora", "United", "Orion"];
const middleNames = ['"Unlimited"', "Von", "P.", "The Unbothered", "McGee", "Q.", "O'Possum", "B.", "Dangerfield", "Mildred", "Astrella", "Alice", "Jane", "John", "Coralina", "E.", "N.", "M.", "Jean", "Seraphina", "Aurelia", "Genevieve", "Julian", "Vesper", "Wren", "Quinn", "Pleasance", "of", "Myrtle", "Sarah", "Sara", "Anne", "Game", "Power", "Pulchritude", "Tilly", "Tillie", "Petunia", "Perpetua", "de la", "Samsung", "Elizabeth", "Kematian", "Kematiana", "Ximena", "Theodore", "The Entitled", "The Untitled", "Dorian", "Love", "Bea", "Everest", "Jimmy", "James", "Etherea", "Ophelia", "Ulysses", "Cruella", "True", "Indigo", "Lyric", "Amadeus", "States", "Kingdom", "Truth", "Story", "Indi", "Quasar", "Halley"];
const lastNames = ["Wigglesworth", "Pumpernickel", "Crumbs", "Stankowski", "Jenkins", "Noodle", "Merriweather", "Bumble", "Socks", "Tupperware", "Scheunen", "Jackson", "Fanshaw", "Espinoza", "Winter", "Bodnoy", "No", "Eno", "Nood", "Shied", "Ghoost", "Rant", "Othing", "Ndom", "Umbridge", "Granger", "Feathers", "Copyright", "Woolworth", "Wilson", "Wilton", "Warren", "Fitzgerald", "Williams", "Studios", "Watson", "Johnson", "Michaels", "Hicklestein", "Thompson", "Galbraith", "Bytyqi", "Irwin", "Ampersand", "Watson", "Pink", "Moon", "Lune", "Rune", "Android", "Galaxy", "Samsung", "Doe", "Smith", "Winstead", "Fisteku", "Sylejmani", "Google", "Alphabet", "Ltd.", "Ultd.", "Corp.", "Inc.", "Shpk", "Esq.", "Case", "Later", "Missing", "Redacted", "Errata", "Cappellari", "Benatti", "Redmond", "Pity", "Berisha", "Grey", "of America"];

const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const signupScreen = document.getElementById("signupScreen");
const feedScreen = document.getElementById("feedScreen");
const resultBox = document.getElementById("resultBox");
const reactionText = document.getElementById("reactionText");
const fullNameEl = document.getElementById("fullName");
const handleEl = document.getElementById("handle");
const boringForm = document.getElementById("boringForm");
const rerollBtn = document.getElementById("rerollBtn");
const statusBox = document.getElementById("statusBox");

let rerolls = 0;
let currentFilter = "all";
let allPosts = [];
let votedLocal = JSON.parse(localStorage.getItem("voted_posts") || "{}");

function showStatus(msg, isError = false) {
  statusBox.textContent = msg;
  statusBox.style.background = isError ? "#fda4af" : "#fde047";
  statusBox.style.display = "block";
}
function hideStatus() { statusBox.style.display = "none"; }
function resetRerolls() { rerolls = 0; rerollBtn.textContent = "Give me a different name"; }

function showIdentity(introMessage, name, handle) {
  reactionText.textContent = introMessage;
  fullNameEl.textContent = name;
  handleEl.textContent = handle;
  localStorage.setItem("site_name", name);
  localStorage.setItem("site_handle", handle);
  boringForm.style.display = "none";
  resultBox.classList.add("show");
  resultBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function assignIdentity(introMessage) {
  const first = pick(firstNames), middle = pick(middleNames), last = pick(lastNames);
  const num = Math.floor(Math.random() * 900) + 100;
  showIdentity(introMessage, `${first} ${middle} ${last}`, `@${first.toLowerCase()}_${last.toLowerCase()}${num}`);
}

document.getElementById("lazyBtn").addEventListener("click", () => { resetRerolls(); assignIdentity("Fair enough. Paperwork skipped. Here is your new name:"); });
document.getElementById("forgotBtn").addEventListener("click", () => { resetRerolls(); assignIdentity("That makes zero sense, so we just made you a new person instead:"); });

const extraReactions = {
  burner: "Burner ready. Ask your weird question and vanish:",
  robot: "CAPTCHA skipped. We don't care which squares have traffic lights:",
  terms: "Nobody reads those, especially not someone named:",
  guest: "Guest mode activated with a completely fabricated backstory:"
};
document.querySelectorAll("button[data-mode]").forEach((btn) => {
  btn.addEventListener("click", () => { resetRerolls(); if (extraReactions[btn.dataset.mode]) assignIdentity(extraReactions[btn.dataset.mode]); });
});

rerollBtn.addEventListener("click", () => {
  rerolls++;
  assignIdentity("Fine, let's spin the wheel again:");
  if (rerolls === 2) rerollBtn.textContent = "You're very picky for someone who didn't want to type";
  else if (rerolls >= 4) rerollBtn.textContent = `Rerolled ${rerolls} times (still stuck with it)`;
});

document.getElementById("customNameToggleBtn").addEventListener("click", () => {
  document.getElementById("customNameArea").style.display = "block";
  document.getElementById("customNameInput").focus();
});

function submitCustomName() {
  const chosen = document.getElementById("customNameInput").value.trim();
  if (!chosen) return;
  resetRerolls();
  const cleanHandle = chosen.toLowerCase().replace(/[^a-z0-9]/g, "_").replace(/^_+|_+$/g, "") || "mystery_guest";
  const num = Math.floor(Math.random() * 900) + 100;
  showIdentity("Zero imagination, you actually typed it yourself. Welcome anyway:", chosen, `@${cleanHandle}${num}`);
}
document.getElementById("customNameSubmitBtn").addEventListener("click", submitCustomName);
document.getElementById("customNameInput").addEventListener("keydown", (e) => { if (e.key === "Enter") submitCustomName(); });

async function enterFeed() {
  const name = localStorage.getItem("site_name"), handle = localStorage.getItem("site_handle");
  if (!name || !handle) return;

  const cleanHandle = handle.toLowerCase().replace(/[^a-z0-9]/g, "");
  const fakeEmail = `${cleanHandle}@aliaspool.local`;
  const autoPassword = `pass_${cleanHandle}_999`;

  let { error } = await db.auth.signInWithPassword({
    email: fakeEmail,
    password: autoPassword,
  });

  if (error) {
    await db.auth.signUp({
      email: fakeEmail,
      password: autoPassword,
      options: { data: { display_name: name, handle: handle } },
    });
  }

  document.getElementById("feedUserName").textContent = name;
  document.getElementById("feedUserHandle").textContent = handle;
  signupScreen.style.display = "none";
  feedScreen.style.display = "flex";
  document.body.style.placeItems = "start center";
  await loadPosts();
}

document.getElementById("enterFeedBtn").addEventListener("click", enterFeed);
document.getElementById("switchIdentityBtn")?.addEventListener("click", () => {
  feedScreen.style.display = "none";
  signupScreen.style.display = "block";
  document.body.style.placeItems = "center";
});

async function loadPosts() {
  showStatus("Loading entries...");
  const { data, error } = await db.from("posts").select("*, replies(*)")
    .order("created_at", { ascending: false }).limit(50);
  if (error) { showStatus("Database error: " + error.message, true); return; }
  const savedPrivate = JSON.parse(localStorage.getItem("private_posts") || "[]");
allPosts = [...savedPrivate, ...(data || [])];
  allPosts.length === 0 ? showStatus("No entries yet. Be the first to complain!") : hideStatus();
  renderPosts();
}

function timeAgo(dateString) {
  const seconds = Math.floor((new Date() - new Date(dateString)) / 1000);
  if (seconds < 60) return "Just now";
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  return `${Math.floor(hours / 24)}d ago`;
}

function escapeHTML(str) {
  return String(str).replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
}

const categoryLabels = {
  complaint: { text: "Petty Complaint", cls: "tag-complaint" },
  question: { text: "2 AM Question", cls: "tag-question" },
  note: { text: "Unsolicited Note", cls: "tag-note" }
};

function renderPosts() {
  const list = document.getElementById("postsList");
  list.innerHTML = "";
  const filtered = currentFilter === "all" ? allPosts : allPosts.filter((p) => p.category === currentFilter);
  filtered.forEach((post) => {
    const meta = categoryLabels[post.category] || categoryLabels.note;
    const votes = votedLocal[post.id] || {};
    const card = document.createElement("div");
    card.className = "box post-card";
    const badge = post.isPrivate
      ? `<span class="tag" style="background:#e4e4e7">Private</span>`
      : `<span class="tag ${meta.cls}">${meta.text}</span>`;
    const actions = post.isPrivate
      ? `<button type="button" class="react-btn" data-del="${post.id}" style="background:#fda4af">Delete</button>`
      : `<button type="button" class="react-btn ${votes.valid ? "voted" : ""}" data-id="${post.id}" data-type="valid">Valid (${post.valid_count || 0})</button>
         <button type="button" class="react-btn ${votes.same ? "voted" : ""}" data-id="${post.id}" data-type="same">Unfortunately Same (${post.same_count || 0})</button>
         <button type="button" class="react-btn ${votes.unhinged ? "voted" : ""}" data-id="${post.id}" data-type="unhinged">Seek Help (${post.unhinged_count || 0})</button>`;
    const sortedReplies = (post.replies || []).sort((a, b) => new Date(a.created_at) - new Date(b.created_at));
    const repliesHTML = post.isPrivate ? "" : `
      <div class="replies-section" style="margin-top: 12px; padding-top: 10px; border-top: 2px dashed #e4e4e7;">
        ${sortedReplies.map(r => `
          <div style="background: #f4f4f5; padding: 8px 10px; border-radius: 6px; margin-bottom: 6px; font-size: 0.9em;">
            <strong>${escapeHTML(r.author)}</strong> <span style="color: #71717a;">${escapeHTML(r.handle)} • ${timeAgo(r.created_at)}</span>
            <div style="margin-top: 2px;">${escapeHTML(r.text)}</div>
          </div>
        `).join("")}
        <div style="display: flex; gap: 6px; margin-top: 8px;">
          <input type="text" class="reply-input" placeholder="Add an unhelpful reply..." style="flex: 1; padding: 6px 10px; border: 2px solid #000; border-radius: 6px;" />
          <button type="button" class="reply-submit-btn" data-post-id="${post.id}" style="padding: 6px 12px; background: #fde047; border: 2px solid #000; border-radius: 6px; font-weight: bold; cursor: pointer;">Reply</button>
        </div>
      </div>
    `;

    card.innerHTML = `
      <div class="post-header">
        <div>
          <div class="post-author">${escapeHTML(post.author)}</div>
          <div class="post-handle">${escapeHTML(post.handle)} • ${timeAgo(post.created_at)}</div>
        </div>
        ${badge}
      </div>
      <div class="post-body">${escapeHTML(post.text)}</div>
      <div class="post-actions">${actions}</div>
      ${repliesHTML}
    
    `;

    // THIS LINE WAS MISSING:
    list.appendChild(card);
  });
}

document.getElementById("postsList").addEventListener("click", async (e) => {
    const replyBtn = e.target.closest(".reply-submit-btn");
  if (replyBtn) {
    const postId = Number(replyBtn.dataset.postId);
    const input = replyBtn.previousElementSibling;
    const text = input.value.trim();
    if (!text) return;
    replyBtn.disabled = true;
    const { error } = await db.from("replies").insert([{
      post_id: postId,
      author: localStorage.getItem("site_name") || "Anonymous",
      handle: localStorage.getItem("site_handle") || "@guest000",
      text
    }]);
    if (error) { showStatus("Failed to reply: " + error.message, true); replyBtn.disabled = false; }
    else { await loadPosts(); }
    return;
  }

  const btn = e.target.closest(".react-btn");
  if (!btn) return;

  // Handle Delete for private posts
  if (btn.dataset.del) {
    const delId = Number(btn.dataset.del);
    const saved = JSON.parse(localStorage.getItem("private_posts") || "[]").filter((p) => p.id !== delId);
    localStorage.setItem("private_posts", JSON.stringify(saved));
    await loadPosts();
    return;
  }

  // Handle Votes for public posts
  const id = Number(btn.dataset.id), type = btn.dataset.type, post = allPosts.find((p) => p.id === id);
  if (!post) return;
  const colMap = { valid: "valid_count", same: "same_count", unhinged: "unhinged_count" };
  const col = colMap[type];
  votedLocal[id] = votedLocal[id] || {};
  const alreadyVoted = !!votedLocal[id][type];
  const newCount = Math.max(0, (post[col] || 0) + (alreadyVoted ? -1 : 1));
  votedLocal[id][type] = !alreadyVoted;
  post[col] = newCount;
  localStorage.setItem("voted_posts", JSON.stringify(votedLocal));
  renderPosts();
  await db.from("posts").update({ [col]: newCount }).eq("id", id);
});


document.getElementById("submitPostBtn").addEventListener("click", async () => {
  const input = document.getElementById("postInput"), btn = document.getElementById("submitPostBtn"), text = input.value.trim();
  if (!text) return;
  if (document.getElementById("postVisibility").value === "private") {
  const saved = JSON.parse(localStorage.getItem("private_posts") || "[]");
  saved.unshift({
    id: Date.now(),
    author: localStorage.getItem("site_name") || "Anonymous",
    handle: localStorage.getItem("site_handle") || "@guest000",
    category: document.getElementById("postCategory").value,
    text,
    created_at: new Date().toISOString(),
    isPrivate: true
  });
  localStorage.setItem("private_posts", JSON.stringify(saved));
  input.value = "";
  await loadPosts();
  return;
}

  btn.disabled = true; btn.textContent = "Posting...";
  const { error } = await db.from("posts").insert([{
    author: localStorage.getItem("site_name") || "Anonymous",
    handle: localStorage.getItem("site_handle") || "@guest000",
    category: document.getElementById("postCategory").value,
    text
  }]);
  btn.disabled = false; btn.textContent = "Post Entry";
  if (error) { showStatus("Failed to post: " + error.message, true); return; }
  input.value = "";
  await loadPosts();
});


document.getElementById("postsList").addEventListener("click", async (e) => {
  const btn = e.target.closest(".react-btn");
  if (!btn) return;
  const id = Number(btn.dataset.id), type = btn.dataset.type, post = allPosts.find((p) => p.id === id);
  if (!post) return;
  const colMap = { valid: "valid_count", same: "same_count", unhinged: "unhinged_count" };
  const col = colMap[type];
  votedLocal[id] = votedLocal[id] || {};
  const alreadyVoted = !!votedLocal[id][type];
  const newCount = Math.max(0, (post[col] || 0) + (alreadyVoted ? -1 : 1));
  votedLocal[id][type] = !alreadyVoted;
  post[col] = newCount;
  localStorage.setItem("voted_posts", JSON.stringify(votedLocal));
  renderPosts();
  await db.from("posts").update({ [col]: newCount }).eq("id", id);
});

document.getElementById("filterBar").addEventListener("click", (e) => {
  const pill = e.target.closest(".filter-pill");
  if (!pill) return;
  document.querySelectorAll(".filter-pill").forEach((p) => p.classList.remove("active"));
  pill.classList.add("active");
  currentFilter = pill.dataset.filter;
  renderPosts();
});
if (localStorage.getItem("site_name") && localStorage.getItem("site_handle")) {
  enterFeed();
}
document.getElementById("saveAliasBtn")?.addEventListener("click", () => {
  const name = fullNameEl.textContent;
  const handle = handleEl.textContent;
  if (!name || !handle) return;

  const saved = JSON.parse(localStorage.getItem("hall_of_fame") || "[]");
  if (!saved.some((item) => item.name === name)) {
    saved.unshift({ name, handle });
    localStorage.setItem("hall_of_fame", JSON.stringify(saved));
  }
  const btn = document.getElementById("saveAliasBtn");
  btn.textContent = "Saved!";
  setTimeout(() => (btn.textContent = "Save to Hall of Fame"), 1200);
});

function renderDirectory() {
  const hofList = document.getElementById("hallOfFameList");
  const citizensList = document.getElementById("activeCitizensList");
  const saved = JSON.parse(localStorage.getItem("hall_of_fame") || "[]");

  hofList.innerHTML = saved.length === 0
    ? `<p style="color: #71717a; font-size: 0.9em;">No saved aliases yet. Click "Save to Hall of Fame" when you roll a good one!</p>`
    : saved.map((a, idx) => `
      <div style="display: flex; justify-content: space-between; align-items: center; padding: 8px; background: #f4f4f5; border-radius: 6px; margin-bottom: 6px;">
        <div><strong>${escapeHTML(a.name)}</strong> <span style="color: #71717a; font-size: 0.85em;">${escapeHTML(a.handle)}</span></div>
        <div style="display: flex; gap: 6px;">
          <button type="button" class="use-saved-alias" data-idx="${idx}" style="width: auto; padding: 4px 10px; background: #fde047; font-size: 0.85em;">Use</button>
          <button type="button" class="del-saved-alias" data-idx="${idx}" style="width: auto; padding: 4px 8px; background: #fda4af; font-size: 0.85em;">X</button>
        </div>
      </div>
    `).join("");

  const peopleMap = new Map();
  allPosts.forEach((p) => {
    if (!p.isPrivate) {
      const key = `${p.author}|${p.handle}`;
      const entry = peopleMap.get(key) || { author: p.author, handle: p.handle, posts: 0, replies: 0 };
      entry.posts++;
      peopleMap.set(key, entry);
    }
    (p.replies || []).forEach((r) => {
      const key = `${r.author}|${r.handle}`;
      const entry = peopleMap.get(key) || { author: r.author, handle: r.handle, posts: 0, replies: 0 };
      entry.replies++;
      peopleMap.set(key, entry);
    });
  });

  const citizens = Array.from(peopleMap.values());
  citizensList.innerHTML = citizens.length === 0
    ? `<p style="color: #71717a; font-size: 0.9em;">No public posts yet.</p>`
    : citizens.map((c) => `
      <div style="display: flex; justify-content: space-between; align-items: center; padding: 8px; border-bottom: 1px solid #e4e4e7;">
        <div><strong>${escapeHTML(c.author)}</strong> <span style="color: #71717a; font-size: 0.85em;">${escapeHTML(c.handle)}</span></div>
        <span style="font-size: 0.8em; background: #e4e4e7; padding: 2px 8px; border-radius: 99px;">${c.posts} posts • ${c.replies} replies</span>
      </div>
    `).join("");
}

document.getElementById("toggleDirectoryBtn")?.addEventListener("click", () => {
  const dir = document.getElementById("directoryView");
  const posts = document.getElementById("postsList");
  const btn = document.getElementById("toggleDirectoryBtn");
  const isOpen = dir.style.display === "block";

  if (isOpen) {
    dir.style.display = "none";
    posts.style.display = "block";
    btn.textContent = "Alias Directory";
  } else {
    renderDirectory();
    dir.style.display = "block";
    posts.style.display = "none";
    btn.textContent = "Back to Feed";
  }
});

document.getElementById("hallOfFameList")?.addEventListener("click", (e) => {
  const saved = JSON.parse(localStorage.getItem("hall_of_fame") || "[]");
  const useBtn = e.target.closest(".use-saved-alias");
  if (useBtn) {
    const chosen = saved[Number(useBtn.dataset.idx)];
    if (!chosen) return;
    localStorage.setItem("site_name", chosen.name);
    localStorage.setItem("site_handle", chosen.handle);
    document.getElementById("feedUserName").textContent = chosen.name;
    document.getElementById("feedUserHandle").textContent = chosen.handle;
    document.getElementById("toggleDirectoryBtn").click();
    return;
  }
  const delBtn = e.target.closest(".del-saved-alias");
  if (delBtn) {
    saved.splice(Number(delBtn.dataset.idx), 1);
    localStorage.setItem("hall_of_fame", JSON.stringify(saved));
    renderDirectory();
  }
});

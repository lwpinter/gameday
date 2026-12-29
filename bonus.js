const games = [
  ["draw", "🎨", "Picasso Challenge"],
  ["likely", "🤔", "Who’s More Likely To?"],
  ["rank", "🏆", "Blind Ranking"],
  ["know", "🔮", "How Well Do You Know Me?"],
  ["either", "⚖️", "This or That"],
  ["laugh", "😂", "Don’t Laugh"],
  ["lie", "🤥", "Two Truths and a Lie"],
  ["emoji", "💭", "Emoji Guess"],
  ["sentence", "💬", "Finish the Sentence"],
  ["match", "🍍", "Memory Match"],
  ["duel", "⚡", "Reaction Speed Duel"],
  ["secret", "🕵️", "Secret Mission"],
  ["truth", "🃏", "Truth or Dare"],
];
games.push(['mind','🧠','Couple Telepathy'],['rps','✊','Rock Paper Scissors'],['flag','🚩','Red Flag or Green Flag'],['date','🌅','Build Your Dream Date'])
games.push(['quiz','🎯','How Well Do You Know Us?'],['canoe','🛶','Paddling Partners'],['hula','🌺','Hula Showdown'],['sushi','🍣','Sushi Showdown'],['shows','🎭','Show Night'],['us','💬','Just Us'])
let G
const C=CONFIG, celebrate=()=>burst(),putCanvas=c=>storePhoto(c.toDataURL())
function personal(){return S.pages.flatMap(p=>p.photos).concat(S.art,CONFIG.photos)}
function gamesPage(){
 return panel('Pocket arcade','<div class="grid">'+games.filter(([k])=>!['likely','secret','duel','lie','know'].includes(k)&&!C.disabledGames.includes(k)).map(([id,icon,t])=>button('<b>'+icon+'</b>'+t,()=>startGame(id))).join('')+'</div>')
}
function startGame(id){
 G=S.game={id,p:0,answers:[],stage:'init',prior:S.round}
 S.round={}
 go('playing')
}
function game(){
 const {id:k,p,answers:A}=G, [,icon,title]=games.find(v=>v[0]===k)
 const action=button
 function leave(){S.round=G.prior;G=S.game=null;go('games')}
 function collect(){
 const w=G.result[0]
 if(G.summary)(S.highlights??={})[k]=G.summary
 for(let i=0;i<2;i++)if(w==null||w===i)S.points[i]++
 if(k==='draw')award('Questionable Artist')
 if(k==='flag'&&G.result[1])award('Green Flag Detected')
 if(k==='mind'&&G.result[1])award('Mind Reader')
 leave()
 }
 function clockUI(){return S.round.end>0?timer(S.round.end):''}
   const next = (stage) => {
    G.stage = stage;
    render();
  };
  const done = (winner, match = 0, total = 0) => {
    G.result = [winner, match, total];
    next("result");
    celebrate();
  };
  const hand = (stage = "input") => {
    G.after = stage;
    next("pass");
  };
  const submit = (value) => {
    A[p] = value;
    if (!p) {
      G.p = 1;
      hand();
    } else reveal();
  };
  const reveal = () => {
    next("show");
    celebrate();
  };
  const wrap = (html) => panel(icon+' '+title, html) + button("Leave game",leave);
  const input = (id, placeholder) =>
    `<input autocomplete="off" id="${id}" placeholder="${placeholder}" maxlength="140">`;
  const read = (id) => $("#" + id).value.trim();
  const head = "<h3>" + nameOf(p) + "</h3>";
  const compare = (html) =>
    '<div class="grid">' +
    [0, 1]
      .map(
        (i) =>
          '<div class="flipcard" style="margin:15px 0;padding:9px">' +
          nameOf(i) +
          "<hr>" +
          html(i) +
          "</div>",
      )
      .join("") +
    "</div>";
  if (G.stage === "result") {
    let [w, m, t] = G.result;
    return wrap(
      "<h2>" +
        (w == null ? "Team effort!" : nameOf(w) + " wins!") +
        "</h2>" +
        (t
          ? "<p>" +
            m +
            " / " +
            t +
            " matched · " +
            Math.round((m / t) * 100) +
            "%</p>Just for fun, based only on these answers."
          : "") +
        (G.summary?'<p>'+esc(G.summary)+'</p>':'')+cta("Collect points", collect)+button("Rematch",()=>{collect();startGame(k)}),
    );
  }
  if(['quiz','canoe','hula','sushi','shows','us'].includes(k))return storyGame(k,wrap,done)
  if (G.stage === "pass")
    return wrap(
      "<h2>Pass to " +
        nameOf(p) +
        "</h2>Keep the screen private." +
        action("Ready", () => next(G.after), "primary"),
    );
  if (G.stage === "init") {
    if (k === "rank")
      return wrap(
        "Pick a category<br>" +
          Object.entries(groups)
            .map(([title, s]) =>
              action(title, () => {
                G.q = title;
                G.items = shuffle(split(s)).slice(0, 5);
                hand();
              }),
            )
            .join(""),
      );
    if (k === "truth")
      return wrap(
        "Skip anything, anytime. Only do what feels comfortable.<p>" +
          Object.keys(deck)
            .map((cat) =>
              action(cat, () => {
                G.cat = cat;
                next("deck");
              }),
            )
            .join("") +
          "</p>",
      );
    if (["mind","rps","flag","date","likely", "either", "know", "sentence", "emoji", "lie", "draw", "secret"].includes(k)) {
      G.q =
        {
          mind:()=>pick(['Name a beach','A fruit','A dessert','A number 1–10','A color','A vacation destination']),
          flag:()=>pick(['They pack snacks for you but eat half','They rate every outing in a spreadsheet','They remember your usual order','They talk through movies','They take 50 photos before eating','They text their mom after every meal','They keep spare slippers in the car']),
          likely: () =>
            "Who would " + pick(S.done.length < S.goal / 2 ? likely.slice(12, 50) : likely) + "?",
          either: () => pick(either),
          know: () => pick(know),
          sentence: () => pick(finishers),
          emoji: () =>
            pick([
              "Movie",
              "Food",
              "Memory",
              "Location",
              "Dream date",
              "Something about your teammate",
            ]),
        }[k]?.() || "";
      if (k === "secret") G.tasks = S.missions || shuffle(missions).slice(0, 2);
      G.stage = "pass";
      G.after = "input";
      return game();
    }
  }
  if (k === "truth") {
    const draw = (i) => {
      G.card = pick(split(deck[G.cat][i]).filter((s) => s !== G.card));
      G.type = i;
      next("deck");
    };
    return wrap(
      "<b>" +
        G.cat +
        "</b><h2>" +
        nameOf(p) +
        "</h2>" +
        action("Truth", () => draw(0)) +
        action("Dare", () => draw(1)) +
        (G.card
          ? '<div class="flipcard pen">' +
            G.card +
            "</div>" +
            action("Skip", () => draw(G.type)) +
            action("Next player", () => {
              G.p = 1 - p;
              delete G.card;
              next("deck");
            }) +
            action("Finish round", () => done(), "primary")
          : "") +
        action("Categories", () => {
          delete G.card;
          next("init");
        }),
    );
  }
  if (k === "laugh") {
    G.q ??= pick(laughs);
    return wrap(
      "<h2>" +
        G.q +
        "</h2>Try to make each other laugh." +
        clockUI() +
        button("Start " + C.timers.laugh + " seconds",()=>{S.round.end=Date.now()+C.timers.laugh*1000;render()}) +
        "<p>Who won?</p>" +
        [0, 1, null].map((i) => action(i === null ? "Draw" : nameOf(i), () => done(i))).join(""),
    );
  }
  
  if (k === "match") return matchGame(wrap, done, action);
  if(G.stage==='show'&&k==='rps'){
 let d=(A[0]-A[1]+3)%3,w=d===0?null:d-1
 return wrap(compare(i=>'<div class="big">'+['✊','✋','✌️'][A[i]]+'</div>')+duo(w??2)+cta(w==null?'Draw':nameOf(w)+' wins',()=>done(w)))
 }
 const fields=['Destination','Food','Activity','Time of day','Budget','Surprise']
 if(k==='date'){
 if(G.stage==='show')return wrap(compare(i=>A[i].map((x,j)=>'<p>'+fields[j]+'<br><b>'+esc(x)+'</b></p>').join(''))+cta('Finish',()=>done()))
 return wrap(head+fields.map((v,j)=>input('plan'+j,v)).join('')+cta('Lock in',()=>{let plan=fields.map((_,j)=>read('plan'+j));if(plan.every(Boolean))submit(plan);else toast('Fill every line')}))
 }
 if (G.stage === "show") {
    if (k === "draw")
      return wrap(
        compare(
          (i) =>
            `<img data-photo="${A[i]}">` +
            button("Save",async()=>download(await media("get",A[i]),"portrait.png")) +
            "<p>" +
            G.awards[i] +
            "</p>" +
            action("Funniest", () => {
              S.art.push(...A);
              S.funny = A[i];
              done(i);
            }),
        ) + "Choose the funniest portrait.",
      );
    if (k === "rank")
      return wrap(
        compare((i) => A[i].map((v, j) => "<p>" + (j + 1) + ". " + v + "</p>").join("")) +
          action(
            "Compare",
            () => done(null, A[0].filter((v, i) => v === A[1][i]).length, 5),
            "primary",
          ),
      );
    if (k === "lie" || k === "emoji") {
      const writer = 1 - p,
        v = A[writer],
        lie = k === "lie",
        correct = G.guess === v.falseIndex;
      return wrap(
        (lie
          ? "<h2>" +
            (correct ? "Caught it!" : "Fooled you!") +
            "</h2>The lie · " +
            esc(v.list[v.falseIndex])
          : "<h2>" +
            esc(v.clue) +
            "</h2>Answer · " +
            esc(v.answer) +
            "<p>Guess · " +
            esc(G.guess) +
            "</p>") +
          (lie
            ? action("Continue", () => advance(correct), "primary")
            : action("Got it", () => advance(true)) + action("Miss", () => advance(false))),
      );
    }
    const eq = (a, b) => a.toLowerCase() === b.toLowerCase();
    let score = k === "know" ? A.map((v, i) => +eq(v.guess, A[1 - i].self)) : null;
    let same = score ? score[0] + score[1] : +eq(A[0], A[1]);
    return wrap(
      "<h3>" +
        esc(G.q) +
        "</h3>" +
        compare((i) =>
          score
            ? "Me · " +
              esc(A[i].self) +
              "<p>Guess · " +
              esc(A[i].guess) +
              "</p>" +
              (score[i] ? "✓" : "—")
            : esc(A[i]),
        ) +
        (same ? "✨ Match!" : "") +
        action(
          "Results",
          () =>
            done(
              score && score[0] !== score[1] ? score.indexOf(1) : null,
              same,
              k === "sentence" ? 0 : score ? 2 : 1,
            ),
          "primary",
        ),
    );
  }
  function advance(ok) {
    G.points ??= [0, 0];
    G.points[ok ? p : 1 - p]++;
    if (!G.second) {
      G.second = true;
      G.p = 1;
      hand();
    } else done(G.points[0] === 1 ? null : G.points.indexOf(2));
  }
  if (k === "lie" || k === "emoji") {
    const lie = k === "lie";
    if (G.stage === "guess") {
      const v = A[1 - p];
      return wrap(
        head +
          (lie
            ? "Spot the lie<p>" +
              v.list
                .map((s, i) =>
                  action(esc(s), () => {
                    G.guess = i;
                    reveal();
                  }),
                )
                .join("") +
              "</p>"
            : "<h3>" +
              G.q +
              '</h3><div class="big">' +
              esc(v.clue) +
              "</div>" +
              input("guess", "Your guess") +
              action("Reveal", () => {
                if (read("guess")) {
                  G.guess = read("guess");
                  reveal();
                }
              })),
      );
    }
    return wrap(
      head +
        (lie
          ? [0, 1, 2].map((i) => input("s" + i, "Statement " + (i + 1))).join("") +
            'Which is false?<select id="false"><option>1</option><option>2</option><option>3</option></select>'
          : G.q + input("clue", "Emoji clue") + input("answer", "Secret answer")) +
        action(
          "Hide & pass",
          () => {
            const list = lie ? [0, 1, 2].map((i) => read("s" + i)) : [read("clue"), read("answer")];
            if (list.some((x) => !x)) return toast("Fill every line first");
            A[p] = lie
              ? { list, falseIndex: +read("false") - 1 }
              : { clue: list[0], answer: list[1] };
            G.p = 1 - p;
            hand("guess");
          },
          "primary",
        ),
    );
  }
  if (k === "secret")
    return wrap(
      head +
        "<h2>" +
        esc(G.tasks[p]) +
        "</h2>Keep it secret until the recap." +
        action(
          "Hide mission",
          () => {
            S.missions = G.tasks;
            if (!p) {
              G.p = 1;
              hand();
            } else done();
          },
          "primary",
        ),
    );
  if (k === "draw") return drawing(wrap, head, action, submit);
  if (k === "rank") {
    const ranks = (A[p] ??= Array(5).fill(null)),
      i = ranks.filter(Boolean).length,
      items = p ? [...G.items].reverse() : G.items;
    return wrap(
      head +
        G.q +
        " · 1 is best. Ranks lock immediately.<h2>" +
        items[i] +
        "</h2>" +
        ranks
          .map((v, j) =>
            v
              ? "<p>" + (j + 1) + ". " + v + "</p>"
              : action(
                  j + 1 + ". Place here",
                  () => {
                    ranks[j] = items[i];
                    i === 4 ? submit(ranks) : render();
                  },
                  "primary",
                ),
          )
          .join(""),
    );
  }
  if(k==='rps')return wrap(head+['✊','✋','✌️'].map((v,i)=>button(v,()=>submit(i))).join(''))
 if(k==='flag')return wrap(head+esc(G.q)+'<br>'+['🚩 Red','🟢 Green'].map(v=>button(v,()=>submit(v))).join(''))
 if(k==='either')mount(()=>swipe($('section'),d=>submit(G.q.split('/')[d===1?0:1])))
 if (k === "either" || k === "likely")
    return wrap(
      head +
        (k === "likely" ? "<h2>" + esc(G.q) + "</h2>" : "") +
        '<div class="grid">' +
        (k === "likely" ? S.names : G.q.split("/"))
          .map((v) => action(esc(v), () => submit(v), "paper pen"))
          .join("") +
        "</div>",
    );
  return wrap(
    head +
      "<h2>" +
      esc(G.q) +
      "</h2>" +
      input("self", k === "know" ? "My answer" : k==="mind"?"Secret answer":"Finish the sentence") +
      (k === "know" ? input("guess", "My guess for them") : "") +
      action(
        "Lock in",
        () => {
          let self = read("self");
          if (self && (k !== "know" || read("guess")))
            submit(k === "know" ? { self, guess: read("guess") } : self);
        },
        "primary",
      ),
  );
}
function matchGame(wrap, done, action) {
  G.cards ??= shuffle([0, 1, 2, 3, 4, 5, 0, 1, 2, 3, 4, 5]);
  G.found ??= [];
  G.moves ??= 0;
  G.start ??= Date.now();
  function update() {
    if ($("#elapsed")) $("#elapsed").textContent = Math.floor((Date.now() - G.start) / 1000) + "s";
  }
  let timer = setInterval(update, 500),
    wait;
  cleanup.push(() => {
    clearInterval(timer);
    clearTimeout(wait);
  });
  if (G.found.length === 12)
    return wrap(
      "<h2>" + G.moves + " moves · " + G.time + "s</h2>" + action("Celebrate", () => done()),
    );
  if (G.open?.length === 2)
    wait = setTimeout(() => {
      G.open = [];
      render();
    }, 800);
  return wrap(
    G.moves +
      ' moves · <span id="elapsed"></span><div style="display:grid;grid-template-columns:repeat(3,1fr)">' +
      G.cards
        .map((v, i) => {
          let up = G.open?.includes(i) || G.found.includes(i),
            photo = personal()[v];
          return action(
            up
              ? photo
                ? '<img style="height:47px" '+(CONFIG.photos.includes(photo)?'src':'data-photo')+'="' + esc(photo) + '">'
                : '<svg width="54" height="54" viewBox="0 0 60 60"><circle cx="30" cy="30" r="29" fill="'+colors[v]+'"/><path fill="#fff9ce" d="M30 4 Q49 22 30 30 Q52 10 56 30 Q48 46 30 30 Q48 49 30 56 Q10 48 30 30 Q8 48 4 30 Q10 10 30 30 Q12 15 30 4"/><text x="30" y="39" text-anchor="middle" font-size="26">'+['🌴','🐢','🌺','🍍','🌊','🥥'][v]+'</text></svg>'
              : "?",
            () => {
              if (up || G.open?.length === 2) return;
              (G.open ??= []).push(i);
              if (G.open.length === 2 && G.cards[G.open[0]] === v) {
                G.found.push(...G.open);
                G.open = [];
              }
              if (!G.open.length || G.open.length === 2) G.moves++;
              if (G.found.length === 12) {
                G.time = Math.floor((Date.now() - G.start) / 1000);
                celebrate();
              }
              render();
            },
            up ? "on icon" : "icon",
          );
        })
        .join("") +
      "</div>",
  );
}
function drawing(wrap, head, action, submit) {
  const clockUI=()=>S.round.end>0?timer(S.round.end):''
  if (S.round.end==null)
    return wrap(
      head +
        "Draw the other player in private." + action("Untimed",()=>{S.round.end=-1;render()})+
        action(
          "Start " + C.timers.draw + "s",
          () => {
            S.round.end = Date.now() + C.timers.draw * 1000;
            render();
          },
          "primary",
        ),
    );
  let canvas,
    ctx,
    history = [],
    busy = false;
  async function lock() {
    if (!canvas || busy || !G) return;
    busy = true;
    G.timeout = null;
    const key = await putCanvas(canvas);
    if (!key) {
      busy = false;
      return;
    }
    if (!G || !canvas.isConnected) return;
    delete G.sketch;
    G.awards ??= shuffle(
      split(
        "Most Wanted Suspect|Future Museum Exhibit|Emotionally Accurate|Please Never Draw Again|Clearly Drawn From Memory|Artistic License Revoked",
      ),
    ).slice(0, 2);
    S.round = {};
    submit(key);
  }
  requestAnimationFrame(() => {
    canvas = $("#paint");
    if (!canvas) return;
    ctx = canvas.getContext("2d");
    ctx.fillStyle = "white";
    ctx.fillRect(0, 0, 600, 600);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    function pos(e) {
      let b = canvas.getBoundingClientRect();
      return [((e.clientX - b.left) * 600) / b.width, ((e.clientY - b.top) * 600) / b.height];
    }
    if (G.sketch) {
      const image = new Image();
      image.onload = () => ctx.drawImage(image, 0, 0);
      image.src = G.sketch;
    }
    canvas.onpointerup = () => {
      G.sketch = canvas.toDataURL("image/png");
      save();
    };
    canvas.onpointerdown = (e) => {
      canvas.setPointerCapture(e.pointerId);
      history.push(ctx.getImageData(0, 0, 600, 600));
      if (history.length > 15) history.shift();
      ctx.beginPath();
      ctx.strokeStyle = $("#color").value;
      ctx.lineWidth = +$("#width").value;
      ctx.moveTo(...pos(e));
      ctx.lineTo(...pos(e));
      ctx.stroke();
    };
    canvas.onpointermove = (e) => {
      if (canvas.hasPointerCapture(e.pointerId)) {
        ctx.lineTo(...pos(e));
        ctx.stroke();
      }
    };
    if(S.round.end>0)later(lock,Math.max(0,S.round.end-Date.now()));
  });
  return wrap(
    head +
      clockUI() +
      '<canvas id="paint" width="600" height="600" style="touch-action:none;width:min(100%,45svh)"></canvas><div class="row"><input style="width:60px;height:45px;padding:4px" type="color" id="color" value="#342e54"><input style="width:35%" type="range" min="2" max="48" value="8" id="width"></div>' +
      action("Erase", () => ($("#color").value = "#ffffff")) +
      action("Ink", () => ($("#color").value = "#342e54")) +
      action("Undo", () => {
        if (history.length) {
          ctx.putImageData(history.pop(), 0, 0);
          canvas.onpointerup();
        }
      }) +
      action("Hide drawing", lock, "primary"),
  );
}

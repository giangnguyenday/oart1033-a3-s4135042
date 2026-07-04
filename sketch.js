let uiHidden = false;

let bgMusic;

let musicMuted = false;

let artLayer;

let entries = [];

let questions = [
  {
    question: "How are you feeling right now?",

    multiEntry: true,
    minAnswers: 1,
  },
  {
    question: "What do you love to be called?",

    multiEntry: false,
    minAnswers: 1,
  },

  {
    question: "How well did you sleep last night?",

    multiEntry: false,
    minAnswers: 1,
  },

  {
    question: "What is the first thing you drink today?",

    multiEntry: false,
    minAnswers: 1,
  },

  {
    question: "What did you eat today?",

    multiEntry: true,
    minAnswers: 2,
  },

  {
    question: "Where did you spend most of your time today?",

    multiEntry: true,
    minAnswers: 1,
  },

  {
    question:
      "What are three emotions and/or feelings you’ve experienced today?",
    multiEntry: true,
    minAnswers: 3,
  },

  {
    question: "Who did you talked to?",
    multiEntry: true,
    minAnswers: 1,
  },

  {
    question: "What went well today, and what are you grateful for?",
    multiEntry: true,
    minAnswers: 1,
  },

  {
    question:
      "Is there anything you would do differently tomorrow to grow or improve?",

    multiEntry: true,
    minAnswers: 1,
  },
];

let currentQuestion = 0;

let palettes = [
  {
    name: "1",
    background: "#5b722cff",
    color: ["#d66896", "#a5386e", "#f1ae53", "#3f5a99", "#5f5da4", "#2b331f"],
  },
  {
    name: "2",
    background: "#a3bedb",
    color: ["#858b1c", "#5b6a0e", "#f18ab4", "#dfa189", "#f3c2c7", "#fbf1f5"],
  },
  {
    name: "3",
    background: "#dfd6a4",
    color: ["#f3e3d7", "#e1b4a1", "#a15d66", "#808249", "#321f12", "#ccc3d1"],
  },
  {
    name: "4",
    background: "#2c504c",
    color: [
      "#e0d1b2",
      "#c48283",
      "#939661",
      "#ca9626",
      "#a9481d",
      "#553012",
      "#809fb3",
    ],
  },
  {
    name: "5",
    background: "#aab23d",
    color: ["#626420", "#b2ad85", "#ae8d74", "#e3baba", "#811b33", "#440c1e"],
  },
  {
    name: "6",
    background: "#99bdc1",
    color: ["#2a5654", "#c8b2ce", "#8a9445", "#771c31", "#e5d1d1", "#d5c472"],
  },
];

let visualData = {
  backgroundColor: "#000000",

  palette: null,
};

let quotes = [
  "Every flower blooms in its own time.",
  "You are allowed to bloom slowly.",
  "You were never meant to stay a seed.",
  "There are versions of you still waiting quietly to bloom.",
  "Some flowers open only when they feel safe.",
  "Blooming is not becoming someone else — it is finally becoming yourself.",
  "A flower never competes with another flower.",
  "Wildflowers bloom without comparison.",
  "Some gardens grow in silence.",
  "The most beautiful gardens are never rushed.",
  "Gardens grow best in patient hearts.",
  "Some things bloom beautifully only in the quiet.",
  "You do not notice yourself blooming because growth often happens softly.",
  "Growth can be invisible for a long time — and still be real.",
  "There are days when becoming feels invisible, but roots are still reaching deeper.",
  "Nothing in nature blooms all year.",
  "Rest is also part of flowering.",
  "Healing often looks like growing slowly beneath the surface.",
  "Flowers survive entire winters underground before they rise.",
  "Healing is not linear. Sometimes it looks like resting quietly beneath the soil.",
  "A flower does not fear the passing seasons because it trusts itself to return.",
  "Petals fall. The roots remain.",
  "Your roots matter more than your speed.",
  "You are still growing beneath the surface.",
  "You can bloom and still be healing.",
  "Some things bloom only after darkness.",
  "Every flower carries traces of the storms it survived before reaching the light.",
  "The earth keeps growing flowers after every storm. So can you.",
  "Even abandoned gardens remember how to bloom when sunlight finally returns.",
  "A soft heart is not a fragile thing — flowers survive entire winters before blooming again.",
  "There is something sacred about becoming softer instead of harder after pain.",
  "Even tired flowers turn toward light.",
  "Sunlight finds every living thing eventually.",
  "Even the smallest bloom changes the landscape.",
  "Some souls bloom at night, teaching us that not all beauty needs daylight.",
  "A garden is a quiet form of hope.",
  "To plant a garden is to believe in tomorrow.",
  "Softness is still strength.",
  "Gentleness can still transform a life.",
  "Beauty can exist gently.",
  "The garden never asks you to be perfect.",
  "Every petal unfolding is proof that transformation can happen tenderly.",
  "The earth laughs in flowers.",
  "The garden remembers every season you survived.",
  "Every season leaves something behind in the garden.",
  "The most beautiful gardens are built over time, through patience and seasons of uncertainty.",
  "The garden changes every day, even when nothing seems different at first glance.",
  "Perhaps growth is simply learning how to stay open despite everything.",
  "The garden inside you deserves the same tenderness you give to others.",
  "The flowers you are searching for are already growing quietly inside you.",
];

let generatedClusters = [];

let currentScreen = "landing";

let blurAmount = 18;
let grainAmount = 40;

function setup() {
  createCanvas(windowWidth, windowHeight);

  bgMusic = document.getElementById("bgMusic");

  window.addEventListener("click", startMusic, { once: true });

  artLayer = createGraphics(windowWidth, windowHeight);

  noLoop();

  setupUI();

  setupScreens();

  background(0);

  updateQuestion();
  setupGradientBg();
}

function draw() {
  if (currentScreen !== "final") {
    background(0);

    return;
  }

  background(0);

  image(artLayer, 0, 0, width, height);

  filter(BLUR, blurAmount);

  addGrain();
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);

  let newLayer = createGraphics(windowWidth, windowHeight);

  newLayer.image(artLayer, 0, 0, windowWidth, windowHeight);

  artLayer = newLayer;

  redraw();
}

function setupUI() {
  // get HTML elements

  const nextButton = document.getElementById("nextButton");

  const generateButton = document.getElementById("generateButton");

  const wordInput = document.getElementById("wordInput");

  const startButton = document.getElementById("startButton");

  const blurSlider = document.getElementById("blurSlider");

  const grainSlider = document.getElementById("grainSlider");

  const saveButton = document.getElementById("saveButton");

  const aboutButton = document.getElementById("aboutButton");

  const closeAboutButton = document.getElementById("closeAboutButton");

  const aboutPopup = document.getElementById("aboutPopup");

  document.getElementById("backHome").addEventListener("click", function () {
    location.reload();
  });

  aboutButton.addEventListener("click", function () {
    aboutPopup.style.display = "flex";
  });

  closeAboutButton.addEventListener("click", function () {
    aboutPopup.style.display = "none";
  });

  saveButton.addEventListener("click", function () {
    saveArtwork();
  });

  blurSlider.addEventListener("input", function () {
    blurAmount = Number(this.value);
    redraw();
  });

  grainSlider.addEventListener("input", function () {
    grainAmount = Number(this.value);
    redraw();
  });

  startButton.addEventListener(
    "click",

    function () {
      currentScreen = "questions";

      setupScreens();
    },
  );

  // NEXT BUTTON

  nextButton.addEventListener(
    "click",

    function () {
      if (nextButton.disabled) {
        return;
      }

      nextQuestion();
    },
  );

  // GENERATE BUTTON

  generateButton.addEventListener(
    "click",

    function () {
      if (generateButton.disabled) {
        return;
      }

      generateArtwork();
    },
  );

  // ẤN ENTER

  wordInput.addEventListener(
    "keydown",

    function (event) {
      if (event.key === "Enter") {
        saveEntry();
      }
    },
  );
}

function setupScreens() {
  const landingPage = document.getElementById("landingPage");
  const questionPage = document.getElementById("questionPage");
  const ui = document.getElementById("ui");
  const finalPage = document.getElementById("finalPage");
  const gradientBg = document.getElementById("gradientBg");

  if (currentScreen === "landing") {
    landingPage.style.display = "flex";
    questionPage.style.display = "none";
    finalPage.style.display = "none";
    gradientBg.style.display = "block";
  }

  if (currentScreen === "questions") {
    landingPage.style.display = "none";
    questionPage.style.display = "flex";
    ui.style.display = "flex";
    finalPage.style.display = "none";
    gradientBg.style.display = "block";
  }

  if (currentScreen === "final") {
    landingPage.style.display = "none";
    questionPage.style.display = "none";
    finalPage.style.display = "block";
    gradientBg.style.display = "none";
  }
}

function saveEntry() {
  const wordInput = document.getElementById("wordInput");

  const value = wordInput.value.trim(); // loại bỏ khoảng trắng

  if (value === "") {
    return; // không lưu input rỗng
  }

  const alreadyExists = entries.some(
    // kiểm tra xem entry đã tồn tại chưa

    (entry) => entry.questionIndex === currentQuestion && entry.text === value,
  );

  if (alreadyExists) {
    wordInput.value = "";

    return;
  }

  entries.push({
    questionIndex: currentQuestion, // chỉ số câu hỏi hiện tại

    text: value, // nội dung câu trả lời
  });

  console.log(entries);

  displayEntries(); // hiện các entry đã lưu

  wordInput.value = ""; // xóa input sau khi lưu

  updateButtons();
}

function displayEntries() {
  const savedWordsContainer = document.getElementById("savedWords"); // container for saved words

  savedWordsContainer.innerHTML = ""; // xóa nội dung cũ trước khi hiển thị lại

  const currentEntries = getCurrentEntries();

  for (let entry of currentEntries) {
    const wordTag = document.createElement(
      "div", // create a new div element
    );

    wordTag.classList.add(
      "wordTag", // class for individual word tags
    );

    wordTag.innerText = entry.text; // hiển thị entry

    savedWordsContainer.appendChild(
      wordTag, // add the word tag to the container
    );
  }
}

function getCurrentQuestion() {
  return questions[currentQuestion];
}

function getCurrentEntries() {
  return entries.filter((entry) => entry.questionIndex === currentQuestion);
} // đếm số lượng entry hiện tại, đủ min chưa

function updateQuestion() {
  const questionText = document.getElementById("question");

  const currentData = getCurrentQuestion();

  questionText.innerText = currentData.question;

  displayEntries();

  updateButtons();
} // cập nhật các nút điều khiển

function updateButtons() {
  const nextButton = document.getElementById("nextButton");

  const generateButton = document.getElementById("generateButton");

  const currentData = getCurrentQuestion();

  const canProceed = getCurrentEntries().length >= currentData.minAnswers;

  if (currentQuestion === questions.length - 1) {
    nextButton.style.display = "none";

    generateButton.style.display = "block";

    generateButton.disabled = !canProceed;

    generateButton.style.opacity = canProceed ? 1 : 0.3;
  } else {
    nextButton.style.display = "block";

    generateButton.style.display = "none";

    nextButton.disabled = !canProceed;
    nextButton.style.opacity = canProceed ? 1 : 0.3;
  }
}

function nextQuestion() {
  currentQuestion++;

  if (currentQuestion >= questions.length) {
    return;
  }
  updateQuestion();
}

function generateArtwork() {
  currentScreen = "final";

  setupScreens();

  generatePalette();

  generateLayout();

  updateFinalText();

  artLayer.clear();

  artLayer.background(visualData.backgroundColor);

  drawGeneratedClusters();

  redraw();

  let randomQuote = random(quotes);

  document.getElementById("quote").innerText = randomQuote;
}

function generatePalette() {
  const firstAnswers = entries.filter(
    (entry) => entry.questionIndex === 0,
  );

  if (firstAnswers.length === 0) return;

  const combinedText = firstAnswers.map(e => e.text).join(" ");

  let hash = 0;
  for (let i = 0; i < combinedText.length; i++) {
    hash = (hash * 31 + combinedText.charCodeAt(i)) >>> 0;
  }

  const paletteIndex = hash % palettes.length;

  visualData.palette = palettes[paletteIndex];
  visualData.backgroundColor = visualData.palette.background;

  console.log(visualData.palette.name);
}

function drawSoftBlob(x, y, size, blobColor) {
  artLayer.noStroke();
  for (let i = size; i > 0; i -= 4) {
    let alpha = map(i, 0, size, 0, 10);
    artLayer.fill(red(blobColor), green(blobColor), blue(blobColor), alpha);
    artLayer.ellipse(
      x + random(-2, 2),
      y + random(-2, 2),
      i * random(0.8, 1.2),
      i * random(0.8, 1.2),
    );
  }
}

/* function drawCluster(x, y, clusterSize, baseColor) {
  let blobCount = int(random(30, 60));

  for (let i = 0; i < blobCount; i++) {
    let offsetX = random(-clusterSize * 0.08, clusterSize * 0.4);
    let offsetY = random(-clusterSize * 0.08, clusterSize * 0.4);

    let angle = random(TWO_PI);

    let distance = random();

    distance = pow(distance, 2);

    distance *= clusterSize * 0.5;

    let offsetX = cos(angle) * distance;
    let offsetY = sin(angle) * distance;

    let blobSize = random(clusterSize * 0.3, clusterSize);

    let shiftedColor = color(
      red(baseColor) + random(-20, 20),
      green(baseColor) + random(-20, 20),
      blue(baseColor) + random(-20, 20)
    );

    drawSoftBlob(x + offsetX, y + offsetY, blobSize, shiftedColor);
  }
} */

function drawCluster(x, y, clusterSize, baseColor) {
  let miniClusterCount = int(
    // số mini cluster
    random(6, 14),
  );

  for (let c = 0; c < miniClusterCount; c++) {
    let clusterAngle = random(TWO_PI);

    let clusterDistance = random(clusterSize * 0.6);

    let clusterX = x + cos(clusterAngle) * clusterDistance;

    let clusterY = y + sin(clusterAngle) * clusterDistance;

    let blobCount = int(
      // số blob
      random(20, 50),
    );

    for (let i = 0; i < blobCount; i++) {
      let angle = random(TWO_PI);

      let distance = pow(random(), 1.8) * 160;

      let offsetX = cos(angle) * distance;

      let offsetY = sin(angle) * distance;

      let blobSize = random(30, 120);

      let shiftedColor = color(
        red(baseColor) + random(-15, 15),

        green(baseColor) + random(-15, 15),

        blue(baseColor) + random(-15, 15),
      );

      drawSoftBlob(
        clusterX + offsetX,
        clusterY + offsetY,
        blobSize,
        shiftedColor,
      );
    }
  }
}

/* function generateLayout() {
  let currentX = 200;
  let currentY = 200;

  for ( 
    let entry of entries
  ) {
    let clusterSize = random (140,260);
    let clusterColor = color(random(visualData.palette.color));

    drawCluster(currentX, currentY, clusterSize, clusterColor);

    currentX += random(180,300);

    currentY += random(-80, 80);

    if (currentX > width - 200) {
      currentX = 280;
      currentY += random(220,320);
    }
  }
} */

function generateLayout() {
  generatedClusters = [];

  let totalEntries = entries.length; // Chia canvas thành grid theo số entries

  let cols = ceil(sqrt(totalEntries * (width / height)));
  let rows = ceil(totalEntries / cols); // Tính số cột và hàng theo tỉ lệ canvas

  let cellW = width / cols;
  let cellH = height / rows; // Tính chiều cao ô

  for (let idx = 0; idx < entries.length; idx++) {
    let entry = entries[idx];

    let col = idx % cols;
    let row = floor(idx / cols); // Vị trí theo grid (trái→phải, trên→dưới)

    let baseX = col * cellW + cellW * 0.5;
    let baseY = row * cellH + cellH * 0.5; // Tâm của ô, có jitter nhỏ để tự nhiên hơn

    let jitterX = random(-cellW * 0.3, cellW * 0.3);
    let jitterY = random(-cellH * 0.3, cellH * 0.3); // Jitter để không cứng nhắc, nhưng vẫn theo thứ tự

    let cx = baseX + jitterX;
    let cy = baseY + jitterY;

    let len = entry.text.length; // Độ dài text → kích thước và số cluster

    let clusterSize = map(len, 1, 30, 200, 800, true); // Kích thước: text ngắn (~3 ký tự) → nhỏ, text dài (~30 ký tự) → lớn

    let repeatCount = int(map(len, 1, 30, 1, 5, true)); // Số lần lặp (repeatCount): text ngắn → ít, text dài → nhiều

    for (let i = 0; i < repeatCount; i++) {
      let spreadX = random(-cellW * 0.2, cellW * 0.2); // Mỗi repeat thì phân tán ra xung quanh điểm chính
      let spreadY = random(-cellH * 0.2, cellH * 0.2);

      let x = cx + spreadX;
      let y = cy + spreadY;

      x = constrain(x, -300, width + 300);
      y = constrain(y, -300, height + 300);

      let clusterColor = color(random(visualData.palette.color));

      generatedClusters.push({
        x: x,
        y: y,
        clusterSize: clusterSize,
        clusterColor: clusterColor,
      });
    }
  }
}

function drawGeneratedClusters() {
  for (let cluster of generatedClusters) {
    drawCluster(
      cluster.x,
      cluster.y,
      cluster.clusterSize,
      cluster.clusterColor,
    );
  }
}

function addGrain() {
  loadPixels();

  let density = pixelDensity();

  let totalPixels = 4 * (width * density) * (height * density);

  for (let i = 0; i < totalPixels; i += 4) {
    let grain = random(-grainAmount, grainAmount);

    pixels[i] += grain; //Thêm hạt nhiễu vào màu đỏ
    pixels[i + 1] += grain;
    pixels[i + 2] += grain;
  }

  updatePixels();
}

function updateFinalText() {
  const dearText = document.getElementById("dearText");

  const nameQuestionIndex = questions.findIndex(
    (q) => q.question === "What do you love to be called?",
  );

  const nameAnswer = entries.find(
    (entry) => entry.questionIndex === nameQuestionIndex,
  );

  if (nameAnswer) {
    dearText.innerHTML = `<i>${nameAnswer.text}</i>'s garden`;
  }
}

function toggleUI() {
  const finalText = document.getElementById("finalText");

  const finalControls = document.getElementById("finalControls");

  const hideHint = document.getElementById("hideHint");

  const saveButton = document.getElementById("saveButton");

  const landingControls = document.getElementById("landingControls");

  if (uiHidden) {
    finalText.style.display = "none";

    finalControls.style.display = "none";

    saveButton.style.display = "none";

    landingControls.style.display = "none";

    hideHint.style.display = "none";
  } else {
    finalText.style.display = "block";

    finalControls.style.display = "flex";

    saveButton.style.display = "block";

    landingControls.style.display = "flex";

    hideHint.style.display = "block";
  }
}

function saveArtwork() {
  let finalImage = createGraphics(width, height);

  finalImage.image(artLayer, 0, 0, width, height);

  finalImage.filter(BLUR, blurAmount);

  finalImage.loadPixels();

  let density = pixelDensity();

  let totalPixels = 4 * (width * density) * (height * density);

  for (let i = 0; i < totalPixels; i += 4) {
    let grain = random(-grainAmount, grainAmount);

    finalImage.pixels[i] += grain;

    finalImage.pixels[i + 1] += grain;

    finalImage.pixels[i + 2] += grain;
  }

  finalImage.updatePixels();

  save(finalImage, "today-graden.png");
}

function keyPressed() {
  const activeEl = document.activeElement;
  const isTyping =
    activeEl &&
    (activeEl.tagName === "INPUT" || activeEl.tagName === "TEXTAREA");

  if (!isTyping) {
    if (key === "m" || key === "M") {
      musicMuted = !musicMuted;
      if (musicMuted) {
        bgMusic.volume = 0;
      } else {
        bgMusic.volume = 0.25;
      }
    }

    if (currentScreen === "final" && (key === "h" || key === "H")) {
      uiHidden = !uiHidden;
      toggleUI();
    }
  }
}

function setupGradientBg() {
  const bg = document.getElementById("gradientBg");
  bg.style.background = "#2d4a2d";

  const blobs = [
    {
      color: "#5a7a2a",
      top: -50,
      left: -30,
      w: 50,
      h: 50,
      tx: 200,
      ty: 250,
      dur: 9,
    },
    {
      color: "#2a5a40",
      top: 85,
      left: 0,
      w: 100,
      h: 40,
      tx: 30,
      ty: -30,
      dur: 13,
    },
    {
      color: "#d8e8a0",
      top: 30,
      left: 10,
      w: 100,
      h: 100,
      tx: 240,
      ty: -220,
      dur: 9,
    },
    {
      color: "#3a6b3a",
      top: 85,
      left: 70,
      w: 80,
      h: 80,
      tx: -220,
      ty: -200,
      dur: 10,
    },
    {
      color: "#5aadcc",
      top: -10,
      left: 70,
      w: 100,
      h: 55,
      tx: -220,
      ty: -250,
      dur: 12,
    },
    {
      color: "#ffffff",
      top: 20,
      left: -5,
      w: 40,
      h: 50,
      tx: 180,
      ty: 220,
      dur: 8,
    },
    {
      color: "#e8f0d8",
      top: -15,
      left: -5,
      w: 30,
      h: 35,
      tx: 250,
      ty: 300,
      dur: 11,
    },
    {
      color: "#b8c840",
      top: 15,
      left: 25,
      w: 40,
      h: 50,
      tx: 220,
      ty: 260,
      dur: 12,
    },
    {
      color: "#b8c840",
      top: 15,
      left: 60,
      w: 40,
      h: 50,
      tx: 220,
      ty: 260,
      dur: 12,
    },
    {
      color: "#2a5a40",
      top: 95,
      left: 0,
      w: 100,
      h: 40,
      tx: 30,
      ty: -30,
      dur: 13,
    },
    {
      color: "#5aadcc",
      top: 90,
      left: 15,
      w: 30,
      h: 35,
      tx: -220,
      ty: -250,
      dur: 12,
    },
  ];

  blobs.forEach((b) => {
    const span = document.createElement("span");
    const lightColors = ["#ffffff", "#e8f0d8", "#d8e8a0", "#4a9abf", "#5aadcc"];
    span.style.position = "absolute";
    span.style.width = b.w + "vw";
    span.style.height = b.h + "vh";
    span.style.top = b.top + "%";
    span.style.left = b.left + "%";
    span.style.background = b.color;
    span.style.borderRadius = "50%";
    span.style.filter = "blur(100px)";
    span.style.opacity = lightColors.includes(b.color) ? "0.6" : "0.95";
    span.style.setProperty("--tx", b.tx + "px");
    span.style.setProperty("--ty", b.ty + "px");
    span.style.setProperty("--ts", "1.05");
    span.style.animationName = "floatBlob";
    span.style.animationDuration = b.dur + "s";
    span.style.animationTimingFunction = "ease-in-out";
    span.style.animationIterationCount = "infinite";
    span.style.animationDirection = "alternate";
    span.style.animationDelay = -(b.dur * 0.4) + "s";
    bg.appendChild(span);
  });
}

function startMusic() {
  bgMusic.volume = 0;

  bgMusic.play();

  let volume = 0;

  let fade = setInterval(() => {
    volume += 0.01;

    if (volume >= 0.25) {
      volume = 0.25;
      clearInterval(fade);
    }

    bgMusic.volume = volume;
  }, 100);
}

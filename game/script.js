    // 🎵 Sounds
    // const catchSound = new Audio("catch.mp3");
    // const bgMusic = new Audio("bg.mp3");
    const catchSound=document.getElementById("catch-sound");

    const bgMusic = document.getElementById("bgMusic");


    bgMusic.loop = true;

    // 🔢 Variables
    let level = 1;
    let trashCount = 3;
    let recycled = 0;
    const trashTypes = ["🍌","🍕","💩","🥑","🤡"];

    // 🗑️ Create trash items
    function createTrash(num) {
      for (let i = 0; i < num; i++) {
        const trash = document.createElement("div");
        trash.className = "trash";
        trash.textContent = trashTypes[Math.floor(Math.random() * trashTypes.length)];
        trash.style.fontSize = `${30 - level*2}px`;
        trash.style.left = Math.random() * (window.innerWidth - 50) + "px";
        trash.style.top = Math.random() * (window.innerHeight - 150) + "px";
        trash.draggable = true;

        // Drag Events
        trash.addEventListener("dragstart", e => {
          e.dataTransfer.setData("text", "trash");
          trash.id = "dragging";
        });
        trash.addEventListener("dragend", () => {
          trash.removeAttribute("id");
        });

        document.body.appendChild(trash);
      }
    }

    // Bin Drop
    const bin = document.getElementById("bin");
    bin.addEventListener("dragover", e => e.preventDefault());
    bin.addEventListener("drop", () => {
      const dragging = document.getElementById("dragging");
      if (dragging) {
        dragging.remove();
        recycled++;
        catchSound.play();
        bin.style.transform = "scale(1.3)";
        setTimeout(() => bin.style.transform = "scale(1)", 200);

        if (recycled >= trashCount) {
          nextLevel();
        }
      }
    });

    // 🚀 Level Up
    function nextLevel() {
      level++;
      trashCount += 2;
      recycled = 0;
      document.getElementById("level").textContent = "Level: " + level;
      document.getElementById("message").textContent = "Level up! New trash incoming...";
      createTrash(trashCount);
    }

    // 🎮 Init
    document.body.addEventListener("click", () => {
      if (bgMusic.paused) bgMusic.play();
    }, { once: true });

    createTrash(trashCount);
document.addEventListener("DOMContentLoaded", () => {
  // === NAMA & PESAN ===
  const birthdayPersonName = "Awa"; // NAMA SUDAH DIMASUKKAN
  const messages = [
    {
      main: `Barakallah fii umrik, ${birthdayPersonName}!`,
      sub: "hari special buat aku harusnya!",
    },
    {
      main: "Semoga selalu diberi kesehatan dan kebahagiaan yaa...",
      sub: "semoga semua doa dan harapan kamu dikabulkan sama Allah!",
    },
    {
      main: "Terus jadi orang yang luar biasa ya awa!",
      sub: "sekali lagi ini klik...",
    },
  ];
  let messageClickCount = 0;

  // === (BARU) KALIMAT PERSONAL ===
  const personalNote =
    "sebenernya aku bikin ini juga mikir berkali kali mau dikirim apa engga takut berlebihan apalagi tadinya aku mau kasih awa case hp sama keychain tapi takut berlebihan terus juga awa udah ganti ya aku liatnya maaf ya aku ga bermaksud merhatiin kok sekali lagi aku minta maaf kalo bikin ini juga berlebihan buat kamu";

  // === ELEMEN SCENE (DITAMBAH SCENE BARU) ===
  const sceneGift = document.getElementById("scene-gift");
  const sceneMain = document.getElementById("scene-main");
  const sceneCake = document.getElementById("scene-cake");
  const scenePersonal = document.getElementById("scene-personal"); // BARU
  const sceneFinal = document.getElementById("scene-final");

  // === ELEMEN INTERAKTIF (DITAMBAH TOMBOL BARU) ===
  const giftBox = document.getElementById("gift-box");
  const surpriseButton = document.getElementById("surprise-button");
  const blowCandleButton = document.getElementById("blow-candle-button");
  const personalNextButton = document.getElementById("personal-next-button"); // BARU
  const flames = document.querySelectorAll(".flame");
  const mainMessageElement = document.getElementById("main-message");
  const subMessageElement = document.getElementById("sub-message");

  // === AUDIO ===
  const clickSfx = document.getElementById("click-sfx");
  const confettiSfx = document.getElementById("confetti-sfx");
  const birthdaySong = document.getElementById("birthday-song");
  const blowSfx = document.getElementById("blow-sfx");

  // === LIBRARY ===
  const confetti = new ConfettiGenerator({ target: "confetti-canvas" });

  // === FUNGSI BANTU (Sama persis) ===
  const showScene = (sceneId) => {
    document.querySelectorAll(".scene").forEach((scene) => {
      scene.classList.remove("active");
    });
    document.getElementById(sceneId).classList.add("active");
  };

  const typeWriter = (element, text, delay = 50) => {
    let i = 0;
    element.innerHTML = "";
    element.classList.add("typing-effect");
    return new Promise((resolve) => {
      const typingInterval = setInterval(() => {
        if (i < text.length) {
          element.innerHTML += text.charAt(i);
          i++;
        } else {
          clearInterval(typingInterval);
          element.classList.remove("typing-effect");
          resolve();
        }
      }, delay);
    });
  };

  const fadeAudio = (audio, type, duration = 1000) => {
    const step = 0.05;
    const interval = duration * step;
    let targetVolume = type === "in" ? 0.4 : 0;
    let currentVolume = type === "in" ? 0 : 0.4;

    if (type === "in") {
      audio.volume = 0;
      audio.loop = true;
      audio.play().catch((e) => console.error(e));
    }

    const fade = setInterval(() => {
      if (type === "in") {
        currentVolume += step;
        if (currentVolume >= targetVolume) {
          currentVolume = targetVolume;
          clearInterval(fade);
        }
      } else {
        currentVolume -= step;
        if (currentVolume <= targetVolume) {
          currentVolume = targetVolume;
          clearInterval(fade);
          audio.pause();
          audio.currentTime = 0;
        }
      }
      audio.volume = currentVolume;
    }, interval);
  };

  const createBalloon = () => {
    const balloonContainer = document.querySelector(".balloon-container");
    const balloon = document.createElement("div");
    balloon.className = "balloon";
    const colors = ["#ff4d6d", "#ffb3c1", "#00c6ff", "#ffe66d"];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    balloon.style.background = randomColor;
    balloon.style.left = `${Math.random() * 90 + 5}%`;
    const duration = Math.random() * 10 + 10;
    balloon.style.animationDuration = `${duration}s`;
    const drift = Math.random() * 200 - 100;
    balloon.style.setProperty("--drift", `${drift}px`);
    balloonContainer.appendChild(balloon);
    setTimeout(() => {
      balloon.remove();
    }, duration * 1000);
  };

  // === INISIALISASI (Sama persis) ===
  const init = () => {
    showScene("scene-gift");
    setInterval(createBalloon, 1500);
  };

  // === EVENT LISTENERS (ALUR CERITA BARU) ===

  // 1. Klik Kado
  giftBox.addEventListener("click", () => {
    clickSfx.play();
    confettiSfx.play();
    confetti.render();
    giftBox.classList.add("open");

    setTimeout(() => {
      showScene("scene-main");
      typeWriter(mainMessageElement, messages[0].main).then(() => {
        typeWriter(subMessageElement, messages[0].sub).then(() => {
          surpriseButton.classList.remove("hidden");
        });
      });
    }, 1000);
  });

  // 2. Klik Tombol "Klik Lagi"
  surpriseButton.addEventListener("click", () => {
    clickSfx.play();
    messageClickCount++;

    if (messageClickCount < messages.length) {
      typeWriter(mainMessageElement, messages[messageClickCount].main).then(
        () => {
          typeWriter(subMessageElement, messages[messageClickCount].sub);
        }
      );
      if (messageClickCount === messages.length - 1) {
        surpriseButton.innerText = "Ini Kejutannya!";
      }
    } else {
      confettiSfx.play();
      confetti.render();
      showScene("scene-cake");
      fadeAudio(birthdaySong, "in", 2000);
    }
  });

  // 3. Klik "Tiup Lilin" (PINDAH KE SCENE PERSONAL)
  blowCandleButton.addEventListener("click", () => {
    blowSfx.play();
    fadeAudio(birthdaySong, "out", 1500);

    flames.forEach((flame) => {
      flame.classList.add("blown");
    });

    // ALUR BARU: Tunggu api mati, lalu pindah ke scene personal
    setTimeout(() => {
      showScene("scene-personal"); // Pindah ke scene personal
      typeWriter(
        document.getElementById("personal-title"),
        "Sedikit catatan...",
        70 // Agak lambat biar dramatis
      ).then(() => {
        typeWriter(
          document.getElementById("personal-message"),
          personalNote,
          40 // Teks utamanya lebih cepat
        );
      });
    }, 1500); // Tunggu 1.5 detik
  });

  // 4. (BARU) Klik "Lanjut" dari Scene Personal
  personalNextButton.addEventListener("click", () => {
    clickSfx.play();
    showScene("scene-final"); // Pindah ke scene final

    typeWriter(document.getElementById("final-message"), "Sekali lagi...").then(
      () => {
        typeWriter(
          document.getElementById("final-sub-message"),
          `Happy Birthday, ${birthdayPersonName}!`
        );
      }
    );
  });

  // Mulai semuanya
  init();
});

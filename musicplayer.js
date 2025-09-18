(function () {
    const tracks = [
        { title: "ragile ragile", artist: "anirudh", src: "song1.mp3", coverText: "AB" },
        { title: "fire storm", artist: "ss thaman", src: "song2.mp3", coverText: "CM" },
        { title: "iam the danger", artist: "anirudh", src: "song3.mp3", coverText: "SU" }
    ];

    const audio = new Audio();
    audio.preload = "metadata";

    const titleEl = document.getElementById("title");
    const artistEl = document.getElementById("artist");
    const coverEl = document.getElementById("cover");
    const btnPlay = document.getElementById("btnPlay");
    const btnPrev = document.getElementById("btnPrev");
    const btnNext = document.getElementById("btnNext");
    const seek = document.getElementById("seek");
    const cur = document.getElementById("cur");
    const dur = document.getElementById("dur");
    const vol = document.getElementById("vol");
    const playlistEl = document.getElementById("playlist");

    let currentIndex = 0;
    let isPlaying = false;

    function formatTime(seconds) {
        if (isNaN(seconds) || seconds === Infinity) return "0:00";
        const m = Math.floor(seconds / 60);
        const s = Math.floor(seconds % 60);
        return `${m}:${s.toString().padStart(2, "0")}`;
    }

    function updatePlayButton() {
        btnPlay.textContent = isPlaying ? "⏸" : "▶";
        btnPlay.setAttribute("aria-label", isPlaying ? "Pause" : "Play");
    }

    function setActiveTrack(index) {
        const items = playlistEl.querySelectorAll(".track");
        items.forEach((el, i) => {
            el.classList.toggle("active", i === index);
        });
    }

    function loadTrack(index) {
        currentIndex = index;
        const track = tracks[index];
        audio.src = track.src;
        titleEl.textContent = track.title;
        artistEl.textContent = track.artist;
        coverEl.textContent = track.coverText || "♪";
        seek.value = 0;
        cur.textContent = "0:00";
        dur.textContent = "0:00";
        setActiveTrack(index);
    }

    function play() {
        audio.play()
            .then(() => { isPlaying = true; updatePlayButton(); })
            .catch(() => {});
    }

    function pause() {
        audio.pause();
        isPlaying = false;
        updatePlayButton();
    }

    function togglePlay() {
        if (isPlaying) pause(); else play();
    }

    function nextTrack() {
        const next = (currentIndex + 1) % tracks.length;
        loadTrack(next);
        play();
    }

    function prevTrack() {
        const prev = (currentIndex - 1 + tracks.length) % tracks.length;
        loadTrack(prev);
        play();
    }

    function renderPlaylist() {
        if (!tracks.length) {
            playlistEl.innerHTML = `<div class="track" role="listitem"><div class="tmeta"><div class="tt">No tracks available</div></div></div>`;
            btnPlay.disabled = true; btnPrev.disabled = true; btnNext.disabled = true; seek.disabled = true; vol.disabled = true;
            return;
        }
        playlistEl.innerHTML = tracks.map((t, i) => `
            <div class="track" role="listitem" data-index="${i}">
                <div class="idx">${i + 1}</div>
                <div class="cover" style="width:34px;height:34px">${t.coverText || "♪"}</div>
                <div class="tmeta">
                    <div class="tt">${t.title}</div>
                    <div class="ar">${t.artist}</div>
                </div>
            </div>
        `).join("");
        playlistEl.querySelectorAll(".track").forEach(el => {
            el.addEventListener("click", () => {
                const i = Number(el.getAttribute("data-index"));
                loadTrack(i);
                play();
            });
        });
        setActiveTrack(currentIndex);
    }

    btnPlay.addEventListener("click", togglePlay);
    btnPrev.addEventListener("click", prevTrack);
    btnNext.addEventListener("click", nextTrack);

    audio.addEventListener("loadedmetadata", () => {
        seek.max = Math.floor(audio.duration || 0);
        dur.textContent = formatTime(audio.duration || 0);
    });

    audio.addEventListener("timeupdate", () => {
        if (!seek.matches(":active")) seek.value = Math.floor(audio.currentTime || 0);
        cur.textContent = formatTime(audio.currentTime || 0);
    });

    seek.addEventListener("input", () => {
        audio.currentTime = Number(seek.value);
    });

    vol.addEventListener("input", () => {
        audio.volume = Number(vol.value);
    });
    audio.volume = Number(vol.value);

    audio.addEventListener("ended", nextTrack);

    renderPlaylist();
    loadTrack(currentIndex);
    updatePlayButton();
})();





// Minimal, readable gallery logic
(function(){
  const images = [
    { src: "flower.jpg", alt: "Flower" },
    { src: "ironman.webp", alt: "Iron Man" },
    { src: "vick.jpg", alt: "Portrait" }
  ];

  const mainImage = document.getElementById("mainImage");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");
  const thumbnails = document.getElementById("thumbnails");
  if(!mainImage || !prevBtn || !nextBtn || !thumbnails) return;

  let index = 0;

  function show(i){
    index = (i + images.length) % images.length;
    const img = images[index];
    mainImage.src = img.src;
    mainImage.alt = img.alt;
    [...thumbnails.children].forEach((t, ti)=>{
      t.classList.toggle("active", ti === index);
    });
  }

  images.forEach((img, i)=>{
    const t = document.createElement("img");
    t.src = img.src;
    t.alt = img.alt;
    t.addEventListener("click", ()=> show(i));
    thumbnails.appendChild(t);
  });

  prevBtn.addEventListener("click", ()=> show(index - 1));
  nextBtn.addEventListener("click", ()=> show(index + 1));
  window.addEventListener("keydown", (e)=>{
    if(e.key === "ArrowLeft") show(index - 1);
    if(e.key === "ArrowRight") show(index + 1);
  });

  show(0);
})();

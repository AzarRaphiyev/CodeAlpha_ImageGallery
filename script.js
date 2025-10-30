const images = [
  {
    src: "./images/abstract1.jpg",
    category: "abstract",
    thumb: "./images/abstract1.jpg",
  },
  {
    src: "./images/abstract2.jpg",
    category: "abstract",
    thumb: "./images/abstract2.jpg",
  },
  {
    src: "./images/animals1.jpg",
    category: "nature",
    thumb: "./images/animals1.jpg",
  },
  {
    src: "./images/animals2.jpg",
    category: "nature",
    thumb: "./images/animals2.jpg",
  },
  {
    src: "./images/animals3.jpg",
    category: "nature",
    thumb: "./images/animals3.jpg",
  },
  {
    src: "./images/animals4.jpg",
    category: "nature",
    thumb: "./images/animals4.jpg",
  },
  {
    src: "./images/natura1.jpg",
    category: "nature",
    thumb: "./images/natura1.jpg",
  },
  {
    src: "./images/natura2.jpg",
    category: "nature",
    thumb: "./images/natura2.jpg",
  },
  {
    src: "./images/natura3.jpg",
    category: "nature",
    thumb: "./images/natura3.jpg",
  },
  {
    src: "./images/natura4.jpg",
    category: "nature",
    thumb: "./images/natura4.jpg",
  },
  {
    src: "./images/urban1.jpg",
    category: "urban",
    thumb: "./images/urban1.jpg",
  },
  {
    src: "./images/urban2.jpg",
    category: "urban",
    thumb: "./images/urban2.jpg",
  },
  {
    src: "./images/urban3.jpg",
    category: "urban",
    thumb: "./images/urban3.jpg",
  },
];

let currentIndex = 0;
let filteredImages = [...images];

const mainImage = document.getElementById("main-image");
const thumbnailsContainer = document.querySelector(".thumbnails");
const filterButtons = document.querySelectorAll(".filter-btn");
const prevBtnPC = document.getElementById("prev-btn-pc");
const nextBtnPC = document.getElementById("next-btn-pc");
const prevBtnMobile = document.getElementById("prev-btn-mobile");
const nextBtnMobile = document.getElementById("next-btn-mobile");

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const closeBtn = document.querySelector(".close-btn");
const lightboxPrev = document.querySelector(".lightbox-prev");
const lightboxNext = document.querySelector(".lightbox-next");

// ----------------------------
// Qalereyanı yeniləmə funksiyası
// ----------------------------
function updateGallery(index) {
  mainImage.style.opacity = 0;
  setTimeout(() => {
    if (filteredImages.length > 0) {
      mainImage.src = filteredImages[index].src;
      currentIndex = index;

      document
        .querySelectorAll(".thumb-item")
        .forEach((item) => item.classList.remove("active"));

      const activeThumb = Array.from(
        document.querySelectorAll(".thumb-item")
      ).find((item) =>
        filteredImages[index].src.endsWith(
          item.getAttribute("data-src").split("/").pop()
        )
      );
      if (activeThumb) {
        activeThumb.classList.add("active");
        activeThumb.scrollIntoView({
          behavior: "smooth",
          block: "nearest",
          inline: "center",
        });
      }
    }
    mainImage.style.opacity = 1;
  }, 200);
}

function nextImage() {
  let newIndex = (currentIndex + 1) % filteredImages.length;
  updateGallery(newIndex);
}

function prevImage() {
  let newIndex =
    (currentIndex - 1 + filteredImages.length) % filteredImages.length;
  updateGallery(newIndex);
}

// ----------------------------
// Thumbnail-ları yükləmək
// ----------------------------
function loadThumbnails(data) {
  thumbnailsContainer.innerHTML = "";

  data.forEach((image, index) => {
    const thumbItem = document.createElement("div");
    thumbItem.classList.add("thumb-item", image.category);
    thumbItem.setAttribute("data-src", image.src);

    const img = document.createElement("img");
    img.src = image.thumb || image.src;
    img.alt = `Thumbnail ${index + 1}`;
    thumbItem.appendChild(img);

    // Thumbnail klik
    thumbItem.addEventListener("click", () => {
      const newIndex = filteredImages.findIndex((i) => i.src === image.src);
      if (newIndex !== -1) {
        updateGallery(newIndex);
      }
    });

    // Lightbox açmaq
    img.addEventListener("dblclick", () => {
      lightbox.style.display = "block";
      lightboxImg.src = image.src;
    });

    thumbnailsContainer.appendChild(thumbItem);
  });
}

// ----------------------------
// Filtr funksiyası
// ----------------------------
filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    const category = btn.getAttribute("data-filter");
    filteredImages =
      category === "all"
        ? [...images]
        : images.filter((img) => img.category === category);

    loadThumbnails(filteredImages);
    updateGallery(0);
  });
});

// ----------------------------
// Lightbox idarəsi
// ----------------------------
closeBtn.addEventListener("click", () => {
  lightbox.style.display = "none";
});
lightboxPrev.addEventListener("click", prevImage);
lightboxNext.addEventListener("click", nextImage);

// ----------------------------
// Naviqasiya düymələri
// ----------------------------
nextBtnPC.addEventListener("click", nextImage);
prevBtnPC.addEventListener("click", prevImage);
nextBtnMobile.addEventListen;

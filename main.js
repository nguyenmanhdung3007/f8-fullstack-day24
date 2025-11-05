let profiles = [
  {
    name: "Corgi",
    age: 3,
    bio: "Tao là chó",
    img: "./assets/imgs/img-1.jpg",
  },
  {
    name: "Becgie",
    age: 4,
    bio: "Tao là chó",
    img: "./assets/imgs/img-2.jpg",
  },
  {
    name: "Husky",
    age: 5,
    bio: "Tao là chó",
    img: "./assets/imgs/img-3.jpg",
  },
  {
    name: "Husky",
    age: 5,
    bio: "Tao là chó",
    img: "./assets/imgs/img-4.jpg",
  },
  {
    name: "Husky",
    age: 5,
    bio: "Tao là chó",
    img: "./assets/imgs/img-5.jpg",
  },
];

//
let isDragging = false;
let isSwiping = false;
const coord = {
  x: 0,
};

// Lấy ra các phần tử trong DOM
const containerCard = document.querySelector(".card-container");
const like = document.querySelector(".btn-like");
const dislike = document.querySelector(".btn-dislike");

// render Card
function renderCard() {
  profiles.forEach((card) => {
    const cardProfile = document.createElement("div");
    cardProfile.className = "card-profile";
    cardProfile.style.background = `url("${card.img}") no-repeat center / cover`;

    const cardName = document.createElement("h2");
    cardName.className = "card-name";
    cardName.textContent = `${card.name}, ${card.age}`;
    cardProfile.appendChild(cardName);

    containerCard.appendChild(cardProfile);

    // const cardBio = document.createElement("p");
    // cardBio.className = "card-bio";
    // cardBio.textContent = card.bio;
    // cardProfile.appendChild(cardBio)
  });
}
renderCard();

// lấy ra phần tử card đang hiển thị
let currentCard = containerCard.querySelector(".card-profile:last-child");

// ham lay toa do x cua card
function getEvent(e) {
  // console.log(e);
  // const coordX = e.type === "mousedown" ? e.clientX : e.touches[0].clientX;
  return e.touches?.length ? e.touches[0] : e;
}

// ham handleMouseDown
function handleMouseDown(e) {
  if (!currentCard) return;
  const event = getEvent(e);
  isDragging = true;
  coord.x = event.clientX;
  console.log({ x: coord.x });
}

currentCard.addEventListener("touchstart", handleMouseDown);
document.addEventListener("touchmove", handleMouseMove);
document.addEventListener("touchend", handleMouseUp);

// Ham xu ly mouseUp
function handleMouseUp(e) {
  if (!currentCard) return;

  const event = getEvent(e);

  const distanceX = event.clientX - coord.x;
  if (coord.x === 0) return; // return nếu ấn ra ngoài card
  const rotate = distanceX * 0.08; //tạo góc quay khi kéo sang 2 bên

  //   trả trạng thái cho các btn
  like.classList.remove("active");
  dislike.classList.remove("active");
  console.log(event);

  if (Math.abs(distanceX) > 100) {
    console.log("quẹt phải hoặc trái");
    const direction = distanceX > 0 ? "right" : "left";

    swipeCard(direction);
  } else {
    coord.x = 0;
    currentCard.style.transition = "0.3s";
    currentCard.style.transform = "translateX(0) rotate(0)";
    currentCard.style.opacity = 1;
    currentCard.style.border = "none";
  }

  isDragging = false; // Tắt chế độ "kéo"
}

// ham xu ly mousemove
function handleMouseMove(e) {
  const event = getEvent(e);
  if (isDragging) {
    const distanceX = event.clientX - coord.x;
    const rotate = distanceX * 0.08;
    console.log(event.clientX, rotate);

    setDragPosition(distanceX, rotate);

    if (distanceX > 0) {
      like.classList.add("active");
      dislike.classList.remove("active");
      currentCard.style.border = "2px solid #4caf50";
    } else if (distanceX < 0) {
      dislike.classList.add("active");
      like.classList.remove("active");
      currentCard.style.border = "2px solid #f44336";
    } else {
      like.classList.remove("active");
      dislike.classList.remove("active");
    }

    currentCard.style.opacity = Math.max(1 - Math.abs(distanceX) / 200, 0);
  }
}

// Xử lý swipe card
function swipeCard(direction) {
  if (!currentCard || isSwiping) return;
  isSwiping = true;

  currentCard.style.transition = "transform 0.5s ease, opacity 0.5s ease";
  currentCard.style.transform =
    direction === "right"
      ? "translateX(1000px) rotate(30deg)"
      : "translateX(-1000px) rotate(-30deg)";
  currentCard.style.opacity = 0;

  setTimeout(() => {
    currentCard.remove();
    console.log(containerCard);
    currentCard = containerCard.querySelector(".card-profile:last-child");
    if (currentCard) {
      console.log("card tiep theo");
      currentCard.addEventListener("mousedown", handleMouseDown);
      currentCard.addEventListener("touchstart", handleMouseDown);

      isSwiping = false;
    }
  }, 500);
}

dislike.addEventListener("click", () => swipeCard("left"));
like.addEventListener("click", () => swipeCard("right"));

function setDragPosition(x, rotate) {
  currentCard.style.transform = `translate(${x}px) rotate(${rotate}deg) `;
}

// if (currentCard) {
//   currentCard.addEventListener("mousedown", handleMouseDown);
// }

// Xử lý mousedown
currentCard.addEventListener("mousedown", handleMouseDown);

// xử lý mouseup
document.addEventListener("mouseup", handleMouseUp);

// Xu ly move
document.addEventListener("mousemove", handleMouseMove);

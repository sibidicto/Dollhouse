const rooms = {
  studio: {
    floor: "first",
    floorLabel: "Floor 01",
    title: "Living / kitchen studio",
    image: "assets/renders/studio-living-kitchen.png",
  },
  wc: {
    floor: "first",
    floorLabel: "Floor 01",
    title: "Guest WC",
    image: "assets/renders/guest-wc.png",
  },
  bedroom: {
    floor: "second",
    floorLabel: "Floor 02",
    title: "Master bedroom",
    image: "assets/renders/master-bedroom.png",
  },
  kids: {
    floor: "second",
    floorLabel: "Floor 02",
    title: "Kids room",
    image: "assets/renders/kids-room.png",
  },
  balcony: {
    floor: "second",
    floorLabel: "Floor 02",
    title: "Balcony view",
    image: "assets/renders/balcony-view.png",
  },
};

const floorMeta = {
  first: {
    title: "First floor",
    area: "Compact villa",
    defaultRoom: "studio",
  },
  second: {
    title: "Second floor",
    area: "Private level",
    defaultRoom: "bedroom",
  },
};

const tabs = document.querySelectorAll(".floor-tab");
const floorPanels = document.querySelectorAll("[data-floor-panel]");
const hotspots = document.querySelectorAll(".hotspot");
const planTitle = document.querySelector("#planTitle");
const planArea = document.querySelector("#planArea");
const previewImage = document.querySelector("#previewImage");
const previewFloor = document.querySelector("#previewFloor");
const previewTitle = document.querySelector("#previewTitle");
const modal = document.querySelector("#roomModal");
const modalImage = document.querySelector("#modalImage");
const modalFloor = document.querySelector("#modalFloor");
const modalTitle = document.querySelector("#modalTitle");

let activeFloor = "first";
let activeRoom = "studio";

function setActiveFloor(floor, preferredRoom = floorMeta[floor].defaultRoom) {
  activeFloor = floor;
  activeRoom = preferredRoom;

  tabs.forEach((tab) => tab.classList.toggle("is-active", tab.dataset.floor === floor));
  floorPanels.forEach((panel) => {
    panel.classList.toggle("is-active", panel.dataset.floorPanel === floor);
  });

  planTitle.textContent = floorMeta[floor].title;
  planArea.textContent = floorMeta[floor].area;
  updateSelection(activeRoom);
}

function updateSelection(roomId) {
  const room = rooms[roomId];
  activeRoom = roomId;

  previewImage.src = room.image;
  previewImage.alt = room.title;
  previewFloor.textContent = room.floorLabel;
  previewTitle.textContent = room.title;

  hotspots.forEach((hotspot) => {
    hotspot.classList.toggle("is-active", hotspot.dataset.room === roomId);
  });
}

function openRoom(roomId) {
  const room = rooms[roomId];
  if (room.floor !== activeFloor) {
    setActiveFloor(room.floor, roomId);
  } else {
    updateSelection(roomId);
  }

  modalImage.src = room.image;
  modalImage.alt = room.title;
  modalFloor.textContent = room.floorLabel;
  modalTitle.textContent = room.title;
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    setActiveFloor(tab.dataset.floor);
    history.replaceState(null, "", `#${tab.dataset.floor}`);
  });
});

hotspots.forEach((hotspot) => {
  hotspot.addEventListener("click", () => openRoom(hotspot.dataset.room));
});

document.querySelectorAll("[data-close]").forEach((item) => {
  item.addEventListener("click", closeModal);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modal.classList.contains("is-open")) {
    closeModal();
  }
});

Object.values(rooms).forEach((room) => {
  const image = new Image();
  image.src = room.image;
});

const hashFloor = location.hash.replace("#", "");
if (floorMeta[hashFloor]) {
  activeFloor = hashFloor;
  activeRoom = floorMeta[hashFloor].defaultRoom;
}

setActiveFloor(activeFloor, activeRoom);

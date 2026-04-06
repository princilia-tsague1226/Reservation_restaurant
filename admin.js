import Hotel from "./classes/Hotel.js";
import LocalStorage from "./classes/LocalStorage.js";

let btnAddRoom = document.querySelector("#add-room");
const rooms = document.querySelector("#rooms");
const hotel = new Hotel();
const localStorage = new LocalStorage();

btnAddRoom.addEventListener("click", (e) => {
    
    rooms.innerHTML += hotel.displayRooms();
    
});

rooms.addEventListener("click", (e) => {
    const roomItem = e.target.closest(".room-item");
    const roomToDelete = roomItem.dataset.roomType;
    const roomDelete = hotel._rooms.find(room => room.roomType === roomToDelete);
    hotel.removeRoom(roomDelete);
    roomItem.remove();
    localStorage.saveRooms(hotel._rooms);
});
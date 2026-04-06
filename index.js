import Hotel from "./classes/Hotel.js";

const reservationRoomType = document.querySelector("#reservation-room-type");
const roomStorage = JSON.parse(localStorage.getItem("rooms"));
const btnMakeReservation = document.querySelector("#make-reservation");
const reservations = document.querySelector("#reservations");
const hotel = new Hotel();

// Création des option de select prisent dans le Local Storage 
for(const room of roomStorage){
    const option = document.createElement("option");
    option.value = room._roomType;
    option.textContent = `Chambre ${room._roomType} ${room._description} $${room._price}`;
    reservationRoomType.appendChild(option);
}

// Appel de l'évènement au clic
btnMakeReservation.addEventListener("click", (e) => {
    
    reservations.innerHTML += hotel.displayReservations();
    
});
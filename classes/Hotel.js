import Reservation from "./Reservation.js";
import Room from "./Room.js";
import LocalStorage from "./LocalStorage.js";

const reservationRoomType = document.querySelector("#reservation-room-type");
const userName = document.querySelector("input[id='user-name']");
const userEmail = document.querySelector("input[id='user-email']");
const startDate = document.querySelector("input[id='start-date']");
const endDate = document.querySelector("input[id='end-date']");

const roomsTypes = document.querySelectorAll("input[name='room-type']");
let description = document.querySelector("input[id='vue-mer']");
let roomPrice = document.querySelector("#room-price");
const localStorage = new LocalStorage();
const localStorages = new LocalStorage();



class Hotel {
    constructor(room, reservation){
        this._rooms = [];
        console.log(this._rooms);
        this._reservations = [];
        console.log(this._reservations);
    }
    
    // Ajout, suppression et affichage des chambres
    addRoom(room){
        if(room instanceof Room){
            this._rooms.push(room);
        } else {
            alert(`Ce n'est pas une chambre`);
        }
    }
    
    removeRoom(room){
        this._rooms = this._rooms.filter(roomInitial => roomInitial !== room);
        
    }
    
    create(){
        
        let roomTypeClick;
        
        for(const roomType of roomsTypes){
            switch(roomType.checked){
                case true:
                    roomTypeClick = roomType;
                    roomTypeClick = roomType.value;
                    break;
            }
        }
        
        let descriptionClick;
        
        switch(description.checked){
            case true:
                descriptionClick = "vue mer -";
                break;
            case false:
                descriptionClick = "";
                break;
        }
        
        const roomPriceClick = roomPrice.value;
        
        this.roomTypeClick = roomTypeClick;
        this.descriptionClick = descriptionClick;
        this.roomPriceClick = roomPriceClick;
        
        const room = new Room(roomTypeClick, roomPriceClick, descriptionClick);
        
        this.addRoom(room);
        
        
        console.log(`Chambre ajoutée : ${this.roomTypeClick} , ${this.descriptionClick} $${this.roomPriceClick}/nuit`);
    }
    
     displayRooms(){
        
        this.create();
        
        localStorage.saveRooms(this._rooms);
        
        
        return `<div class = "room-item" data-room-type="${this.roomTypeClick}">
                    <p>Chambre ${this.roomTypeClick}, ${this.descriptionClick} $${this.roomPriceClick}/nuit</p>
                    <button class = "deleteRoom">Supprimer</button>
                </div>`;
    }

    
    // Ajout, suppression et affichage des reservations
    
    addReservation(reservation){
    
        if (reservation && typeof reservation === "object") {
    
            this._reservations.push(reservation);
    
        } else {
            alert(`ce n'est pas une réservation`);
        }
    }
    
    
    
    removeReservation(reservation){
        this._reservations = this._reservations.filter(reservationInitial => reservationInitial !== reservation);
    }
    
    
    
    displayReservations() {
    
        this._reservationIndex = reservationRoomType.selectedIndex;
        this._reservationRoom = reservationRoomType.options[this._reservationIndex].text;
        
        this._bookedRoom = this._reservationRoom;
        
        this._startDates = new Date(startDate.value);
        this._startDate = this._startDates.toLocaleDateString("fr-FR");
        this._endDates = new Date(endDate.value);
        this._endDate = this._endDates.toLocaleDateString("fr-FR");
        
        this._reservation = new Reservation(
            userName.value,
            userEmail.value,
            this._bookedRoom,
            this._startDate,
            this._endDate
        );
    
        
        this.addReservation(this._reservation);
    
        console.log(`Réservation nom(${this._reservation.user.name}) email(${this._reservation.user.email}) type de chambre(${this._reservation.bookedRoom}/nuit) du ${this._reservation.startDate} au ${this._reservation.endDate}`);
       
        localStorages.saveReservations(this._reservations);
    
        
        return `
            <div class="reservation-item">
                <p>Réservation pour ${this._reservation.user.name} (${this._reservation.user.email}) d'une ${this._reservation.bookedRoom}/nuit du ${this._reservation.startDate} au ${this._reservation.endDate}</p>
            </div>`;
        
    }

}


export default Hotel;
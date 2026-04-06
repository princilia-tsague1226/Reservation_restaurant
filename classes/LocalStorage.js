class LocalStorage {
    
    saveRooms(rooms) {
        localStorage.setItem("rooms", JSON.stringify(rooms));
    }
    saveReservations(reservation){
        localStorage.setItem("reservations", JSON.stringify(reservation));
    }
}


export default LocalStorage;
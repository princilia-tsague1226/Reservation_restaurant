import User from "./User.js";
import Room from "./Room.js";

class Reservation {
    constructor(userName, userEmail, bookedRoom, startDate, endDate){
        this._user = new User(userName, userEmail);
        this._bookedRoom = bookedRoom;
        this._startDate = startDate;
        this._endDate = endDate;
    }
    
    set user(user){
        if(user instanceof User){
            this._user = user;
        } else {
            alert(`Cet utilisateur est incorrect`);
        }
    }
    get user(){
        return this._user;
    }
    
    set bookedRoom(bookedRoom){
        if(bookedRoom instanceof Room){
            this._bookedRoom = bookedRoom;
        } else {
            alert(`Cette chambre est incorrect`);
        }
    }
    get bookedRoom(){
        return this._bookedRoom;
    }
    
    set startDate(startDate){
        this._startDate = startDate;
    }
    get startDate(){
        return this._startDate;
    }
    
    set endDate(endDate){
        this._endDate = endDate;
    }
    get endDate(){
        return this._endDate;
    }
}

export default Reservation;
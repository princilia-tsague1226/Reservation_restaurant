class Room {
    constructor(roomType, price, description){
        this._roomType = roomType;
        this._price = price;
        this._description = description;
    }
    
    set roomType(roomType){
        this._roomType = roomType;
    }
    
    get roomType(){
        return this._roomType;
    }
    
    set price(price){
        this._price = price;
    }
    
    get price(){
        return this._price;
    }
    
    set description(description){
        this._description = description;
    }
    
    get description(){
        return this._description;
    }

}


export default Room;
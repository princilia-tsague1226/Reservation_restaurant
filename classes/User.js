class User {
    constructor(name, email){
        this._name = name;
        this._email = email;
    }
    
    set name(name){
        this._name = name;
    }
    
    get name(){
        return this._name;
    }
    
    set email(email){
        this._email = email;
    }
    
    get email(){
        return this._email;
    }
}

export default User;
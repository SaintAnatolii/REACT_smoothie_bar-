import { makeAutoObservable } from "mobx";

class CartStorage {

    cart = []

    constructor() {
        makeAutoObservable(this)
    }

    get = () => {
        this.cart = JSON.parse(localStorage.getItem("freshyBarCart") || "[]");
        return this.cart
    }
    add = (item) => {
        const cartData = this.get();
        item.idls = Math.random().toString(36).substring(2, 8);
        cartData.push(item);
        localStorage.setItem("freshyBarCart", JSON.stringify(cartData));
    }
    remove = (idls) => {
        const cartData = this.get();
        const index = cartData.findIndex((item) => item.idls === idls);
        if (index !== -1) {
            cartData.splice(index, 1);
        }
        localStorage.setItem("freshyBarCart", JSON.stringify(cartData));
    }
    clear = () => {
        localStorage.removeItem("freshyBarCart");
    }
}

export const cartStorage = new CartStorage();
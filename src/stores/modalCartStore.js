import { makeAutoObservable } from "mobx"



class ModalCartStore {
    isOpen = false

    constructor() {
        makeAutoObservable(this)
    }

    openCart = () => {
        this.isOpen = true
    }
    closeCart = () => {
        this.isOpen = false
    }
}

export const modalCartStore = new ModalCartStore();
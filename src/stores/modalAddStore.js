import { makeAutoObservable } from "mobx"

class ModalAddStore {
    isModalAddOpen = false
    currentCocktail = null

    constructor() {
        makeAutoObservable(this)
    }

    openAddModal = (item) => {
        this.isModalAddOpen = true
        this.currentCocktail = item
    }
    closeAddModal = () => {
        this.isModalAddOpen = false
    }
}


export const modalAddStore = new ModalAddStore();
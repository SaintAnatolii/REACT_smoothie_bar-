// stores/modalStore.js
import { makeAutoObservable } from 'mobx';

class ModalStore {
    isModalOpen = false;

    constructor() {
        makeAutoObservable(this);
    }

    openModal = () => {
        this.isModalOpen = true;
    }

    closeModal = () => {
        this.isModalOpen = false;
    }
}

// Создаем экземпляр хранилища
export const modalStore = new ModalStore();
import { observer } from 'mobx-react-lite';
import { useState, useEffect } from 'react';
import { modalStore } from '../stores/modalStore';
import { cartStorage } from '../stores/CartStorage';

const Modal_make = observer(() => {
    const [formData, setFormData] = useState({
        ingredients: [], // массив выбранных ингредиентов
        toppings: [], // массив выбранных топпингов
        cup: "Пластиковый" // выбранный стакан
    });

    const [totalPrice, setTotalPrice] = useState(150); // базовая цена
    const basePrice = 150; // базовая цена за конструктор
    const baseSize = 300; // базовый размер

    // Расчет итоговой цены
    useEffect(() => {
        calculateTotalPrice();
    }, [formData.ingredients, formData.toppings, formData.cup]);

    const calculateTotalPrice = () => {
        let price = basePrice;

        // Добавляем стоимость за каждый ингредиент (например, +50 за каждый)
        price += formData.ingredients.length * 50;

        // Добавляем стоимость топпингов
        formData.toppings.forEach(topping => {
            if (topping === "Мята") price += 50;
            if (topping === "Лед") price += 10;
        });

        // Добавляем стоимость стакана
        if (formData.cup === "Биоразлагаемый") price += 20;

        setTotalPrice(price);
    };

    const handleOverlayClick = (e) => {
        console.log(e.target)
        if (e.target.classList.contains('modal')) {
            modalStore.closeModal();
        }
    };

    const { add } = cartStorage;

    // Обработчик изменения ингредиентов
    const handleIngredientChange = (e) => {
        const { value, checked } = e.target;

        setFormData(prev => {
            if (checked) {
                return { ...prev, ingredients: [...prev.ingredients, value] };
            } else {
                return { ...prev, ingredients: prev.ingredients.filter(item => item !== value) };
            }
        });
    };

    // Обработчик изменения топпингов
    const handleToppingChange = (e) => {
        const { value, checked } = e.target;

        setFormData(prev => {
            if (checked) {
                return { ...prev, toppings: [...prev.toppings, value] };
            } else {
                return { ...prev, toppings: prev.toppings.filter(item => item !== value) };
            }
        });
    };

    // Обработчик изменения стакана
    const handleCupChange = (e) => {
        setFormData(prev => ({ ...prev, cup: e.target.value }));
    };

    const handleAddCoctail = (e) => {
        e.preventDefault(); // Предотвращаем отправку формы

        // Проверяем, что выбран хотя бы один ингредиент
        if (formData.ingredients.length === 0) {
            alert('Пожалуйста, выберите хотя бы один ингредиент');
            return;
        }

        // Формируем название коктейля
        const title = `Конструктор: ${formData.ingredients.join(', ')}`;

        // Создаем объект для корзины
        const cartItem = {
            "title": title,
            "ingredients": formData.ingredients,
            "topping": formData.toppings,
            "cup": formData.cup,
            "price": totalPrice,
            "size": baseSize.toString(),
            "image": 'src/assets/img/make-your-own.jpg'
        };

        add(cartItem);
        console.log('Добавил конструктор:', cartItem);
        modalStore.closeModal();
    };

    return (
        <>
            <div className="modal modal_make-your-own" onClick={handleOverlayClick}>
                <div className="modal__main modal__main_make">
                    <div className="make">
                        <h3 className="make__title">Собери
                            <span className="text-red">свой</span> смузи
                        </h3>

                        <form className="make__form make__form_make-your-own" onSubmit={handleAddCoctail}>
                            <input className="make__input-title" type="hidden" name="title" />

                            <fieldset className="make__fieldset make__fieldset_ingredients">
                                <label className="make__label checkbox">
                                    <input
                                        className="checkbox__input"
                                        type="checkbox"
                                        name="ingredients"
                                        value="Клубника"
                                        checked={formData.ingredients.includes("Клубника")}
                                        onChange={handleIngredientChange}
                                    />
                                    Клубника
                                </label>

                                <label className="make__label checkbox">
                                    <input
                                        className="checkbox__input"
                                        type="checkbox"
                                        name="ingredients"
                                        value="Банан"
                                        checked={formData.ingredients.includes("Банан")}
                                        onChange={handleIngredientChange}
                                    />
                                    Банан
                                </label>

                                <label className="make__label checkbox">
                                    <input
                                        className="checkbox__input"
                                        type="checkbox"
                                        name="ingredients"
                                        value="Манго"
                                        checked={formData.ingredients.includes("Манго")}
                                        onChange={handleIngredientChange}
                                    />
                                    Манго
                                </label>

                                <label className="make__label checkbox">
                                    <input
                                        className="checkbox__input"
                                        type="checkbox"
                                        name="ingredients"
                                        value="Киви"
                                        checked={formData.ingredients.includes("Киви")}
                                        onChange={handleIngredientChange}
                                    />
                                    Киви
                                </label>

                                <label className="make__label checkbox">
                                    <input
                                        className="checkbox__input"
                                        type="checkbox"
                                        name="ingredients"
                                        value="Маракуйя"
                                        checked={formData.ingredients.includes("Маракуйя")}
                                        onChange={handleIngredientChange}
                                    />
                                    Маракуйя
                                </label>

                                <label className="make__label checkbox">
                                    <input
                                        className="checkbox__input"
                                        type="checkbox"
                                        name="ingredients"
                                        value="Яблоко"
                                        checked={formData.ingredients.includes("Яблоко")}
                                        onChange={handleIngredientChange}
                                    />
                                    Яблоко
                                </label>
                            </fieldset>

                            <div className="make__wrap-add">
                                <fieldset className="make__fieldset make__fieldset_topping">
                                    <legend className="make__legend">Дополнительно:</legend>
                                    <label className="make__label checkbox">
                                        <input
                                            className="checkbox__input"
                                            type="checkbox"
                                            name="topping"
                                            value="Мята"
                                            checked={formData.toppings.includes("Мята")}
                                            onChange={handleToppingChange}
                                        />
                                        Мята
                                        <span className="make__upsale">(+50 ₽)</span>
                                    </label>

                                    <label className="make__label checkbox">
                                        <input
                                            className="checkbox__input"
                                            type="checkbox"
                                            name="topping"
                                            value="Лед"
                                            checked={formData.toppings.includes("Лед")}
                                            onChange={handleToppingChange}
                                        />
                                        Лед
                                        <span className="make__upsale">(+10 ₽)</span>
                                    </label>
                                </fieldset>

                                <fieldset className="make__fieldset make__fieldset_cup">
                                    <legend className="make__legend">Стакан:</legend>
                                    <label className="make__label radio">
                                        <input
                                            className="radio__input"
                                            type="radio"
                                            name="cup"
                                            value="Биоразлагаемый"
                                            checked={formData.cup === "Биоразлагаемый"}
                                            onChange={handleCupChange}
                                        />
                                        Биоразлагаемый
                                        <span className="make__upsale">(+20 ₽)</span>
                                    </label>

                                    <label className="make__label radio">
                                        <input
                                            className="radio__input"
                                            type="radio"
                                            name="cup"
                                            value="Пластиковый"
                                            checked={formData.cup === "Пластиковый"}
                                            onChange={handleCupChange}
                                        />
                                        Пластиковый
                                        <span className="make__upsale">(+0 ₽)</span>
                                    </label>
                                </fieldset>
                            </div>

                            <div className="make__footer">
                                <button className="btn make__add-btn" type="submit">Добавить</button>

                                <div className="make__total">
                                    <input className="make__input make__input_price" type="hidden"
                                        name="price" value={totalPrice} />
                                    <p className="make__total-price text-red">{totalPrice}₽</p>
                                    <input className="make__input make__input_size" type="hidden"
                                        name="size" value={baseSize} />
                                    <p className="make__total-size">{baseSize}мл</p>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </>
    )
})

export default Modal_make;
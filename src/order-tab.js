import './order-tab.css';

const handleSubmit = (event) => {
   event.preventDefault();
   const orderButton = document.querySelector('#place-order-btn');
   orderButton.textContent = 'Order Placed!';
   setTimeout(() => {
       orderButton.textContent = 'Place Order';
   }, 2000);
}

export default function createOrderTab(container) {
    console.log('Order Tab')

    const orderPage = document.createElement('div');
    orderPage.classList.add('order-page');

    const form = document.createElement('form');
    form.classList.add('form');
    const fieldSet = document.createElement('field-set');
    fieldSet.id = 'field-set';
    const legend = document.createElement('legend');
    legend.textContent = 'Your Order';
    fieldSet.appendChild(legend);

    const nameRow = document.createElement('div');
    nameRow.classList.add('form-row');
    let label = document.createElement('label');
    label.classList.add('label');
    label.for = 'name';
    label.textContent = 'Name';
    let input = document.createElement('input');
    input.classList.add('input');
    input.id = 'name';
    input.required;
    input.maxLength = 12;
    label.appendChild(input);
    nameRow.appendChild(label);

    const dishRow = document.createElement('div');
    dishRow.classList.add('form-row');
    label = document.createElement('label');
    label.classList.add('label');
    label.for = 'dish';
    label.textContent = 'Dish';
    input = document.createElement('input');
    input.classList.add('input');
    input.id = 'dish';
    input.required;
    input.maxLength = 12;
    label.appendChild(input);
    dishRow.appendChild(label);

    const servingRow = document.createElement('div');
    servingRow.classList.add('form-row');
    label = document.createElement('label');
    label.classList.add('label');
    label.for = 'serving';
    label.textContent = 'Serving';
    let select = document.createElement('select');
    select.classList.add('input');
    select.id = 'serving';
    let option = document.createElement('option');
    option.textContent = 'One';
    option.value = '1';
    option.defaultSelected;
    select.appendChild(option);
    option = document.createElement('option');
    option.textContent = 'Two';
    option.value = '2';
    select.appendChild(option);
    option = document.createElement('option');
    option.textContent = 'Three';
    option.value = '3';
    select.appendChild(option);
    label.appendChild(select);
    servingRow.appendChild(label);

    const paymentRow = document.createElement('div');
    paymentRow.classList.add('form-row');
    label = document.createElement('label');
    label.classList.add('label');
    label.for = 'payment';
    label.textContent = 'Payment';
    select = document.createElement('select');
    select.classList.add('input');
    select.id = 'payment';
    select.disabled;
    option = document.createElement('option');
    option.textContent = 'Cash On Delivery';
    option.value = 'cod';
    option.defaultSelected;
    select.appendChild(option);
    option = document.createElement('option');
    option.textContent = 'Bank Transfer';
    option.value = 'online';
    select.appendChild(option);
    label.appendChild(select);
    paymentRow.appendChild(label);

    const addressRow = document.createElement('div');
    addressRow.classList.add('form-row');
    label = document.createElement('label');
    label.classList.add('label');
    label.for = 'address';
    label.textContent = 'Address';
    input = document.createElement('input');
    input.classList.add('input');
    input.id = 'address';
    input.required;
    input.maxLength = 36;
    label.appendChild(input);
    addressRow.appendChild(label);

    const orderButton = document.createElement('button');
    orderButton.id = 'place-order-btn';
    orderButton.type = 'submit';
    orderButton.textContent = 'Place Order';
    orderButton.onclick = handleSubmit;

    form.append(fieldSet, nameRow, dishRow, servingRow, paymentRow, addressRow, orderButton);

    orderPage.appendChild(form);

    container.appendChild(orderPage);
}
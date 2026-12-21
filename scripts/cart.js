// Carrito de compras con expiración
let cart = [];
let cartExpirationTimer = null;

// Cargar carrito con verificación de expiración
function loadCartWithExpiration() {
    const cartData = localStorage.getItem('cart');
    const cartTimestamp = localStorage.getItem('cartTimestamp');
    
    if (cartData && cartTimestamp) {
        const now = new Date().getTime();
        const expirationTime = 20 * 60 * 1000; // 20 minutos en milisegundos
        
        if (now - parseInt(cartTimestamp) < expirationTime) {
            cart = JSON.parse(cartData);
            startCartExpirationTimer(expirationTime - (now - parseInt(cartTimestamp)));
            updateCart(); // Actualizar la vista del carrito al cargar
            return true;
        } else {
            clearCart();
        }
    }
    return false;
}

// Guardar carrito con timestamp
function saveCartWithTimestamp() {
    if (cart.length > 0) {
        localStorage.setItem('cart', JSON.stringify(cart));
        localStorage.setItem('cartTimestamp', new Date().getTime().toString());
        startCartExpirationTimer(20 * 60 * 1000); // 20 minutos
    } else {
        localStorage.removeItem('cart');
        localStorage.removeItem('cartTimestamp');
        if (cartExpirationTimer) clearTimeout(cartExpirationTimer);
    }
}

// Iniciar temporizador de expiración
function startCartExpirationTimer(duration) {
    if (cartExpirationTimer) clearTimeout(cartExpirationTimer);
    cartExpirationTimer = setTimeout(clearCart, duration);
}

// Limpiar carrito completamente
function clearCart() {
    cart = [];
    localStorage.removeItem('cart');
    localStorage.removeItem('cartTimestamp');
    if (cartExpirationTimer) clearTimeout(cartExpirationTimer);
    updateCart();
}

// Actualizar contador del carrito
function updateCartCount() {
    const itemCount = cart.reduce((total, item) => total + item.quantity, 0);
    if (cartElements.count) {
        cartElements.count.textContent = itemCount;
    }
    // Actualizar aria-label del botón flotante para lectores de pantalla
    if (cartElements.btn) {
        cartElements.btn.setAttribute('aria-label',
            `Open cart, ${itemCount} item${itemCount !== 1 ? 's' : ''}`);
    }
}

// Elementos del DOM
const cartElements = {
    btn: document.getElementById('cart-btn'),
    modal: document.getElementById('cart-modal'),
    overlay: document.getElementById('cart-overlay'),
    items: document.getElementById('cart-items'),
    total: document.getElementById('cart-total'),
    count: document.getElementById('cart-count'),
    close: document.getElementById('close-cart'),
    close2: document.getElementById('close-cart-2'),
    closeBtn: document.getElementById('close-cart-btn'),
    checkout: document.getElementById('checkout'),
    backToCart: document.getElementById('back-to-cart'),
    cancelOrder: document.getElementById('cancel-order'),
    submitOrder: document.getElementById('submit-order'),
    form: document.getElementById('order-form'),
    orderType: document.getElementById('order-type'),
    pickupFields: document.getElementById('pickup-fields'),
    dineInFields: document.getElementById('dinein-fields'),
    dineInArea: document.getElementById('dinein-area'),
    locationGroup: document.getElementById('location-group'),
    locationSelect: document.getElementById('location-selection'),
    reservationArea: document.getElementById('reservation-area'),
    reservationLocationGroup: document.getElementById('reservation-location-group'),
    reservationLocationSelect: document.getElementById('reservation-location-selection'),
    reservationDate: document.getElementById('reservation-date'),
    reservationTime: document.getElementById('reservation-time'),
    reservationPeople: document.getElementById('reservation-people'),
    reservationOverlay: document.getElementById('reservation-overlay'),
    reservationModal: document.getElementById('reservation-modal'),
    reservationForm: document.getElementById('reservation-form'),
    makeReservationBtn: document.getElementById('make-reservation-btn'),
    closeReservation: document.getElementById('close-reservation'),
    cancelReservation: document.getElementById('cancel-reservation'),
    submitReservation: document.getElementById('submit-reservation'),
    orderNotes: document.getElementById('order-notes'),
    step1: document.getElementById('cart-step-1'),
    step2: document.getElementById('cart-step-2'),
    reservationStep: document.getElementById('reservation-step'),
    optionModal: document.getElementById('option-modal'),
    optionOverlay: document.getElementById('option-overlay'),
    optionTitle: document.getElementById('option-modal-title'),
    optionClose: document.getElementById('close-option'),
    optionCancel: document.getElementById('cancel-option'),
    optionSubmit: document.getElementById('submit-option'),
    optionForm: document.getElementById('option-form'),
    optionName: document.getElementById('option-product-name'),
    optionPrice: document.getElementById('option-product-price'),
    optionSelect: document.getElementById('protein-option'),
    optionQuantityInput: document.getElementById('option-quantity-input'),
    optionMinusBtn: document.getElementById('option-minus'),
    optionPlusBtn: document.getElementById('option-plus'),
    close3: document.getElementById('close-cart-3'),
    step3: document.getElementById('cart-step-3'),
    confirmOrderSent: document.getElementById('confirm-order-sent'),
    confirmOrderRetry: document.getElementById('confirm-order-retry')
};

// Inicializar carrito
function initCart() {
    loadCartWithExpiration();
    setupCartEvents();
    setupReservationModal();
    setupOrderTypeToggle();
    setupDineInAreaToggle();
    setupReservationDateListeners();
    setupReservationAreaToggle();
    updateCartCount();

    // Ocultar campos de ubicación y secciones al cargar
    hideAllDynamicFields();

    // Asignar fecha mínima para reservas
    setReservationDateMin();
    populateReservationTimes();

    // Mostrar siempre el paso 1 al abrir el carrito
    cartElements.step1.classList.add('active');
    cartElements.step2.classList.remove('active');
    if (cartElements.step3) cartElements.step3.classList.remove('active');

    // Cargar datos del cliente autocompletados
    if (cartElements.form) {
        const storedName = localStorage.getItem('customerName');
        const storedPhone = localStorage.getItem('customerPhone');
        if (storedName && cartElements.form['customer-name']) {
            cartElements.form['customer-name'].value = storedName;
        }
        if (storedPhone && cartElements.form['customer-phone']) {
            cartElements.form['customer-phone'].value = storedPhone;
        }
    }

    // Configurar tecla Escape para cerrar modales
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            const cartModal = cartElements.modal;
            const reservModal = cartElements.reservationModal;
            const optModal = cartElements.optionModal;
            if (cartModal && cartModal.classList.contains('active')) {
                hideCart();
            } else if (reservModal && reservModal.classList.contains('active')) {
                hideReservationModal();
            } else if (optModal && optModal.classList.contains('active')) {
                hideOptionModal();
            }
        }
    });
    setupOptionModalEvents();
}

function hideAllDynamicFields() {
    if (cartElements.pickupFields) {
        cartElements.pickupFields.classList.remove('active');
        cartElements.pickupFields.style.display = 'none';
    }
    if (cartElements.dineInFields) {
        cartElements.dineInFields.classList.remove('active');
        cartElements.dineInFields.style.display = 'none';
    }
    if (cartElements.locationGroup) {
        cartElements.locationGroup.style.display = 'none';
    }
    if (cartElements.locationSelect) {
        cartElements.locationSelect.innerHTML = '<option value="">Select</option>';
    }
    if (cartElements.reservationLocationGroup) {
        cartElements.reservationLocationGroup.style.display = 'none';
    }
    if (cartElements.reservationLocationSelect) {
        cartElements.reservationLocationSelect.innerHTML = '<option value="">Select</option>';
    }
}

// Configurar eventos de tipo de pedido
function setupOrderTypeToggle() {
    if (cartElements.orderType) {
        cartElements.orderType.addEventListener('change', function() {
            const orderType = this.value;
            hideAllDynamicFields();

            if (orderType === 'takeaway') {
                cartElements.pickupFields.classList.add('active');
                cartElements.pickupFields.style.display = 'block';
                announceToScreenReader('Takeaway selected. Please choose your estimated pick up time.');
                // Mover foco al primer campo visible
                setTimeout(() => {
                    const firstField = cartElements.pickupFields.querySelector('select');
                    if (firstField) firstField.focus();
                }, 100);
            } else if (orderType === 'dinein') {
                cartElements.dineInFields.classList.add('active');
                cartElements.dineInFields.style.display = 'block';
                announceToScreenReader('Dine In selected. Please choose your dining area.');
                // Mover foco al primer campo visible
                setTimeout(() => {
                    const firstField = cartElements.dineInFields.querySelector('select');
                    if (firstField) firstField.focus();
                }, 100);
            }
        });
    }
}

// Configurar selección de área para comer en el local
function setupDineInAreaToggle() {
    if (cartElements.dineInArea) {
        cartElements.dineInArea.addEventListener('change', function() {
            const area = this.value;

            if (!cartElements.locationGroup || !cartElements.locationSelect) return;

            cartElements.locationSelect.innerHTML = '<option value="">Select</option>';

            let count = 0;
            if (area === 'table') count = 12;
            else if (area === 'bar') count = 5;
            else if (area === 'outside') count = 3;

            if (count > 0) {
                for (let i = 1; i <= count; i++) {
                    const label = `${area.charAt(0).toUpperCase() + area.slice(1)} ${i}`;
                    const option = document.createElement('option');
                    option.value = label;
                    option.textContent = label;
                    cartElements.locationSelect.appendChild(option);
                }
                cartElements.locationGroup.style.display = 'block';

                // Anunciar al lector que apareció el selector de ubicación
                const areaLabel = area.charAt(0).toUpperCase() + area.slice(1);
                announceToScreenReader(`${areaLabel} selected. Please choose your specific location from ${count} available options.`);

                // Mover foco al selector de ubicación
                setTimeout(() => {
                    if (cartElements.locationSelect) {
                        cartElements.locationSelect.focus();
                    }
                }, 100);
            } else {
                cartElements.locationGroup.style.display = 'none';
            }
        });
    }
}

function setupReservationAreaToggle() {
    if (cartElements.reservationArea) {
        cartElements.reservationArea.addEventListener('change', function() {
            const area = this.value;

            if (!cartElements.reservationLocationGroup || !cartElements.reservationLocationSelect) return;

            cartElements.reservationLocationSelect.innerHTML = '<option value="">Select</option>';

            let count = 0;
            if (area === 'table') count = 12;
            else if (area === 'bar') count = 5;
            else if (area === 'outside') count = 3;

            if (count > 0) {
                for (let i = 1; i <= count; i++) {
                    const label = `${area.charAt(0).toUpperCase() + area.slice(1)} ${i}`;
                    const option = document.createElement('option');
                    option.value = label;
                    option.textContent = label;
                    cartElements.reservationLocationSelect.appendChild(option);
                }
                cartElements.reservationLocationGroup.style.display = 'block';

                // Anunciar al lector que apareció un nuevo campo
                const areaLabel = area.charAt(0).toUpperCase() + area.slice(1);
                announceToScreenReader(`${areaLabel} selected. Please choose a specific location from ${count} available options.`);

                // Mover foco al nuevo select de ubicación
                setTimeout(() => {
                    if (cartElements.reservationLocationSelect) {
                        cartElements.reservationLocationSelect.focus();
                    }
                }, 100);
            } else {
                cartElements.reservationLocationGroup.style.display = 'none';
            }
        });
    }
}

function setupReservationDateListeners() {
    if (cartElements.reservationDate) {
        cartElements.reservationDate.addEventListener('change', function() {
            populateReservationTimes();
        });
    }
}

function setReservationDateMin() {
    if (!cartElements.reservationDate) return;
    const dateString = new Date().toLocaleDateString('sv-SE', { timeZone: 'America/Los_Angeles' });
    cartElements.reservationDate.min = dateString;
}

function populateReservationTimes() {
    if (!cartElements.reservationTime || !cartElements.reservationDate) return;

    const selectedDateValue = cartElements.reservationDate.value;
    cartElements.reservationTime.innerHTML = '<option value="">Select</option>';

    const selectedDate = selectedDateValue ? new Date(selectedDateValue + 'T00:00:00') : null;
    const schedule = getRestaurantSchedule(selectedDate);

    if (!schedule) {
        if (selectedDateValue) {
            const option = document.createElement('option');
            option.value = '';
            option.textContent = 'Restaurant is closed on this day';
            cartElements.reservationTime.appendChild(option);
            // Anunciar al lector que el restaurante está cerrado ese día
            announceToScreenReader('The restaurant is closed on the selected day. Please choose a different date.');
        }
        return;
    }

    const slots = getTimeSlots(schedule.open, schedule.close, selectedDate);
    if (slots.length === 0) {
        const option = document.createElement('option');
        option.value = '';
        option.textContent = 'No available times for this date';
        cartElements.reservationTime.appendChild(option);
        // Anunciar que no hay horas disponibles
        announceToScreenReader('No available time slots for the selected date. Please choose another date.');
        return;
    }

    slots.forEach(slot => {
        const option = document.createElement('option');
        option.value = slot;
        option.textContent = slot;
        cartElements.reservationTime.appendChild(option);
    });

    // Anunciar cuántos horarios están disponibles
    announceToScreenReader(`${slots.length} time slots available. Please select your preferred time.`);
}

function getRestaurantSchedule(date) {
    if (!date || isNaN(date.getTime())) return null;

    const day = date.getDay();
    const schedule = {
        0: { open: 9, close: 18 }, // Sunday
        1: null, // Monday closed
        2: { open: 11, close: 20 }, // Tuesday
        3: { open: 11, close: 20 }, // Wednesday
        4: { open: 11, close: 20 }, // Thursday
        5: { open: 11, close: 20 }, // Friday
        6: { open: 9, close: 20 } // Saturday
    };

    return schedule[day] || null;
}

function getTimeSlots(openHour, closeHour, selectedDate) {
    const slots = [];
    const date = selectedDate ? new Date(selectedDate) : null;
    const now = new Date(new Date().toLocaleString("en-US", { timeZone: "America/Los_Angeles" }));

    let currentHour = openHour;
    let currentMinute = 0;

    while (currentHour < closeHour) {
        const slot = formatTimeSlot(currentHour, currentMinute);
        if (date && isSameDate(date, now)) {
            const slotTime = new Date(date);
            slotTime.setHours(currentHour, currentMinute, 0, 0);
            const minAllowed = new Date(now.getTime() + 30 * 60000);
            if (slotTime >= minAllowed) {
                slots.push(slot);
            }
        } else {
            slots.push(slot);
        }

        currentMinute += 30;
        if (currentMinute >= 60) {
            currentMinute = 0;
            currentHour++;
        }
    }

    return slots;
}

function formatTimeSlot(hour, minute) {
    const h = hour.toString().padStart(2, '0');
    const m = minute.toString().padStart(2, '0');
    return `${h}:${m}`;
}

function isSameDate(a, b) {
    return a && b && a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
}
    let eventsConfigured = false;

    function setupCartEvents() {
        if (eventsConfigured) return; // Evitar duplicación
        eventsConfigured = true;

        if (cartElements.btn) cartElements.btn.addEventListener('click', showCart);
        if (cartElements.close) cartElements.close.addEventListener('click', hideCart);
        if (cartElements.close2) cartElements.close2.addEventListener('click', hideCart);
        if (cartElements.closeBtn) cartElements.closeBtn.addEventListener('click', hideCart);
        if (cartElements.overlay) cartElements.overlay.addEventListener('click', hideCart);
        if (cartElements.checkout) cartElements.checkout.addEventListener('click', goToCheckout);
        if (cartElements.backToCart) cartElements.backToCart.addEventListener('click', backToCart);
        if (cartElements.cancelOrder) cartElements.cancelOrder.addEventListener('click', backToCart);
        if (cartElements.submitOrder) cartElements.submitOrder.addEventListener('click', submitOrder);
        if (cartElements.close3) cartElements.close3.addEventListener('click', hideCart);
        if (cartElements.confirmOrderSent) cartElements.confirmOrderSent.addEventListener('click', confirmOrderSentAction);
        if (cartElements.confirmOrderRetry) cartElements.confirmOrderRetry.addEventListener('click', confirmOrderRetryAction);

        document.addEventListener('productAddedToCart', (e) => {
            console.log('Evento productAddedToCart disparado:', e.detail);
            addToCart(e.detail.product, e.detail.quantity);
        });
    }

function setupReservationModal() {
    if (cartElements.makeReservationBtn) {
        cartElements.makeReservationBtn.addEventListener('click', function(e) {
            e.preventDefault();
            showReservationModal();
        });
    }
    if (cartElements.closeReservation) cartElements.closeReservation.addEventListener('click', hideReservationModal);
    if (cartElements.reservationOverlay) cartElements.reservationOverlay.addEventListener('click', hideReservationModal);
    if (cartElements.cancelReservation) cartElements.cancelReservation.addEventListener('click', hideReservationModal);
    if (cartElements.submitReservation) cartElements.submitReservation.addEventListener('click', submitReservation);
}

let _reservationOpenedFrom = null;

function showReservationModal() {
    if (!cartElements.reservationModal || !cartElements.reservationOverlay) return;
    _reservationOpenedFrom = document.activeElement;

    if (cartElements.reservationForm) {
        cartElements.reservationForm.reset();
    }
    if (cartElements.reservationLocationGroup) {
        cartElements.reservationLocationGroup.style.display = 'none';
    }
    setReservationDateMin();
    populateReservationTimes();

    if (cartElements.reservationStep) {
        cartElements.reservationStep.classList.add('active');
    }

    cartElements.reservationModal.classList.add('active');
    cartElements.reservationModal.setAttribute('aria-hidden', 'false');
    cartElements.reservationOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';

    // Mover foco al TÍTULO del modal para que el lector anuncie el nombre del diálogo
    const reservationTitle = document.getElementById('reservation-modal-title');
    if (reservationTitle) {
        reservationTitle.focus({ preventScroll: true });
    } else {
        const firstFocusable = getFirstFocusable(cartElements.reservationModal);
        if (firstFocusable) firstFocusable.focus();
    }

    // Activar focus trap
    cartElements.reservationModal.addEventListener('keydown', focusTrapReservation);
}

function hideReservationModal() {
    if (!cartElements.reservationModal || !cartElements.reservationOverlay) return;

    if (cartElements.reservationStep) {
        cartElements.reservationStep.classList.remove('active');
    }
    cartElements.reservationModal.classList.remove('active');
    cartElements.reservationModal.setAttribute('aria-hidden', 'true');
    cartElements.reservationOverlay.classList.remove('active');
    document.body.style.overflow = '';

    // Quitar focus trap
    cartElements.reservationModal.removeEventListener('keydown', focusTrapReservation);

    // Devolver foco al botón que abrió el modal
    if (_reservationOpenedFrom) {
        _reservationOpenedFrom.focus();
        _reservationOpenedFrom = null;
    }
}

function validateReservationForm() {
    const form = cartElements.reservationForm;
    if (!form) return false;

    let isValid = true;
    document.querySelectorAll('.form-group').forEach(group => {
        group.classList.remove('invalid');
        // Limpiar mensaje visual
        const errorMsg = group.querySelector('.error-message');
        if (errorMsg) errorMsg.remove();
        // Limpiar mensaje ARIA para lectores de pantalla
        const ariaError = group.querySelector('[role="alert"]');
        if (ariaError) ariaError.textContent = '';
    });

    if (!form['reservation-date'].value) {
        markFieldInvalid(form['reservation-date'], 'Please select reservation date');
        isValid = false;
    } else {
        const selectedDate = new Date(form['reservation-date'].value + 'T00:00:00');
        if (!getRestaurantSchedule(selectedDate)) {
            markFieldInvalid(form['reservation-date'], 'The restaurant is closed on this day');
            isValid = false;
        }
    }

    if (!form['reservation-time'].value) {
        markFieldInvalid(form['reservation-time'], 'Please select reservation time');
        isValid = false;
    }

    if (!form['reservation-area'].value) {
        markFieldInvalid(form['reservation-area'], 'Please select reservation area');
        isValid = false;
    } else if (!form['reservation-location-selection'].value) {
        markFieldInvalid(form['reservation-location-selection'], 'Please select reservation location');
        isValid = false;
    }

    if (!form['reservation-people'].value) {
        markFieldInvalid(form['reservation-people'], 'Please select number of people');
        isValid = false;
    }

    if (!isValid) {
        const firstError = document.querySelector('.invalid');
        if (firstError) {
            firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    }

    return isValid;
}

function submitReservation() {
    const form = cartElements.reservationForm;
    if (!form) return;

    if (!validateReservationForm()) {
        return;
    }

    const reservationDate = form['reservation-date'].value;
    const reservationTime = form['reservation-time'].value;
    const reservationArea = form['reservation-area'].value;
    const reservationLocation = form['reservation-location-selection'].value;
    const reservationPeople = form['reservation-people'].value;
    const areaLabel = reservationArea.charAt(0).toUpperCase() + reservationArea.slice(1);

    let message = `Hello Huanchaco! I would like to make a reservation:\n\n`;
    message += `📅 *Date:* ${reservationDate}\n`;
    message += `⏰ *Time:* ${reservationTime}\n`;
    message += `👥 *People:* ${reservationPeople}\n`;
    message += `🏷️ *Area:* ${areaLabel}\n`;
    message += `📍 *Location:* ${reservationLocation}\n`;
    message += `\nPlease confirm this reservation. Thank you!`;

    const whatsappUrl = `https://wa.me/19255051486?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');

    hideReservationModal();
    showNotification('Reservation request sent via WhatsApp', 'success');
    if (cartElements.reservationForm) cartElements.reservationForm.reset();
}

// =====================================================
// MODAL DE OPCIONES DE PRODUCTO (Protein Selection)
// =====================================================
let _currentOptionProduct = null;
let _optionOpenedFrom = null;

function setupOptionModalEvents() {
    if (cartElements.optionClose) cartElements.optionClose.addEventListener('click', hideOptionModal);
    if (cartElements.optionOverlay) cartElements.optionOverlay.addEventListener('click', hideOptionModal);
    if (cartElements.optionCancel) cartElements.optionCancel.addEventListener('click', hideOptionModal);
    if (cartElements.optionSubmit) cartElements.optionSubmit.addEventListener('click', submitOptionProduct);

    if (cartElements.optionMinusBtn) {
        cartElements.optionMinusBtn.addEventListener('click', function() {
            if (!cartElements.optionQuantityInput) return;
            let val = parseInt(cartElements.optionQuantityInput.value) || 1;
            val = Math.max(1, val - 1);
            cartElements.optionQuantityInput.value = val;
            announceToScreenReader(`Quantity: ${val}`);
        });
    }

    if (cartElements.optionPlusBtn) {
        cartElements.optionPlusBtn.addEventListener('click', function() {
            if (!cartElements.optionQuantityInput) return;
            let val = parseInt(cartElements.optionQuantityInput.value) || 1;
            val = val + 1;
            cartElements.optionQuantityInput.value = val;
            announceToScreenReader(`Quantity: ${val}`);
        });
    }
}

function showOptionModal(product, initialQuantity = 1) {
    if (!cartElements.optionModal || !cartElements.optionOverlay) return;
    _currentOptionProduct = product;
    _optionOpenedFrom = document.activeElement;

    // Limpiar validaciones previas
    document.querySelectorAll('.form-group').forEach(group => {
        group.classList.remove('invalid');
        const errorMsg = group.querySelector('.error-message');
        if (errorMsg) errorMsg.remove();
        const ariaError = group.querySelector('[role="alert"]');
        if (ariaError) ariaError.textContent = '';
    });

    if (cartElements.optionName) cartElements.optionName.textContent = product.name;
    if (cartElements.optionPrice) cartElements.optionPrice.textContent = `$ ${product.price.toFixed(2)}`;
    if (cartElements.optionQuantityInput) cartElements.optionQuantityInput.value = initialQuantity;

    // Poblar dropdown de opciones
    if (cartElements.optionSelect) {
        cartElements.optionSelect.innerHTML = '<option value="">Select an option</option>';
        if (product.options && Array.isArray(product.options)) {
            product.options.forEach(opt => {
                const option = document.createElement('option');
                option.value = opt;
                option.textContent = opt;
                cartElements.optionSelect.appendChild(option);
            });
        }
    }

    const optionStep = document.getElementById('option-step');
    if (optionStep) optionStep.classList.add('active');

    cartElements.optionModal.classList.add('active');
    cartElements.optionModal.setAttribute('aria-hidden', 'false');
    cartElements.optionOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';

    // Mover foco al título del modal
    if (cartElements.optionTitle) {
        cartElements.optionTitle.focus({ preventScroll: true });
    }

    // Activar focus trap
    cartElements.optionModal.addEventListener('keydown', focusTrapOption);
}

function hideOptionModal() {
    if (!cartElements.optionModal || !cartElements.optionOverlay) return;
    cartElements.optionModal.classList.remove('active');
    cartElements.optionModal.setAttribute('aria-hidden', 'true');
    cartElements.optionOverlay.classList.remove('active');
    document.body.style.overflow = '';

    cartElements.optionModal.removeEventListener('keydown', focusTrapOption);

    if (_optionOpenedFrom) {
        _optionOpenedFrom.focus();
        _optionOpenedFrom = null;
    }
}

function submitOptionProduct() {
    if (!_currentOptionProduct) return;
    const selectedOption = cartElements.optionSelect ? cartElements.optionSelect.value : '';

    if (!selectedOption) {
        if (cartElements.optionSelect) {
            markFieldInvalid(cartElements.optionSelect, 'Please select an option');
        }
        return;
    }

    const quantity = cartElements.optionQuantityInput ? (parseInt(cartElements.optionQuantityInput.value) || 1) : 1;

    // Crear producto personalizado con la opción elegida
    const customizedProduct = {
        ..._currentOptionProduct,
        name: `${_currentOptionProduct.name} (${selectedOption})`
    };

    hideOptionModal();

    const event = new CustomEvent('productAddedToCart', {
        detail: { product: customizedProduct, quantity }
    });
    document.dispatchEvent(event);
}

function focusTrapOption(e) {
    if (e.key !== 'Tab') return;
    const focusable = getFocusableElements(cartElements.optionModal);
    if (focusable.length === 0) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (e.shiftKey) {
        if (document.activeElement === first) {
            e.preventDefault();
            last.focus();
        }
    } else {
        if (document.activeElement === last) {
            e.preventDefault();
            first.focus();
        }
    }
}

// Hacer showOptionModal accesible globalmente
window.showOptionModal = showOptionModal;


// Mostrar notificación - totalmente accesible para lectores de pantalla
function showNotification(message, type = 'success') {
    const liveRegion = document.getElementById('aria-live-region');

    if (type === 'error') {
        // Errores: anuncio INMEDIATO (interrumpe al lector de pantalla)
        if (liveRegion) {
            liveRegion.setAttribute('aria-live', 'assertive');
            liveRegion.textContent = '';
            setTimeout(() => { liveRegion.textContent = message; }, 50);
        }
    } else {
        // Éxito / Info: anuncio cuando el lector no está ocupado
        if (liveRegion) {
            liveRegion.setAttribute('aria-live', 'polite');
            liveRegion.textContent = '';
            setTimeout(() => { liveRegion.textContent = message; }, 50);
        }
    }

    // Burbuja visual que aparece en pantalla (oculta para lectores para evitar doble anuncio)
    const notification = document.createElement('div');
    notification.className = `notification ${type} show`;
    notification.setAttribute('aria-hidden', 'true');
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check' : type === 'error' ? 'times' : 'info'}" aria-hidden="true"></i>
        <span>${message}</span>
    `;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            notification.remove();
            // Restaurar modo polite en la región global
            if (liveRegion) liveRegion.setAttribute('aria-live', 'polite');
        }, 500);
    }, 2000);
}

// Mostrar/ocultar carrito
let _cartOpenedFrom = null; // Guardar elemento que abrió el modal

function showCart(e) {
    if (e) e.preventDefault();
    _cartOpenedFrom = document.activeElement;

    // Siempre refrescar el contenido del carrito al abrir
    updateCart();

    cartElements.modal.classList.add('active');
    cartElements.overlay.classList.add('active');
    cartElements.modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    // Mostrar siempre el paso 1 al abrir el carrito
    cartElements.step1.classList.add('active');
    cartElements.step2.classList.remove('active');
    if (cartElements.step3) cartElements.step3.classList.remove('active');

    // Mover foco al TÍTULO del modal para que el lector anuncie el nombre del diálogo
    const cartTitle = document.getElementById('cart-modal-title');
    if (cartTitle) {
        cartTitle.focus({ preventScroll: true });
    } else {
        const firstFocusable = getFirstFocusable(cartElements.modal);
        if (firstFocusable) firstFocusable.focus();
    }

    // Activar focus trap
    cartElements.modal.addEventListener('keydown', focusTrapCart);
}

function hideCart() {
    cartElements.modal.classList.remove('active');
    cartElements.overlay.classList.remove('active');
    cartElements.modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';

    // Quitar focus trap
    cartElements.modal.removeEventListener('keydown', focusTrapCart);

    // Devolver foco al botón que abrió el modal
    if (_cartOpenedFrom) {
        _cartOpenedFrom.focus();
        _cartOpenedFrom = null;
    }
}

// Ir al formulario de checkout
function goToCheckout() {
    if (cart.length === 0) {
        // Cart is empty - the empty state is already visible inside the cart, just return silently
        return;
    }

    cartElements.step1.classList.remove('active');
    cartElements.step2.classList.add('active');

    // Mover foco al título del formulario para que el lector lo anuncie una vez
    const orderTitle = document.getElementById('order-form-title');
    if (orderTitle) {
        orderTitle.focus({ preventScroll: true });
    }
}

// Volver al carrito desde el formulario
function backToCart() {
    cartElements.step2.classList.remove('active');
    cartElements.step1.classList.add('active');

    // Mover foco al título del carrito para que el lector lo anuncie una vez
    const cartTitle = document.getElementById('cart-modal-title');
    if (cartTitle) {
        cartTitle.focus({ preventScroll: true });
    }
}

// Actualizar vista del carrito
function updateCart() {
    if (!cartElements.items) return;

    cartElements.items.innerHTML = '';

    if (cart.length === 0) {
        const emptyMsg = document.createElement('div');
        emptyMsg.className = 'empty-cart';
        emptyMsg.innerHTML = `
            <div class="empty-cart-icon">
                <i class="fas fa-shopping-bag" aria-hidden="true"></i>
            </div>
            <p class="empty-cart-title">Your cart is empty</p>
            <p class="empty-cart-subtitle">Browse our menu and add your favorite Peruvian dishes!</p>
        `;
        cartElements.items.appendChild(emptyMsg);
        if (cartElements.total) cartElements.total.textContent = '$0.00';
        updateCartCount();
        saveCartWithTimestamp();
        return;
    }

    let total = 0;
    let itemCount = 0;

    cart.forEach(item => {
        const itemTotal = item.product.price * item.quantity;
        total += itemTotal;
        itemCount += item.quantity;

        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.setAttribute('role', 'listitem');
        cartItem.innerHTML = `
            <div class="cart-item-info">
                <h4>${item.product.name}</h4>
                <p>$${item.product.price.toFixed(2)} each</p>
            </div>
            <div class="cart-item-actions">
                <div class="quantity-control" role="group" aria-label="Quantity for ${item.product.name}">
                    <button class="quantity-btn minus" data-name="${item.product.name}"
                            aria-label="Decrease quantity of ${item.product.name}">
                        <span aria-hidden="true">-</span>
                    </button>
                    <input type="number" class="quantity-input" value="${item.quantity}" min="1" data-name="${item.product.name}"
                           aria-label="Quantity of ${item.product.name}">
                    <button class="quantity-btn plus" data-name="${item.product.name}"
                            aria-label="Increase quantity of ${item.product.name}">
                        <span aria-hidden="true">+</span>
                    </button>
                </div>
                <button class="remove-item" data-name="${item.product.name}"
                        aria-label="Remove ${item.product.name} from cart">
                    <i class="fas fa-trash" aria-hidden="true"></i>
                </button>
            </div>
        `;
        cartElements.items.appendChild(cartItem);
    });

    if (cartElements.total) cartElements.total.textContent = `$${total.toFixed(2)}`;
    updateCartCount();
    saveCartWithTimestamp();
    setupCartItemEvents();
}

// Configurar eventos de items del carrito
function setupCartItemEvents() {
    document.querySelectorAll('.cart-item .quantity-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const name = this.dataset.name;
            const input = this.parentElement.querySelector('.quantity-input');
            let quantity = parseInt(input.value);

            if (this.classList.contains('minus')) {
                quantity = Math.max(1, quantity - 1);
            } else {
                quantity++;
            }

            input.value = quantity;
            updateCartItem(name, quantity);
        });
    });

    document.querySelectorAll('.cart-item .quantity-input').forEach(input => {
        input.addEventListener('change', function() {
            const name = this.dataset.name;
            const newQuantity = Math.max(1, parseInt(this.value) || 1);
            this.value = newQuantity; // Asegurar que el valor sea válido
            updateCartItem(name, newQuantity);
        });
    });

    document.querySelectorAll('.remove-item').forEach(btn => {
        btn.addEventListener('click', function() {
            removeFromCart(this.dataset.name);
        });
    });
}

// Funciones del carrito
function addToCart(product, quantity = 1) {
    const existingItem = cart.find(item => item.product.name === product.name);

    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({ product, quantity });
    }

    updateCart();
    showNotification(`${product.name} added to cart (${quantity})`, 'success');
}

function updateCartItem(name, quantity) {
    const item = cart.find(item => item.product.name === name);
    if (item) {
        item.quantity = quantity;
        updateCart();
        announceToScreenReader(`Quantity for ${item.product.name}: ${quantity}`);
    }
}

function removeFromCart(name) {
    const item = cart.find(item => item.product.name === name);
    const itemName = item ? item.product.name : 'Item';
    cart = cart.filter(item => item.product.name !== name);
    updateCart();
    announceToScreenReader(`Removed ${itemName} from cart`);
}

// Validar formulario
function validateForm() {
    const form = cartElements.form;
    const orderType = cartElements.orderType.value;
    const dineInArea = cartElements.dineInArea ? cartElements.dineInArea.value : '';
    let isValid = true;

    // Limpiar estados previos de validación
    document.querySelectorAll('.form-group').forEach(group => {
        group.classList.remove('invalid');
        // Limpiar mensaje visual
        const errorMsg = group.querySelector('.error-message');
        if (errorMsg) errorMsg.remove();
        // Limpiar mensaje ARIA para lectores de pantalla
        const ariaError = group.querySelector('[role="alert"]');
        if (ariaError) ariaError.textContent = '';
    });

    // Validar campos obligatorios comunes
    if (!form['customer-name'].value.trim()) {
        markFieldInvalid(form['customer-name'], 'Please enter your name');
        isValid = false;
    }

    if (!form['customer-phone'].value.trim()) {
        markFieldInvalid(form['customer-phone'], 'Please enter your phone number');
        isValid = false;
    }

    if (!orderType) {
        markFieldInvalid(form['order-type'], 'Please select order type');
        isValid = false;
    }

    if (orderType === 'takeaway') {
        if (!form['pickup-time'].value) {
            markFieldInvalid(form['pickup-time'], 'Please select estimated pickup time');
            isValid = false;
        }
    } else if (orderType === 'dinein') {
        if (!dineInArea) {
            markFieldInvalid(form['dinein-area'], 'Please select dining area');
            isValid = false;
        } else if (!form['location-selection'].value) {
            markFieldInvalid(form['location-selection'], 'Please select table / bar / outside area');
            isValid = false;
        }
    }

    if (!isValid) {
        const firstError = document.querySelector('.invalid');
        if (firstError) {
            firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    }

    return isValid;
}

// Función auxiliar para marcar campos inválidos
function markFieldInvalid(field, message) {
    const formGroup = field.closest('.form-group');
    formGroup.classList.add('invalid');

    // 1) Mensaje visual (div .error-message)
    const errorMsg = document.createElement('div');
    errorMsg.className = 'error-message';
    errorMsg.textContent = message;
    formGroup.appendChild(errorMsg);

    // 2) Mensaje ARIA: rellenar el span role="alert" vinculado con aria-describedby
    //    para que el lector de pantalla lo anuncie automáticamente
    const ariaErrorSpan = formGroup.querySelector('[role="alert"]');
    if (ariaErrorSpan) {
        ariaErrorSpan.textContent = message;
    }

    // 3) Mover el foco al campo con error para que el lector lo lea
    field.focus();
}

// Enviar pedido
function submitOrder() {
    const form = cartElements.form;
    const orderType = cartElements.orderType.value;

    if (!orderType) {
        showNotification('Please select an order type', 'error');
        return;
    }

    if (cart.length === 0) {
        showNotification('The cart is empty. Add items before checkout.', 'error');
        return;
    }

    if (!validateForm()) {
        return;
    }
    
    // Obtener datos del formulario
    const customerName = form['customer-name'].value.trim();
    const customerPhone = form['customer-phone'].value.trim();
    const paymentMethod = 'Pay at restaurant';

    let deliveryInfo = '';
    const notes = form['order-notes'].value.trim();

    if (orderType === 'takeaway') {
        const pickupTimeSelect = form['pickup-time'];
        const pickupTime = pickupTimeSelect.options[pickupTimeSelect.selectedIndex].text;
        deliveryInfo = `🛍️ *Takeaway / Pick Up*\n` +
                       `⏳ *Estimated Pick Up Time:* ${pickupTime}\n`;
    } else if (orderType === 'dinein') {
        const dineInArea = form['dinein-area'].value;
        const location = form['location-selection'].value;
        const areaLabel = dineInArea.charAt(0).toUpperCase() + dineInArea.slice(1);
        deliveryInfo = `🍽️ *Dine In*\n` +
                       `🏷️ *Area:* ${areaLabel}\n` +
                       `📍 *Location:* ${location}\n`;
    }

    // Build WhatsApp message
    let message = `Hello Huanchaco! I would like to place the following order:\n\n`;
    message += `*CUSTOMER DETAILS*\n`;
    message += `🙍‍♂️ *Name:* ${customerName}\n`;
    message += `📞 *Phone:* ${customerPhone}\n`;
    message += `💳 *Payment Method:* ${paymentMethod}\n\n`;

    message += `*ORDER DETAILS*\n`;
    message += deliveryInfo + '\n';

    if (cart.length > 0) {
        message += `🍽️ *ORDER*\n`;
        cart.forEach(item => {
            message += `- ${item.product.name} (x${item.quantity}): $ ${(item.product.price * item.quantity).toFixed(2)}\n`;
        });
        message += `\n💰 *Total: $${cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0).toFixed(2)}*\n`;
    }

    if (notes) {
        message += `\n📝 *Notes:* ${notes}\n`;
    }

    // Guardar contacto para compras futuras
    localStorage.setItem('customerName', customerName);
    localStorage.setItem('customerPhone', customerPhone);

    message += `\nPlease confirm my order. Thank you!`;
            
    // Abrir WhatsApp 931088900 mio
    const whatsappUrl = `https://wa.me/19255051486?text=${encodeURIComponent(message)}`; /*AQUI EL NUMERO*/
    window.open(whatsappUrl, '_blank');
    
    // Transición a la pantalla de confirmación intermedia (Paso 3)
    if (cartElements.step2) cartElements.step2.classList.remove('active');
    if (cartElements.step3) cartElements.step3.classList.add('active');

    const confirmTitle = document.getElementById('confirm-order-title');
    if (confirmTitle) {
        confirmTitle.focus({ preventScroll: true });
    }
 
}

function confirmOrderSentAction() {
    clearCart();
    resetForm();
    hideCart();
    showNotification('Order successfully sent via WhatsApp', 'success');
}

function confirmOrderRetryAction() {
    if (cartElements.step3) cartElements.step3.classList.remove('active');
    if (cartElements.step2) cartElements.step2.classList.add('active');
    const orderTitle = document.getElementById('order-form-title');
    if (orderTitle) {
        orderTitle.focus({ preventScroll: true });
    }
}

// Resetear formulario
function resetForm() {
    if (cartElements.form) {
        cartElements.form.reset(); // Limpia los valores del formulario estándar

        // Limpia los campos dinámicos manualmente
        if (cartElements.locationSelect) {
            cartElements.locationSelect.innerHTML = '<option value="">Select</option>';
        }
        if (cartElements.orderNotes) {
            cartElements.orderNotes.value = '';
        }

        if (cartElements.locationGroup) {
            cartElements.locationGroup.style.display = 'none';
        }
        if (cartElements.reservationLocationGroup) {
            cartElements.reservationLocationGroup.style.display = 'none';
        }
        hideAllDynamicFields();
    }
}

// =====================================================
// ACCESIBILIDAD: Focus Trap y Utilidades
// =====================================================

// Obtener todos los elementos focusables dentro de un contenedor
function getFocusableElements(container) {
    return Array.from(container.querySelectorAll(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
    )).filter(el => !el.closest('[style*="display: none"]') && !el.closest('[hidden]'));
}

// Obtener el primer elemento focusable
function getFirstFocusable(container) {
    return getFocusableElements(container)[0] || null;
}

// Focus trap para el modal de carrito
function focusTrapCart(e) {
    if (e.key !== 'Tab') return;
    const focusable = getFocusableElements(cartElements.modal);
    if (focusable.length === 0) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (e.shiftKey) {
        if (document.activeElement === first) {
            e.preventDefault();
            last.focus();
        }
    } else {
        if (document.activeElement === last) {
            e.preventDefault();
            first.focus();
        }
    }
}

// Focus trap para el modal de reserva
function focusTrapReservation(e) {
    if (e.key !== 'Tab') return;
    const focusable = getFocusableElements(cartElements.reservationModal);
    if (focusable.length === 0) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (e.shiftKey) {
        if (document.activeElement === first) {
            e.preventDefault();
            last.focus();
        }
    } else {
        if (document.activeElement === last) {
            e.preventDefault();
            first.focus();
        }
    }
}

// Inicializar al cargar
document.addEventListener('DOMContentLoaded', initCart);
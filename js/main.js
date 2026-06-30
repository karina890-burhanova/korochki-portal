// Обработка формы регистрации
document.addEventListener('DOMContentLoaded', function() {
    // Регистрация
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('✅ Регистрация выполнена (демо-режим)!\nПерейдите на страницу авторизации.');
        });
    }

    // Авторизация
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const errorAlert = document.getElementById('loginError');
            errorAlert.classList.remove('d-none');
            setTimeout(() => {
                errorAlert.classList.add('d-none');
            }, 3000);
        });
    }

    // Новая заявка
    const newRequestForm = document.getElementById('newRequestForm');
    if (newRequestForm) {
        newRequestForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('✅ Заявка отправлена! (демо-режим)');
        });
    }

    // Отзыв
    const reviewBtn = document.querySelector('.input-group .btn-outline-primary');
    if (reviewBtn) {
        reviewBtn.addEventListener('click', function() {
            const input = this.closest('.input-group').querySelector('input');
            if (input && input.value.trim()) {
                alert('✅ Спасибо за ваш отзыв!');
                input.value = '';
            } else {
                alert('⚠️ Пожалуйста, напишите текст отзыва.');
            }
        });
    }
});
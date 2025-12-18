export class UserService {
    constructor() {

        // Правильный URL (закомментировать для теста):
        this.baseUrl = 'http://localhost:4545/users';

        // Неправильный URL для теста ошибки (раскомментировать):
        //this.baseUrl = 'http://localhost:4545/wrong-users';

        this.errorElement = null;
        // Инициализация элемента для отображения ошибок
        this.initErrorElement();
    }

    // Создание и настройка элемента для отображения сообщений об ошибках
    initErrorElement() {
        this.errorElement = document.createElement('div');
        this.errorElement.className = 'alert alert-danger mt-3 d-none';
        this.errorElement.id = 'error-message';
        this.errorElement.textContent = 'Произошла ошибка, данных нет!';

        const tableContainer = document.querySelector('.table-responsive');
        if (tableContainer) {
            tableContainer.insertAdjacentElement('afterend', this.errorElement);
        }
    }

    // Показать сообщение об ошибке
    showError() {
        if (this.errorElement) {
            this.errorElement.classList.remove('d-none');
        }
    }

    // Скрыть сообщение об ошибке
    hideError() {
        if (this.errorElement) {
            this.errorElement.classList.add('d-none');
        }
    }

    // Универсальный метод для получения данных с сервера
    async fetchData(url, options = {}) {
        try {
            this.hideError();
            const response = await fetch(url, options);

            // Проверка на успешность HTTP-запроса
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            return await response.json();
        } catch (error) {
            console.error('Fetch error:', error);
            this.showError();
            throw error;
        }
    }

    // Универсальный метод для отправки запросов на сервер
    async sendRequest(url, method = 'GET', data = null) {
        const options = {
            method,
            headers: {
                'Content-Type': 'application/json',
            },
        };

        // Добавление данных в тело запроса для методов POST, PUT, PATCH
        if (data && (method === 'POST' || method === 'PUT' || method === 'PATCH')) {
            options.body = JSON.stringify(data);
        }

        return this.fetchData(url, options);
    }

    // Получение списка всех пользователей
    getUsers() {
        return this.sendRequest(this.baseUrl);
    }

    // Добавление нового пользователя
    async addUser(user) {
        // Получение текущего списка пользователей для определения максимального ID
        const users = await this.getUsers();

        // Поиск максимального числового ID
        const maxId = users.reduce((max, u) => {
            const id = parseInt(u.id);
            return id > max ? id : max;
        }, 0);

        // Присвоение следующего ID по порядку
        user.id = (maxId + 1).toString();

        return this.sendRequest(this.baseUrl, 'POST', user);
    }

    // Удаление пользователя по ID
    removeUser(id) {
        return this.sendRequest(`${this.baseUrl}/${id}`, 'DELETE');
    }

    // Изменение данных пользователя
    changeUser(id, data) {
        return this.sendRequest(`${this.baseUrl}/${id}`, 'PATCH', data);
    }

    // Получение одного пользователя по ID
    getUser(id) {
        return this.sendRequest(`${this.baseUrl}/${id}`);
    }

    // Полное редактирование пользователя
    editUser(id, user) {
        return this.sendRequest(`${this.baseUrl}/${id}`, 'PUT', user);
    }

    // Фильтрация пользователей по определенному параметру
    filterUsers(filterOption) {
        return this.sendRequest(`${this.baseUrl}?${filterOption}=true`);
    }

    // Сортировка пользователей по указанному полю и порядку
    getSortUsers(sortOption) {
        return this.sendRequest(`${this.baseUrl}?_sort=${sortOption.name}&_order=${sortOption.value}`);
    }

    // Поиск пользователей по точному совпадению имени
    getSearchUsers(str) {
        const searchTerm = str.trim();

        // Если строка поиска пустая, возвращаем всех пользователей
        if (!searchTerm) {
            return this.getUsers();
        }

        // Поиск по точному совпадению имени (параметр name=)
        return this.sendRequest(`${this.baseUrl}?name=${encodeURIComponent(searchTerm)}`);
    }
}
/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./src/index.js":
/*!**********************!*\
  !*** ./src/index.js ***!
  \**********************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _modules_render__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./modules/render */ \"./src/modules/render.js\");\n/* harmony import */ var _modules_addUsers__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./modules/addUsers */ \"./src/modules/addUsers.js\");\n/* harmony import */ var _modules_userService__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./modules/userService */ \"./src/modules/userService.js\");\n/* harmony import */ var _modules_removeUsers__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./modules/removeUsers */ \"./src/modules/removeUsers.js\");\n/* harmony import */ var _modules_changePermissions__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./modules/changePermissions */ \"./src/modules/changePermissions.js\");\n/* harmony import */ var _modules_editUsers__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./modules/editUsers */ \"./src/modules/editUsers.js\");\n/* harmony import */ var _modules_filterUsers__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./modules/filterUsers */ \"./src/modules/filterUsers.js\");\n/* harmony import */ var _modules_sortUsers__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./modules/sortUsers */ \"./src/modules/sortUsers.js\");\n/* harmony import */ var _modules_searchUsers__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./modules/searchUsers */ \"./src/modules/searchUsers.js\");\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n// Инициализация сервиса пользователей\r\nwindow.userService = new _modules_userService__WEBPACK_IMPORTED_MODULE_2__.UserService\r\n\r\n// Загрузка и отображение пользователей при запуске приложения\r\nuserService.getUsers().then(data => {\r\n    ;(0,_modules_render__WEBPACK_IMPORTED_MODULE_0__.render)(data)\r\n}).catch(error => {\r\n    console.error('Ошибка при загрузке пользователей:', error)\r\n})\r\n\r\n// Инициализация всех модулей приложения\r\n;(0,_modules_addUsers__WEBPACK_IMPORTED_MODULE_1__.addUsers)()\r\n;(0,_modules_removeUsers__WEBPACK_IMPORTED_MODULE_3__.removeUsers)()\r\n;(0,_modules_changePermissions__WEBPACK_IMPORTED_MODULE_4__.changePermissions)()\r\n;(0,_modules_editUsers__WEBPACK_IMPORTED_MODULE_5__.editUsers)()\r\n;(0,_modules_filterUsers__WEBPACK_IMPORTED_MODULE_6__.filterUsers)()\r\n;(0,_modules_sortUsers__WEBPACK_IMPORTED_MODULE_7__.sortUsers)()\r\n;(0,_modules_searchUsers__WEBPACK_IMPORTED_MODULE_8__.searchUsers)()\n\n//# sourceURL=webpack://json-sever__lesson/./src/index.js?\n}");

/***/ }),

/***/ "./src/modules/addUsers.js":
/*!*********************************!*\
  !*** ./src/modules/addUsers.js ***!
  \*********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   addUsers: () => (/* binding */ addUsers)\n/* harmony export */ });\n/* harmony import */ var _render__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./render */ \"./src/modules/render.js\");\n\r\n\r\nconst addUsers = () => {\r\n    const form = document.querySelector('form')\r\n    const nameInput = form.querySelector('#form-name')\r\n    const emailInput = form.querySelector('#form-email')\r\n    const childrenInput = form.querySelector('#form-children')\r\n\r\n    form.addEventListener('submit', (e) => {\r\n        e.preventDefault()\r\n\r\n        if (!form.dataset.method) {\r\n            const user = {\r\n                name: nameInput.value,\r\n                email: emailInput.value,\r\n                children: childrenInput.checked,\r\n                permissions: false\r\n            }\r\n\r\n            userService.addUser(user).then(() => {\r\n                userService.getUsers().then(users => {\r\n                    ;(0,_render__WEBPACK_IMPORTED_MODULE_0__.render)(users)\r\n                    form.reset()\r\n                }).catch(error => {\r\n                    console.error('Ошибка при получении пользователей:', error)\r\n                })\r\n            }).catch(error => {\r\n                console.error('Ошибка при добавлении пользователя:', error)\r\n            })\r\n        }\r\n    })\r\n}\n\n//# sourceURL=webpack://json-sever__lesson/./src/modules/addUsers.js?\n}");

/***/ }),

/***/ "./src/modules/changePermissions.js":
/*!******************************************!*\
  !*** ./src/modules/changePermissions.js ***!
  \******************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   changePermissions: () => (/* binding */ changePermissions)\n/* harmony export */ });\n/* harmony import */ var _render__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./render */ \"./src/modules/render.js\");\n\r\n\r\nconst changePermissions = () => {\r\n    const tbody = document.getElementById('table-body')\r\n\r\n    tbody.addEventListener('click', (event) => {\r\n        if (event.target.closest('input[type=checkbox]')) {\r\n            const tr = event.target.closest('tr')\r\n            const input = tr.querySelector('input[type=checkbox]')\r\n            const id = tr.dataset.key\r\n\r\n            userService.changeUser(id, { permissions: input.checked }).then(res => {\r\n                userService.getUsers().then(users => {\r\n                    ;(0,_render__WEBPACK_IMPORTED_MODULE_0__.render)(users)\r\n                }).catch(error => {\r\n                    console.error('Ошибка при получении пользователей:', error)\r\n                })\r\n            }).catch(error => {\r\n                console.error('Ошибка при изменении прав доступа:', error)\r\n            })\r\n        }\r\n    })\r\n}\n\n//# sourceURL=webpack://json-sever__lesson/./src/modules/changePermissions.js?\n}");

/***/ }),

/***/ "./src/modules/editUsers.js":
/*!**********************************!*\
  !*** ./src/modules/editUsers.js ***!
  \**********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   editUsers: () => (/* binding */ editUsers)\n/* harmony export */ });\n/* harmony import */ var _render__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./render */ \"./src/modules/render.js\");\n\r\n\r\nconst editUsers = () => {\r\n    const tbody = document.getElementById('table-body')\r\n    const form = document.querySelector('form')\r\n    const nameInput = form.querySelector('#form-name')\r\n    const emailInput = form.querySelector('#form-email')\r\n    const childrenInput = form.querySelector('#form-children')\r\n\r\n    tbody.addEventListener('click', (event) => {\r\n        if (event.target.closest('.btn-edit')) {\r\n            const tr = event.target.closest('tr')\r\n            const id = tr.dataset.key\r\n\r\n            userService.getUser(id).then(user => {\r\n                nameInput.value = user.name\r\n                emailInput.value = user.email\r\n                childrenInput.checked = user.children\r\n\r\n                form.dataset.method = id\r\n            }).catch(error => {\r\n                console.error('Ошибка при получении данных пользователя:', error)\r\n            })\r\n        }\r\n    })\r\n\r\n    form.addEventListener('submit', (e) => {\r\n        e.preventDefault()\r\n\r\n        if (form.dataset.method) {\r\n            const id = form.dataset.method\r\n            const user = {\r\n                name: nameInput.value,\r\n                email: emailInput.value,\r\n                children: childrenInput.checked,\r\n                permissions: false\r\n            }\r\n\r\n            userService.editUser(id, user).then(() => {\r\n                userService.getUsers().then(users => {\r\n                    ;(0,_render__WEBPACK_IMPORTED_MODULE_0__.render)(users)\r\n                    form.reset()\r\n                    form.removeAttribute('data-method')\r\n                }).catch(error => {\r\n                    console.error('Ошибка при получении пользователей:', error)\r\n                })\r\n            }).catch(error => {\r\n                console.error('Ошибка при редактировании пользователя:', error)\r\n            })\r\n        }\r\n    })\r\n}\n\n//# sourceURL=webpack://json-sever__lesson/./src/modules/editUsers.js?\n}");

/***/ }),

/***/ "./src/modules/filterUsers.js":
/*!************************************!*\
  !*** ./src/modules/filterUsers.js ***!
  \************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   filterUsers: () => (/* binding */ filterUsers)\n/* harmony export */ });\n/* harmony import */ var _render__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./render */ \"./src/modules/render.js\");\n\r\n\r\nconst filterUsers = () => {\r\n    const btnIsChildren = document.getElementById('btn-isChildren')\r\n    const btnIsPermissions = document.getElementById('btn-isPermissions')\r\n    const btnIsAll = document.getElementById('btn-isAll')\r\n\r\n    btnIsChildren.addEventListener('click', () => {\r\n        userService.filterUsers('children').then(users => {\r\n            ;(0,_render__WEBPACK_IMPORTED_MODULE_0__.render)(users);\r\n        }).catch(error => {\r\n            console.error('Ошибка при фильтрации по наличию детей:', error)\r\n        })\r\n    })\r\n\r\n    btnIsPermissions.addEventListener('click', () => {\r\n        userService.filterUsers('permissions').then(users => {\r\n            ;(0,_render__WEBPACK_IMPORTED_MODULE_0__.render)(users);\r\n        }).catch(error => {\r\n            console.error('Ошибка при фильтрации по правам доступа:', error)\r\n        })\r\n    })\r\n\r\n    btnIsAll.addEventListener('click', () => {\r\n        userService.getUsers().then(users => {\r\n            ;(0,_render__WEBPACK_IMPORTED_MODULE_0__.render)(users);\r\n        }).catch(error => {\r\n            console.error('Ошибка при получении всех пользователей:', error)\r\n        })\r\n    })\r\n}\n\n//# sourceURL=webpack://json-sever__lesson/./src/modules/filterUsers.js?\n}");

/***/ }),

/***/ "./src/modules/helpers.js":
/*!********************************!*\
  !*** ./src/modules/helpers.js ***!
  \********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   debounce: () => (/* binding */ debounce)\n/* harmony export */ });\nconst debounce = (func, ms = 300) => {\r\n    let timer\r\n\r\n    return (...args) => {\r\n        clearTimeout(timer)\r\n\r\n        timer = setTimeout(() => { func.apply(undefined, args) }, ms)\r\n    }\r\n}\n\n//# sourceURL=webpack://json-sever__lesson/./src/modules/helpers.js?\n}");

/***/ }),

/***/ "./src/modules/removeUsers.js":
/*!************************************!*\
  !*** ./src/modules/removeUsers.js ***!
  \************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   removeUsers: () => (/* binding */ removeUsers)\n/* harmony export */ });\n/* harmony import */ var _render__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./render */ \"./src/modules/render.js\");\n\r\n\r\nconst removeUsers = () => {\r\n    const tbody = document.getElementById('table-body')\r\n\r\n    tbody.addEventListener('click', (event) => {\r\n        if (event.target.closest('.btn-remove')) {\r\n            const tr = event.target.closest('tr')\r\n            const id = tr.dataset.key\r\n\r\n            userService.removeUser(id).then(res => {\r\n                userService.getUsers().then(users => {\r\n                    ;(0,_render__WEBPACK_IMPORTED_MODULE_0__.render)(users)\r\n                }).catch(error => {\r\n                    console.error('Ошибка при получении пользователей:', error)\r\n                })\r\n            }).catch(error => {\r\n                console.error('Ошибка при удалении пользователя:', error)\r\n            })\r\n        }\r\n    })\r\n}\n\n//# sourceURL=webpack://json-sever__lesson/./src/modules/removeUsers.js?\n}");

/***/ }),

/***/ "./src/modules/render.js":
/*!*******************************!*\
  !*** ./src/modules/render.js ***!
  \*******************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   render: () => (/* binding */ render)\n/* harmony export */ });\nconst render = (users) => {\r\n    const tbody = document.getElementById('table-body')\r\n\r\n    tbody.innerHTML = ''\r\n\r\n    users.forEach(user => {\r\n        tbody.insertAdjacentHTML('beforeend', `\r\n            <tr data-key=\"${user.id}\">\r\n                <th scope=\"row\">${user.id}</th>\r\n                <td>${user.name}</td>\r\n                <td>${user.email}</td>\r\n                <td>${user.children ? 'Есть' : 'Нет'}</td>\r\n                <td>\r\n                    <div class=\"form-check form-switch\">\r\n                        <input class=\"form-check-input\" type=\"checkbox\" role=\"switch\"\r\n                            id=\"form-children\" ${user.permissions ? 'checked' : ''}>\r\n                    </div>\r\n                </td>\r\n                <td>\r\n                    <div class=\"btn-group btn-group-sm\" role=\"group\" aria-label=\"Basic example\">\r\n                        <button type=\"button\" class=\"btn btn-warning btn-edit\">\r\n                            <i class=\"bi-pencil-square\"></i>\r\n                        </button>\r\n                        <button type=\"button\" class=\"btn btn-danger btn-remove\">\r\n                            <i class=\"bi-person-x\"></i>\r\n                        </button>\r\n                    </div>\r\n                </td>\r\n            </tr>   \r\n        `)\r\n    })\r\n}\n\n//# sourceURL=webpack://json-sever__lesson/./src/modules/render.js?\n}");

/***/ }),

/***/ "./src/modules/searchUsers.js":
/*!************************************!*\
  !*** ./src/modules/searchUsers.js ***!
  \************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   searchUsers: () => (/* binding */ searchUsers)\n/* harmony export */ });\n/* harmony import */ var _render__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./render */ \"./src/modules/render.js\");\n/* harmony import */ var _helpers__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./helpers */ \"./src/modules/helpers.js\");\n\r\n\r\n\r\nconst searchUsers = () => {\r\n    const input = document.getElementById('search-input')\r\n\r\n    // Функция поиска с задержкой для оптимизации производительности\r\n    const debounceSearch = (0,_helpers__WEBPACK_IMPORTED_MODULE_1__.debounce)(() => {\r\n        const searchValue = input.value.trim()\r\n\r\n        // Выполнение поиска пользователей\r\n        userService.getSearchUsers(searchValue).then(users => {\r\n            ;(0,_render__WEBPACK_IMPORTED_MODULE_0__.render)(users);\r\n        }).catch(error => {\r\n            console.error('Ошибка при поиске пользователей:', error)\r\n        })\r\n    }, 500)\r\n\r\n    // Обработчик ввода в поле поиска\r\n    input.addEventListener('input', debounceSearch)\r\n}\n\n//# sourceURL=webpack://json-sever__lesson/./src/modules/searchUsers.js?\n}");

/***/ }),

/***/ "./src/modules/sortUsers.js":
/*!**********************************!*\
  !*** ./src/modules/sortUsers.js ***!
  \**********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   sortUsers: () => (/* binding */ sortUsers)\n/* harmony export */ });\n/* harmony import */ var _render__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./render */ \"./src/modules/render.js\");\n\r\n\r\nconst sortUsers = () => {\r\n    const headerSortIsChildren = document.getElementById('sort-is-children')\r\n    const tableHeaders = document.querySelectorAll('thead th')\r\n\r\n    // Переменные для отслеживания состояния сортировки\r\n    let isSortChildren = false\r\n    let isSortId = false\r\n    let isSortName = false\r\n\r\n    // Установка курсора-указателя на заголовки таблицы\r\n    headerSortIsChildren.style.cursor = 'pointer'\r\n\r\n    // Сортировка по наличию детей\r\n    headerSortIsChildren.addEventListener('click', () => {\r\n        userService.getSortUsers({\r\n            name: 'children',\r\n            value: isSortChildren ? 'asc' : 'desc'\r\n        }).then(users => {\r\n            ;(0,_render__WEBPACK_IMPORTED_MODULE_0__.render)(users);\r\n        }).catch(error => {\r\n            console.error('Ошибка при сортировке по детям:', error)\r\n        })\r\n\r\n        isSortChildren = !isSortChildren\r\n    })\r\n\r\n    // Обработка кликов по заголовкам таблицы для сортировки\r\n    tableHeaders.forEach(header => {\r\n        const headerText = header.textContent.trim()\r\n\r\n        // Сортировка по ID (заголовок #)\r\n        if (headerText === '#') {\r\n            header.style.cursor = 'pointer'\r\n\r\n            header.addEventListener('click', () => {\r\n                userService.getSortUsers({\r\n                    name: 'id',\r\n                    value: isSortId ? 'asc' : 'desc'\r\n                }).then(users => {\r\n                    ;(0,_render__WEBPACK_IMPORTED_MODULE_0__.render)(users)\r\n                }).catch(error => {\r\n                    console.error('Ошибка при сортировке по ID:', error)\r\n                })\r\n\r\n                isSortId = !isSortId\r\n            })\r\n        }\r\n\r\n        // Сортировка по имени (заголовок Имя)\r\n        if (headerText === 'Имя') {\r\n            header.style.cursor = 'pointer'\r\n\r\n            header.addEventListener('click', () => {\r\n                userService.getSortUsers({\r\n                    name: 'name',\r\n                    value: isSortName ? 'asc' : 'desc'\r\n                }).then(users => {\r\n                    ;(0,_render__WEBPACK_IMPORTED_MODULE_0__.render)(users)\r\n                }).catch(error => {\r\n                    console.error('Ошибка при сортировке по имени:', error)\r\n                })\r\n\r\n                isSortName = !isSortName\r\n            })\r\n        }\r\n    })\r\n}\n\n//# sourceURL=webpack://json-sever__lesson/./src/modules/sortUsers.js?\n}");

/***/ }),

/***/ "./src/modules/userService.js":
/*!************************************!*\
  !*** ./src/modules/userService.js ***!
  \************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   UserService: () => (/* binding */ UserService)\n/* harmony export */ });\nclass UserService {\r\n    constructor() {\r\n\r\n        // Правильный URL (закомментировать для теста):\r\n        this.baseUrl = 'http://localhost:4545/users';\r\n\r\n        // Неправильный URL для теста ошибки (раскомментировать):\r\n        //this.baseUrl = 'http://localhost:4545/wrong-users';\r\n\r\n        this.errorElement = null;\r\n        // Инициализация элемента для отображения ошибок\r\n        this.initErrorElement();\r\n    }\r\n\r\n    // Создание и настройка элемента для отображения сообщений об ошибках\r\n    initErrorElement() {\r\n        this.errorElement = document.createElement('div');\r\n        this.errorElement.className = 'alert alert-danger mt-3 d-none';\r\n        this.errorElement.id = 'error-message';\r\n        this.errorElement.textContent = 'Произошла ошибка, данных нет!';\r\n\r\n        const tableContainer = document.querySelector('.table-responsive');\r\n        if (tableContainer) {\r\n            tableContainer.insertAdjacentElement('afterend', this.errorElement);\r\n        }\r\n    }\r\n\r\n    // Показать сообщение об ошибке\r\n    showError() {\r\n        if (this.errorElement) {\r\n            this.errorElement.classList.remove('d-none');\r\n        }\r\n    }\r\n\r\n    // Скрыть сообщение об ошибке\r\n    hideError() {\r\n        if (this.errorElement) {\r\n            this.errorElement.classList.add('d-none');\r\n        }\r\n    }\r\n\r\n    // Универсальный метод для получения данных с сервера\r\n    async fetchData(url, options = {}) {\r\n        try {\r\n            this.hideError();\r\n            const response = await fetch(url, options);\r\n\r\n            // Проверка на успешность HTTP-запроса\r\n            if (!response.ok) {\r\n                throw new Error(`HTTP error! status: ${response.status}`);\r\n            }\r\n\r\n            return await response.json();\r\n        } catch (error) {\r\n            console.error('Fetch error:', error);\r\n            this.showError();\r\n            throw error;\r\n        }\r\n    }\r\n\r\n    // Универсальный метод для отправки запросов на сервер\r\n    async sendRequest(url, method = 'GET', data = null) {\r\n        const options = {\r\n            method,\r\n            headers: {\r\n                'Content-Type': 'application/json',\r\n            },\r\n        };\r\n\r\n        // Добавление данных в тело запроса для методов POST, PUT, PATCH\r\n        if (data && (method === 'POST' || method === 'PUT' || method === 'PATCH')) {\r\n            options.body = JSON.stringify(data);\r\n        }\r\n\r\n        return this.fetchData(url, options);\r\n    }\r\n\r\n    // Получение списка всех пользователей\r\n    getUsers() {\r\n        return this.sendRequest(this.baseUrl);\r\n    }\r\n\r\n    // Добавление нового пользователя\r\n    async addUser(user) {\r\n        // Получение текущего списка пользователей для определения максимального ID\r\n        const users = await this.getUsers();\r\n\r\n        // Поиск максимального числового ID\r\n        const maxId = users.reduce((max, u) => {\r\n            const id = parseInt(u.id);\r\n            return id > max ? id : max;\r\n        }, 0);\r\n\r\n        // Присвоение следующего ID по порядку\r\n        user.id = (maxId + 1).toString();\r\n\r\n        return this.sendRequest(this.baseUrl, 'POST', user);\r\n    }\r\n\r\n    // Удаление пользователя по ID\r\n    removeUser(id) {\r\n        return this.sendRequest(`${this.baseUrl}/${id}`, 'DELETE');\r\n    }\r\n\r\n    // Изменение данных пользователя\r\n    changeUser(id, data) {\r\n        return this.sendRequest(`${this.baseUrl}/${id}`, 'PATCH', data);\r\n    }\r\n\r\n    // Получение одного пользователя по ID\r\n    getUser(id) {\r\n        return this.sendRequest(`${this.baseUrl}/${id}`);\r\n    }\r\n\r\n    // Полное редактирование пользователя\r\n    editUser(id, user) {\r\n        return this.sendRequest(`${this.baseUrl}/${id}`, 'PUT', user);\r\n    }\r\n\r\n    // Фильтрация пользователей по определенному параметру\r\n    filterUsers(filterOption) {\r\n        return this.sendRequest(`${this.baseUrl}?${filterOption}=true`);\r\n    }\r\n\r\n    // Сортировка пользователей по указанному полю и порядку\r\n    getSortUsers(sortOption) {\r\n        return this.sendRequest(`${this.baseUrl}?_sort=${sortOption.name}&_order=${sortOption.value}`);\r\n    }\r\n\r\n    // Поиск пользователей по точному совпадению имени\r\n    getSearchUsers(str) {\r\n        const searchTerm = str.trim();\r\n\r\n        // Если строка поиска пустая, возвращаем всех пользователей\r\n        if (!searchTerm) {\r\n            return this.getUsers();\r\n        }\r\n\r\n        // Поиск по точному совпадению имени (параметр name=)\r\n        return this.sendRequest(`${this.baseUrl}?name=${encodeURIComponent(searchTerm)}`);\r\n    }\r\n}\n\n//# sourceURL=webpack://json-sever__lesson/./src/modules/userService.js?\n}");

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	var __webpack_exports__ = __webpack_require__("./src/index.js");
/******/ 	
/******/ })()
;
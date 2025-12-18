import { render } from "./modules/render";
import { addUsers } from "./modules/addUsers";
import { UserService } from "./modules/userService"
import { removeUsers } from "./modules/removeUsers"
import { changePermissions } from "./modules/changePermissions"
import { editUsers } from './modules/editUsers'
import { filterUsers } from './modules/filterUsers'
import { sortUsers } from './modules/sortUsers'
import { searchUsers } from './modules/searchUsers'

// Инициализация сервиса пользователей
window.userService = new UserService

// Загрузка и отображение пользователей при запуске приложения
userService.getUsers().then(data => {
    render(data)
}).catch(error => {
    console.error('Ошибка при загрузке пользователей:', error)
})

// Инициализация всех модулей приложения
addUsers()
removeUsers()
changePermissions()
editUsers()
filterUsers()
sortUsers()
searchUsers()
import { render } from "./render"
import { debounce } from "./helpers"

export const searchUsers = () => {
    const input = document.getElementById('search-input')

    // Функция поиска с задержкой для оптимизации производительности
    const debounceSearch = debounce(() => {
        const searchValue = input.value.trim()

        // Выполнение поиска пользователей
        userService.getSearchUsers(searchValue).then(users => {
            render(users);
        }).catch(error => {
            console.error('Ошибка при поиске пользователей:', error)
        })
    }, 500)

    // Обработчик ввода в поле поиска
    input.addEventListener('input', debounceSearch)
}
import { render } from "./render"

export const sortUsers = () => {
    const headerSortIsChildren = document.getElementById('sort-is-children')
    const tableHeaders = document.querySelectorAll('thead th')

    // Переменные для отслеживания состояния сортировки
    let isSortChildren = false
    let isSortId = false
    let isSortName = false

    // Установка курсора-указателя на заголовки таблицы
    headerSortIsChildren.style.cursor = 'pointer'

    // Сортировка по наличию детей
    headerSortIsChildren.addEventListener('click', () => {
        userService.getSortUsers({
            name: 'children',
            value: isSortChildren ? 'asc' : 'desc'
        }).then(users => {
            render(users);
        }).catch(error => {
            console.error('Ошибка при сортировке по детям:', error)
        })

        isSortChildren = !isSortChildren
    })

    // Обработка кликов по заголовкам таблицы для сортировки
    tableHeaders.forEach(header => {
        const headerText = header.textContent.trim()

        // Сортировка по ID (заголовок #)
        if (headerText === '#') {
            header.style.cursor = 'pointer'

            header.addEventListener('click', () => {
                userService.getSortUsers({
                    name: 'id',
                    value: isSortId ? 'asc' : 'desc'
                }).then(users => {
                    render(users)
                }).catch(error => {
                    console.error('Ошибка при сортировке по ID:', error)
                })

                isSortId = !isSortId
            })
        }

        // Сортировка по имени (заголовок Имя)
        if (headerText === 'Имя') {
            header.style.cursor = 'pointer'

            header.addEventListener('click', () => {
                userService.getSortUsers({
                    name: 'name',
                    value: isSortName ? 'asc' : 'desc'
                }).then(users => {
                    render(users)
                }).catch(error => {
                    console.error('Ошибка при сортировке по имени:', error)
                })

                isSortName = !isSortName
            })
        }
    })
}
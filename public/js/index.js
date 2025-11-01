let inputTask = document.querySelector('#inputTask')
let containerMain = document.querySelector('#container')


function btnAtived({ iconCheck, iconDelet, nameTask }) {

    iconCheck.addEventListener('click', () => {
        iconCheck.classList.add('atived-icon-check')
        iconDelet.classList.add('desable-icon-delet')
        nameTask.classList.add('disable-name')
    })

    iconDelet.addEventListener('click', () => {
        iconCheck.classList.add('desable-icon-check')
        iconDelet.classList.add('atived-icon-delet')
        nameTask.classList.add('disable-name')
        deletTask(nameTask.textContent)

    })
}

function renderTask(taskText) {

    let containerTask = document.createElement('div')
    let nameTask = document.createElement('p')
    let iconCheck = document.createElement('span')
    let iconDelet = document.createElement('span')
    let containerIcons = document.createElement('div')

    nameTask.textContent = taskText
    iconCheck.textContent = '✔'
    iconDelet.textContent = '✖'
    containerTask.classList.add('container-task')
    nameTask.classList.add('name-task')
    containerIcons.classList.add('div-icon')
    iconCheck.classList.add('icon-check')
    iconDelet.classList.add('icon-delet')

    containerIcons.append(iconCheck, iconDelet)
    containerTask.append(nameTask, containerIcons)

    btnAtived({ nameTask, iconCheck, iconDelet })

    containerMain.appendChild(containerTask)
    return { nameTask, iconCheck, iconDelet }

}


async function addingTask() {
    let url = "http://localhost:4005/tasks"
    let inputValue = inputTask.value
    try {
        let res = await fetch(url, {
            method: 'POST',
            headers: { 'Content-type': 'application/json' },
            body: JSON.stringify({ task: inputValue })
        })

        if (!res.ok) { throw new Error(`Error http: ${res.status}`) }

        let data = await res.json()

        let tasks = data.data.task

        renderTask(tasks)

    } catch (error) {
        console.error('Error ao adicionar uma tarefa:', error)
        return []
    }
}

async function loadTasks() {
    let url = 'http://localhost:4005/tasks'

    try {
        let res = await fetch(url, {
            method: 'GET',
            headers: { 'accept': 'application/json' }
        })
        if (!res.ok) throw new Error(`Erro HTTP: ${res.status}`);

        let data = await res.json()

        data.status.forEach(element => {
            renderTask(element.task)
        });


    } catch (error) {
        console.error('Error ao buscar tarefas', error);
        return error
    }
}



async function deletTask(id) {

    let url = `http://localhost:4005/tasks/${id}`

    try {
        let res = await fetch(url, {
            // Colocar o method msm que tenha delete
            method: 'DELETE',
            // definir o header para receber a resposta json
            headers: {
                'Content-Type': 'application/json'
            }
        })

        let containerTask = document.querySelector('.container-task')

        if (res.ok) {
            containerTask.remove()
        } else {
            throw new Error(`Error ao deletar a task: ${res.status}`)

        }
        let data = await res.json()

        console.log('Deletado com sucesso', data);
        return data

    } catch (error) {
        console.eror('Error', error);
        return error
    }


}

document.querySelector('#btnTask').addEventListener('click', (event) => {
    addingTask()
    event.preventDefault()
    inputTask.value = ''
})

window.addEventListener('DOMContentLoaded', loadTasks);
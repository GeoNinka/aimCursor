const body = document.getElementById('body')

const dot = document.getElementById('dot')
const corners = document.getElementsByClassName('cursor__corner')

const containersWrapper = document.getElementsByClassName('containers')[0]
const containers = document.getElementsByClassName('containers__container')

let isCursorHovered = false

body.addEventListener('mousemove', e => {

    dot.style.opacity = 1
    for (let i = 0; i < corners.length; i++) {
        corners[i].style.opacity = 1
    }

    dot.style.left = `${e.clientX}px`
    dot.style.top = `${e.clientY}px`
    if (!isCursorHovered) {
        corners[0].style.left = `${e.clientX - 24}px`
        corners[0].style.top = `${e.clientY - 24}px`

        corners[1].style.left = `${e.clientX + 2.5}px`
        corners[1].style.top = `${e.clientY - 24}px`

        corners[2].style.left = `${e.clientX - 24}px`
        corners[2].style.top = `${e.clientY + 2.5}px`

        corners[3].style.left = `${e.clientX + 2.5}px`
        corners[3].style.top = `${e.clientY + 2.5}px`

    }
})

let timer

containersWrapper.addEventListener('mouseleave', e => {
    isCursorHovered = false

    for (let i = 0; i < corners.length; i++) {
        corners[i].style.transition = '0.1s'
    }

    timer = setTimeout(() => {
        for (let i = 0; i < corners.length; i++) {
            corners[i].style.transition = '0s'
        }
    }, 300)
})

containersWrapper.addEventListener('mouseenter', e => {
    if (timer) {
        clearTimeout(timer)
    }
})

for (let i = 0; i < containers.length; i++) {
    containers[i].addEventListener('mouseenter', e => {
        isCursorHovered = true
        const rect = e.target.getBoundingClientRect()

        for (let j = 0; j < corners.length; j++) {
            corners[j].style.transition = '0.2s'
        }

        corners[0].style.top = `${rect.top - 4}px`
        corners[0].style.left = `${rect.left - 4}px`

        corners[1].style.top = `${rect.top - 4}px`
        corners[1].style.left = `${rect.right - 16}px`

        corners[2].style.top = `${rect.bottom - 15}px`
        corners[2].style.left = `${rect.left - 4}px`

        corners[3].style.top = `${rect.bottom - 15}px`
        corners[3].style.left = `${rect.right - 16}px`
    })
}

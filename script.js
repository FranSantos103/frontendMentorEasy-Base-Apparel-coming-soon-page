let btn = document.getElementById('btnSubmit')
let inputElement = document.getElementById('emailInput')
let errorImage = document.getElementById('errorImage')
let errorMessage = document.getElementById('errorMessage')

btn.addEventListener('click', sent)

function sent(){
    let inputValue = inputElement.value.trim()
    if(
        inputValue === '' || 
        !inputValue.includes('@') || 
        inputValue.indexOf('@') === 0 || 
        inputValue.indexOf('@') === inputValue.length - 1
    ){
        errorImage.style.display = 'inline-block'
        inputElement.style.borderColor =  '#ec8286'
        errorMessage.style.display = 'block'
        btn.style.background = 'linear-gradient(135deg, #f7cbca, #f7cbca)'
    }
}

inputElement.addEventListener('input', clearError)

function clearError() {
    errorImage.style.display = 'none'
    errorMessage.style.display = 'none'
    inputElement.style.borderColor = '#ce9996'
    btn.style.background = 'linear-gradient(135deg, #f8bfbf, #ee8c8c)'
}
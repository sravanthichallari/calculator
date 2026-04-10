var screen = document.querySelector('.box .screen')
var button = document.querySelectorAll('.box .button-container button')

button.forEach((btn,idx)=>{
    btn.addEventListener('click',()=>{
        if (btn.innerHTML==='='){
            let result=eval(screen.innerHTML)
            screen.innerHTML=result.toFixed(2)
        }
        else if (btn.innerHTML==='c'){
            screen.innerHTML='0'

        } 
        else {
            if (screen.innerHTML==='0'){
                 screen.innerHTML=btn.innerHTML
                
            }else{
                 screen.innerHTML+=btn.innerHTML
            }
            // screen.innerHTML=btn.innerHTML
        }
    })
})
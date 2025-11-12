window.onload = function(){
    let result = {};
    let step = 0; 
    const totalQuestions = quiz.length;

    function updateProgressBar() {
        const progress = ((step) / totalQuestions) * 100;
        document.getElementById('progressBar').style.width = progress + '%';
    }

    function showQuestion(questionNumber){
        document.getElementById('questionElement').innerHTML = quiz[step]['quest'];
        let answer = '';
        for(let key in quiz[step]['answ']){
            answer += `<li data-v="${key}" class="answer-variant">${quiz[step]['answ'][key]}</li>`;
        }
        document.getElementById('answerElement').innerHTML = answer;
        updateProgressBar();
    }

    document.onclick = function (event){
        event.stopPropagation();
        if(event.target.classList.contains('answer-variant') && step < quiz.length){
            const selectedValues = event.target.dataset.v.split(', ');
            selectedValues.forEach(value => {
                if(result[value] != undefined){
                    result[value]++;
                } else {
                    result[value] = 1;
                }
            });
            
            step++;
            if(step == quiz.length){
                document.querySelector('.questionTable').remove();
                showResult();
            } else {
                showQuestion(step);
            }
        }
    }

    function showResult(){
        let maxScore = 0;
        let recommendedDirection = '';
        
        for(let direction in result){
            if(result[direction] > maxScore){
                maxScore = result[direction];
                recommendedDirection = direction;
            }
        }

        const resultDiv = document.createElement('div');
        resultDiv.classList.add('result');
        
        let resultHTML = `
            <h2>Результат теста</h2>
            <p style="color: #666; font-size: 0.9em;">
                На основе ваших ответов система определила наиболее подходящее направление.
            </p>
            <div style="margin: 20px 0; padding: 20px; background: #f8f9fa; border-radius: 10px;">
                <strong>${answers[recommendedDirection]['res']}</strong>
            </div>
            <a href="index.html" class="buttonBackToStart" style="margin-top: 20px;">Пройти тест заново</a>
        `;
        
        resultDiv.innerHTML = resultHTML;
        document.querySelector('main').appendChild(resultDiv);
        
        document.querySelector('.progress-container').remove();
    }

    showQuestion(step);
}
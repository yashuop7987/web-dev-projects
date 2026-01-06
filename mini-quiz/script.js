$(document).ready(function() {
    const questions = [
        { q: "What does HTML stand for?", o: ["Hyper Text Markup Language", "High Tech Modern Language", "Hyper Tabular Main Log"], a: 0 },
        { q: "Which CSS property controls text size?", o: ["font-style", "text-size", "font-size"], a: 2 },
        { q: "Inside which HTML element do we put JavaScript?", o: ["&lt;js&gt;", "&lt;scripting&gt;", "&lt;script&gt;"], a: 2 },
        { q: "How do you call a function named 'myFunction'?", o: ["call myFunction()", "myFunction()", "call function myFunction()"], a: 1 },
        { q: "Which HTML attribute is used to define inline styles?", o: ["class", "styles", "style"], a: 2 },
        { q: "How do you write 'Hello World' in an alert box?", o: ["msg('Hello World')", "alert('Hello World')", "p:alert('Hello World')"], a: 1 },
        { q: "Which property is used to change the background color?", o: ["color", "bgcolor", "background-color"], a: 2 },
        { q: "How do you create a function in JavaScript?", o: ["function = myFunction()", "function:myFunction()", "function myFunction()"], a: 2 },
        { q: "What is the correct HTML for referring to an external style sheet?", o: ["&lt;link rel='stylesheet' href='style.css'&gt;", "&lt;style src='style.css'&gt;", "&lt;stylesheet&gt;style.css&lt;/stylesheet&gt;"], a: 0 },
        { q: "Which operator is used to assign a value to a variable?", o: ["*", "-", "="], a: 2 }
    ];

    let currentQ = 0;
    let score = 0;
    let timer;
    let timeLeft = 15;
    let userAnswers = [];

    // Start Quiz
    $('#registration-form').submit(function(e) {
        e.preventDefault();
        const userData = {
            name: $('#user-name').val(),
            email: $('#user-email').val()
        };
        localStorage.setItem('quiz_user', JSON.stringify(userData));
        $('#auth-card').addClass('hidden');
        $('#quiz-card').removeClass('hidden');
        loadQuestion();
    });

    function loadQuestion() {
        clearInterval(timer);
        timeLeft = 15;
        $('#timer').text(timeLeft);
        
        if (currentQ < questions.length) {
            startTimer();
            let q = questions[currentQ];
            $('#question-count').text(`Question ${currentQ + 1}/${questions.length}`);
            $('#question-text').html(q.q);
            $('#options-container').empty();
            $('#progress-bar').css('width', ((currentQ) / questions.length * 100) + '%');

            q.o.forEach((opt, index) => {
                $('#options-container').append(`
                    <button class="btn btn-outline-secondary text-start option-btn" data-idx="${index}">${opt}</button>
                `);
            });
        } else {
            showResults();
        }
    }

    function startTimer() {
        timer = setInterval(() => {
            timeLeft--;
            $('#timer').text(timeLeft);
            if (timeLeft <= 0) {
                handleAnswer(-1); // -1 means timeout
            }
        }, 1000);
    }

    $(document).on('click', '.option-btn', function() {
        handleAnswer(parseInt($(this).data('idx')));
    });

    function handleAnswer(selectedIdx) {
        clearInterval(timer);
        let correctIdx = questions[currentQ].a;
        
        userAnswers.push({
            question: questions[currentQ].q,
            selected: selectedIdx === -1 ? "Timed Out" : questions[currentQ].o[selectedIdx],
            correct: questions[currentQ].o[correctIdx],
            isCorrect: selectedIdx === correctIdx
        });

        if (selectedIdx === correctIdx) score++;
        
        currentQ++;
        loadQuestion();
    }

    function showResults() {
        $('#quiz-card').addClass('hidden');
        $('#result-card').removeClass('hidden');
        const user = JSON.parse(localStorage.getItem('quiz_user'));
        
        $('#final-score').text(`${user.name}, you scored ${score} out of ${questions.length}`);

        let reviewHtml = '';
        userAnswers.forEach((ans) => {
            let statusClass = ans.isCorrect ? 'text-success' : 'text-danger';
            reviewHtml += `
                <div class="mb-3 p-2 border-bottom">
                    <strong>Q: ${ans.question}</strong><br>
                    <span class="${statusClass}">Your Answer: ${ans.selected}</span><br>
                    ${!ans.isCorrect ? `<small class="text-muted">Correct: ${ans.correct}</small>` : ''}
                </div>
            `;
        });
        $('#review-list').html(reviewHtml);
        
        // Save score to localStorage
        localStorage.setItem('last_score', score);
    }
});
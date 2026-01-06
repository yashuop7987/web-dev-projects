let arr=[
    {
        name:'wash dishes',
        date:'2022-12-22'
    }
];
function add()
{  obj = {
    name:'',
    date:''
};
    const input = document.querySelector('#todo');
 const name = input.value;
 const input2 = document.querySelector("#date");
 const date = input2.value;
    obj.name=name;
    obj.date=date;
    console.log(arr.push(obj));
    renderTodo();
}


function renderTodo()
{
    let toDoHtml='';
    for(let i=0;i<arr.length;i++)
    {
        const todo = arr[i];
        const name = todo.name;
        const date = todo.date;
        const html = `<div>${name}</div>
        <div>${date}</div>
        <button onclick="
        arr.splice(${i} , 1); renderTodo();" class="delete">Delete</button>`;
        toDoHtml+=html;
    }
    console.log(toDoHtml);
    document.querySelector('.todo-tasks').innerHTML=toDoHtml;

}
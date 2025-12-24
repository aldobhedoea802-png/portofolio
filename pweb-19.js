let students = [];
let editIndex = -1;

function renderTable(){
    const tbody = document.querySelector("#studentTable tbody");
    tbody.innerHTML = "";
    students.forEach((student,index)=>{
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>${index+1}</td>
            <td>${student.name}</td>
            <td>${student.nim}</td>
            <td>${student.major}</td>
            <td>
                <button onclick="editStudent(${index})">Edit</button>
                <button onclick="deleteStudent(${index})">Hapus</button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

function openForm(){
    document.getElementById("formModal").style.display="flex";
}

function closeForm(){
    document.getElementById("formModal").style.display="none";
    clearForm();
}

function clearForm(){
    document.getElementById("name").value="";
    document.getElementById("nim").value="";
    document.getElementById("major").value="";
    editIndex = -1;
}

function saveStudent(){
    const name = document.getElementById("name").value;
    const nim = document.getElementById("nim").value;
    const major = document.getElementById("major").value;
    if(name && nim && major){
        if(editIndex>=0){
            students[editIndex]={name,nim,major};
        }else{
            students.push({name,nim,major});
        }
        renderTable();
        closeForm();
    }else{
        alert("Semua field harus diisi!");
    }
}

function editStudent(index){
    editIndex=index;
    const student=students[index];
    document.getElementById("name").value=student.name;
    document.getElementById("nim").value=student.nim;
    document.getElementById("major").value=student.major;
    openForm();
}

function deleteStudent(index){
    if(confirm("Yakin ingin menghapus data ini?")){
        students.splice(index,1);
        renderTable();
    }
}

renderTable();
